export interface SynthesizedBeatClip {
  id: 'hook' | 'proof' | 'offer';
  label: string;
  spokenScript: string;
  mimeType: string;
  audioBase64: string;
}

export interface DecodedBeatAudio {
  id: 'hook' | 'proof' | 'offer';
  label: string;
  spokenScript: string;
  buffer: AudioBuffer | null;
  startSec: number;
  endSec: number;
  durationSec: number;
}

export interface BeatTimeRange {
  index: number;
  startSec: number;
  endSec: number;
  durationSec: number;
}

export interface LoadedAdVoicePackage {
  adId: 'smile' | 'suites';
  clips: DecodedBeatAudio[];
  totalDurationSec: number;
  usedFallbackVoice?: boolean;
}

export function estimateBeatDurationsSec(scripts: string[]): number[] {
  return scripts.map((script) => {
    const words = script.trim().split(/\s+/).filter(Boolean).length;
    return Math.max(4.5, Math.round((words / 2.25 + 0.8) * 10) / 10);
  });
}

export function decodeBase64ToArrayBuffer(base64: string): ArrayBuffer {
  const normalized = base64.replace(/\s+/g, '');
  const binary = atob(normalized);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

export function buildBeatTimeline(durationsSec: number[]): BeatTimeRange[] {
  let cursor = 0;
  return durationsSec.map((rawDuration, index) => {
    const durationSec = Number.isFinite(rawDuration) && rawDuration > 0 ? rawDuration : 0;
    const startSec = cursor;
    const endSec = cursor + durationSec;
    cursor = endSec;
    return { index, startSec, endSec, durationSec };
  });
}

export function findActiveBeatAtTime(
  timeline: BeatTimeRange[],
  elapsedSec: number
): number {
  if (timeline.length === 0) return 0;
  if (elapsedSec <= 0) return 0;
  for (let i = 0; i < timeline.length; i += 1) {
    if (elapsedSec < timeline[i].endSec - 0.002) {
      return i;
    }
  }
  return timeline.length - 1;
}

export function formatClockSeconds(rawSeconds: number): string {
  const safe = Number.isFinite(rawSeconds) && rawSeconds > 0 ? Math.floor(rawSeconds) : 0;
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function wrapSubtitleLines(text: string, maxCharsPerLine = 38): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxCharsPerLine) {
      current = `${current} ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) {
    lines.push(current);
  }
  return lines;
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  width: number,
  height: number,
  scale: number,
  offsetY = 0
): void {
  const naturalW = img.naturalWidth || width;
  const naturalH = img.naturalHeight || height;
  const baseScale = Math.max(width / naturalW, height / naturalH) * scale;
  const drawW = naturalW * baseScale;
  const drawH = naturalH * baseScale;
  const drawX = (width - drawW) / 2;
  const drawY = (height - drawH) / 2 + offsetY;
  ctx.drawImage(img, drawX, drawY, drawW, drawH);
}

export interface AvatarFrameRenderParams {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  sceneImg: HTMLImageElement | undefined;
  avatarImg: HTMLImageElement | undefined;
  beatIndex: number;
  beatProgress: number;
  voiceEnergy: number;
  beatLabel: string;
  elapsedSec: number;
  isPlaying: boolean;
}

export function drawAvatarVideoFrame({
  ctx,
  width,
  height,
  sceneImg,
  avatarImg,
  beatIndex,
  beatProgress,
  voiceEnergy,
  beatLabel,
  elapsedSec,
  isPlaying,
}: AvatarFrameRenderParams): void {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = '#0D0E10';
  ctx.fillRect(0, 0, width, height);

  const clampedEnergy = Math.max(0, Math.min(1, voiceEnergy));
  const clampedProgress = Math.max(0, Math.min(1, beatProgress));

  // Subtle Ken Burns motion plus gentle speaking presence
  const kenBurns = 1.0 + clampedProgress * 0.045;
  const avatarCadenceScale =
    beatIndex === 0 ? kenBurns + clampedEnergy * 0.014 : kenBurns;
  const breathY =
    beatIndex === 0 && isPlaying
      ? Math.sin(elapsedSec * 2.2) * 1.6 - clampedEnergy * 3.2
      : 0;

  if (sceneImg && sceneImg.complete && sceneImg.naturalWidth > 0) {
    drawCoverImage(ctx, sceneImg, width, height, avatarCadenceScale, breathY);
  }

  // Editorial vignette for contrast
  const topGrad = ctx.createLinearGradient(0, 0, 0, 170);
  topGrad.addColorStop(0, 'rgba(17, 18, 20, 0.72)');
  topGrad.addColorStop(1, 'rgba(17, 18, 20, 0)');
  ctx.fillStyle = topGrad;
  ctx.fillRect(0, 0, width, 170);

  const bottomGrad = ctx.createLinearGradient(0, height * 0.48, 0, height);
  bottomGrad.addColorStop(0, 'rgba(17, 18, 20, 0)');
  bottomGrad.addColorStop(0.55, 'rgba(17, 18, 20, 0.58)');
  bottomGrad.addColorStop(1, 'rgba(17, 18, 20, 0.94)');
  ctx.fillStyle = bottomGrad;
  ctx.fillRect(0, height * 0.48, width, height * 0.52);

  // Beat 1 & 2 cutaways keep the talking dentist portrait anchored in a clean circular speaker cam
  if (beatIndex > 0 && avatarImg && avatarImg.complete && avatarImg.naturalWidth > 0) {
    const cx = 68;
    const cy = 122;
    const radius = 38;

    // Live audio pulse halo around speaker portrait
    if (isPlaying) {
      const haloRadius = radius + 4 + clampedEnergy * 7;
      ctx.beginPath();
      ctx.arc(cx, cy, haloRadius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(197, 170, 122, ${(0.25 + clampedEnergy * 0.55).toFixed(2)})`;
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.clip();

    const insetScale = 1.06 + clampedEnergy * 0.04;
    const natW = avatarImg.naturalWidth;
    const natH = avatarImg.naturalHeight;
    const s = Math.max((radius * 2) / natW, (radius * 2) / natH) * insetScale;
    const dw = natW * s;
    const dh = natH * s;
    ctx.drawImage(avatarImg, cx - dw / 2, cy - dh / 2 + 6, dw, dh);
    ctx.restore();

    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.strokeStyle = '#C5AA7A';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Speaker status tag + waveform next to avatar cam
    ctx.fillStyle = 'rgba(17, 18, 20, 0.84)';
    ctx.fillRect(118, 92, 184, 58);
    ctx.strokeStyle = 'rgba(166, 138, 91, 0.45)';
    ctx.lineWidth = 1;
    ctx.strokeRect(118, 92, 184, 58);

    ctx.fillStyle = '#C5AA7A';
    ctx.textBaseline = 'top';
    ctx.font = '600 10px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText(beatLabel.split('(')[0]?.trim() || 'VOICE ACTIVE', 130, 104);

    drawVoiceBars(ctx, 130, 138, clampedEnergy, elapsedSec, isPlaying);
  } else {
    // Beat 0: dentist is full-frame on camera; dock subtle voice indicator upper-left below top metadata
    ctx.fillStyle = 'rgba(17, 18, 20, 0.82)';
    ctx.fillRect(26, 78, 176, 54);
    ctx.strokeStyle = 'rgba(166, 138, 91, 0.45)';
    ctx.lineWidth = 1;
    ctx.strokeRect(26, 78, 176, 54);

    ctx.fillStyle = '#C5AA7A';
    ctx.textBaseline = 'top';
    ctx.font = '600 10px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText(isPlaying ? 'DIRECT VOICEOVER' : 'READY', 38, 89);

    drawVoiceBars(ctx, 38, 121, clampedEnergy, elapsedSec, isPlaying);
  }
}

function drawVoiceBars(
  ctx: CanvasRenderingContext2D,
  startX: number,
  baselineY: number,
  energy: number,
  elapsedSec: number,
  isPlaying: boolean
): void {
  const barCount = 12;
  const barWidth = 3;
  const gap = 4;

  for (let i = 0; i < barCount; i += 1) {
    const phase = elapsedSec * 9.5 + i * 0.72;
    const wave = isPlaying ? 0.35 + 0.65 * Math.abs(Math.sin(phase)) : 0.15;
    const h = Math.max(3, Math.round((3 + energy * 12) * wave));
    ctx.fillStyle = i % 3 === 0 ? '#ECEAE3' : '#C5AA7A';
    ctx.fillRect(startX + i * (barWidth + gap), baselineY - h, barWidth, h);
  }
}
