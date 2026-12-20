export interface ParsedWavPcm {
  sampleRate: number;
  numChannels: number;
  bitsPerSample: number;
  pcmData: Buffer;
}

export function parseWavBuffer(wavBuffer: Buffer): ParsedWavPcm {
  if (
    wavBuffer.length < 44 ||
    wavBuffer.toString('ascii', 0, 4) !== 'RIFF' ||
    wavBuffer.toString('ascii', 8, 12) !== 'WAVE'
  ) {
    throw new Error('Invalid RIFF/WAVE buffer.');
  }

  let sampleRate = 24000;
  let numChannels = 1;
  let bitsPerSample = 16;
  let pcmData: Buffer | null = null;

  let offset = 12;
  while (offset + 8 <= wavBuffer.length) {
    const chunkId = wavBuffer.toString('ascii', offset, offset + 4);
    const chunkSize = wavBuffer.readUInt32LE(offset + 4);
    const payloadStart = offset + 8;
    const payloadEnd = Math.min(wavBuffer.length, payloadStart + chunkSize);

    if (chunkId === 'fmt ' && payloadEnd - payloadStart >= 16) {
      numChannels = wavBuffer.readUInt16LE(payloadStart + 2);
      sampleRate = wavBuffer.readUInt32LE(payloadStart + 4);
      bitsPerSample = wavBuffer.readUInt16LE(payloadStart + 14);
    } else if (chunkId === 'data') {
      pcmData = wavBuffer.subarray(payloadStart, payloadEnd);
      break;
    }

    offset = payloadStart + chunkSize + (chunkSize % 2);
  }

  if (!pcmData) {
    throw new Error('WAV buffer missing data chunk.');
  }

  return { sampleRate, numChannels, bitsPerSample, pcmData };
}

export function encodeWavBuffer(
  pcmData: Buffer,
  sampleRate = 24000,
  numChannels = 1,
  bitsPerSample = 16
): Buffer {
  const bytesPerSample = Math.max(1, Math.floor(bitsPerSample / 8));
  const blockAlign = numChannels * bytesPerSample;
  const byteRate = sampleRate * blockAlign;
  const header = Buffer.alloc(44);

  header.write('RIFF', 0, 'ascii');
  header.writeUInt32LE(36 + pcmData.length, 4);
  header.write('WAVE', 8, 'ascii');
  header.write('fmt ', 12, 'ascii');
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(numChannels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write('data', 36, 'ascii');
  header.writeUInt32LE(pcmData.length, 40);

  return Buffer.concat([header, pcmData]);
}

function measureWindowEnergy16Bit(
  pcmData: Buffer,
  startFrame: number,
  windowFrames: number,
  numChannels: number
): number {
  const blockAlign = 2 * numChannels;
  const totalFrames = Math.floor(pcmData.length / blockAlign);
  const clampedStart = Math.max(0, Math.min(totalFrames - 1, startFrame));
  const clampedEnd = Math.min(totalFrames, clampedStart + windowFrames);
  let sumSq = 0;
  let count = 0;

  for (let frame = clampedStart; frame < clampedEnd; frame += 1) {
    const sample = pcmData.readInt16LE(frame * blockAlign) / 32768;
    sumSq += sample * sample;
    count += 1;
  }
  return count > 0 ? Math.sqrt(sumSq / count) : 0;
}

export function splitWavBufferByScripts(wavBuffer: Buffer, scripts: string[]): Buffer[] {
  if (scripts.length <= 1) {
    return [wavBuffer];
  }

  const { sampleRate, numChannels, bitsPerSample, pcmData } = parseWavBuffer(wavBuffer);
  if (bitsPerSample !== 16) {
    return scripts.map(() => wavBuffer);
  }

  const blockAlign = 2 * numChannels;
  const totalFrames = Math.floor(pcmData.length / blockAlign);
  if (totalFrames < scripts.length * 16) {
    return scripts.map(() => wavBuffer);
  }

  const weights = scripts.map((s) => Math.max(1, s.trim().split(/\s+/).filter(Boolean).length));
  const totalWeight = weights.reduce((acc, w) => acc + w, 0);

  const minSegmentFrames = Math.min(
    Math.floor(totalFrames / (scripts.length * 2)),
    Math.floor(sampleRate * 0.4)
  );
  const searchRadius = Math.floor(totalFrames * 0.16);
  const windowFrames = Math.max(8, Math.floor(sampleRate * 0.08));
  const stepFrames = Math.max(1, Math.floor(sampleRate * 0.01));

  const splitFrames: number[] = [0];
  let cumulativeWeight = 0;

  for (let i = 0; i < scripts.length - 1; i += 1) {
    cumulativeWeight += weights[i];
    const targetFrame = Math.round((cumulativeWeight / totalWeight) * totalFrames);
    const prevSplit = splitFrames[splitFrames.length - 1];
    const remainingSegments = scripts.length - 1 - i;

    const minAllowed = Math.min(totalFrames - 1, prevSplit + minSegmentFrames);
    const maxAllowed = Math.max(minAllowed, totalFrames - remainingSegments * minSegmentFrames);

    const searchStart = Math.max(minAllowed, targetFrame - searchRadius);
    const searchEnd = Math.min(maxAllowed, targetFrame + searchRadius);

    let bestFrame = Math.max(minAllowed, Math.min(maxAllowed, targetFrame));
    let bestScore = Number.POSITIVE_INFINITY;

    for (let f = searchStart; f <= searchEnd; f += stepFrames) {
      const halfWin = Math.floor(windowFrames / 2);
      const rms = measureWindowEnergy16Bit(pcmData, f - halfWin, windowFrames, numChannels);
      const distPenalty = (Math.abs(f - targetFrame) / Math.max(1, searchRadius)) * 0.008;
      const score = rms + distPenalty;
      if (score < bestScore) {
        bestScore = score;
        bestFrame = f;
      }
    }

    splitFrames.push(bestFrame);
  }
  splitFrames.push(totalFrames);

  const slices: Buffer[] = [];
  for (let i = 0; i < scripts.length; i += 1) {
    const startByte = splitFrames[i] * blockAlign;
    const endByte = splitFrames[i + 1] * blockAlign;
    slices.push(
      encodeWavBuffer(pcmData.subarray(startByte, endByte), sampleRate, numChannels, bitsPerSample)
    );
  }

  return slices;
}
