import 'dotenv/config';
import crypto from 'crypto';
import fs from 'fs/promises';
import os from 'os';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { findAuraAdCreative } from './src/utils/auraAdScripts.ts';
import { splitWavBufferByScripts } from './src/utils/wavSplitter.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';
const CACHE_DIR = path.join(os.tmpdir(), 'aura-voice-cache');

// Audio TTS requires v1beta; shared module-scope client with required telemetry header.
const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

interface CachedBeatClip {
  id: string;
  label: string;
  spokenScript: string;
  mimeType: string;
  audioBase64: string;
}

const voiceCache = new Map<string, CachedBeatClip[]>();
const inFlightSyntheses = new Map<string, Promise<CachedBeatClip[]>>();
let dailyQuotaCooldownUntilMs = 0;
let lastQuotaMessage = '';

function isDailyOrRateLimitError(msg: string): boolean {
  return /429|rate limit|resource_exhausted|quota/i.test(msg);
}

async function synthesizeBeatSpeech(
  text: string,
  style: string,
  voice: 'Kore' | 'Zephyr' | 'Charon' | 'Puck' | 'Fenrir'
): Promise<{ audioBase64: string; mimeType: string }> {
  const runModel = async (modelName: 'gemini-3.8-flash-tts' | 'gemini-3.8-flash-lite-tts') => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 22000);

    try {
      const interaction = await audioAi.interactions.create(
        {
          model: modelName,
          input: [
            {
              type: 'text',
              text,
              annotations: [
                {
                  type: 'speech_metadata',
                  style,
                },
              ],
            },
          ],
          response_format: { type: 'audio' },
          generation_config: {
            speech_config: [
              {
                language: 'en-US',
                voice,
              },
            ],
          },
          store: false,
        },
        {
          maxRetries: 0,
          timeout: 21000,
          signal: controller.signal,
        }
      );

      const audio = interaction.output_audio;
      if (!audio?.data) {
        throw new Error(`No voice audio returned (status: ${interaction.status ?? 'unknown'})`);
      }

      return {
        audioBase64: audio.data,
        mimeType: audio.mime_type || 'audio/wav',
      };
    } finally {
      clearTimeout(timeoutId);
    }
  };

  try {
    return await runModel('gemini-3.8-flash-tts');
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    if (isDailyOrRateLimitError(msg)) {
      return runModel('gemini-3.8-flash-lite-tts');
    }
    throw err;
  }
}

async function readDiskCache(cacheKey: string): Promise<CachedBeatClip[] | null> {
  try {
    const raw = await fs.readFile(path.join(CACHE_DIR, `${cacheKey}.json`), 'utf8');
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as CachedBeatClip[]) : null;
  } catch {
    return null;
  }
}

async function writeDiskCache(cacheKey: string, clips: CachedBeatClip[]): Promise<void> {
  try {
    await fs.mkdir(CACHE_DIR, { recursive: true });
    await fs.writeFile(path.join(CACHE_DIR, `${cacheKey}.json`), JSON.stringify(clips), 'utf8');
  } catch {
    // Best-effort tmp cache
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/aura-ad-voice', async (req, res) => {
    try {
      const rawAdId = typeof req.body?.adId === 'string' ? req.body.adId : '';
      const creative = findAuraAdCreative(rawAdId);
      if (!creative) {
        return res.status(400).json({
          error: 'Invalid adId. Expected "smile" or "suites".',
        });
      }

      const scripts = creative.beats.map((b) => b.spokenScript);
      const joinedScript = scripts.join(' <breath> ');
      const cacheKey = crypto
        .createHash('sha256')
        .update(
          JSON.stringify({
            model: 'gemini-3.8-flash-tts',
            id: creative.id,
            voiceName: creative.voiceName,
            voiceStyle: creative.voiceStyle,
            scripts,
          })
        )
        .digest('hex')
        .slice(0, 16);

      const memCached = voiceCache.get(cacheKey);
      if (memCached) {
        return res.json({ adId: creative.id, clips: memCached });
      }

      const diskCached = await readDiskCache(cacheKey);
      if (diskCached && diskCached.length === creative.beats.length) {
        voiceCache.set(cacheKey, diskCached);
        return res.json({ adId: creative.id, clips: diskCached });
      }

      if (!process.env.GEMINI_API_KEY) {
        return res.json({
          adId: creative.id,
          clips: [],
          voiceNotice:
            'Studio AI voice requires GEMINI_API_KEY in Settings > Secrets. Playing walkthrough with browser narration.',
        });
      }

      if (Date.now() < dailyQuotaCooldownUntilMs) {
        return res.json({
          adId: creative.id,
          clips: [],
          voiceNotice: lastQuotaMessage,
        });
      }

      let pending = inFlightSyntheses.get(cacheKey);
      if (!pending) {
        pending = (async () => {
          const { audioBase64, mimeType } = await synthesizeBeatSpeech(
            joinedScript,
            creative.voiceStyle,
            creative.voiceName
          );
          const fullWav = Buffer.from(audioBase64, 'base64');
          const beatWavs = splitWavBufferByScripts(fullWav, scripts);

          const clips: CachedBeatClip[] = creative.beats.map((beat, idx) => ({
            id: beat.id,
            label: beat.label,
            spokenScript: beat.spokenScript,
            mimeType,
            audioBase64: (beatWavs[idx] ?? fullWav).toString('base64'),
          }));

          voiceCache.set(cacheKey, clips);
          await writeDiskCache(cacheKey, clips);
          return clips;
        })();
        inFlightSyntheses.set(cacheKey, pending);
      }

      try {
        const clips = await pending;
        return res.json({ adId: creative.id, clips });
      } catch (ttsErr: unknown) {
        const message =
          ttsErr instanceof Error ? ttsErr.message : 'Unable to generate voice audio.';
        if (isDailyOrRateLimitError(message)) {
          lastQuotaMessage =
            'Gemini TTS Free Tier quota reached (10/day). Playing walkthrough with browser narration; upgrade your key in Settings > Secrets for live studio voice.';
          dailyQuotaCooldownUntilMs = Date.now() + 5 * 60 * 1000;
          return res.json({
            adId: creative.id,
            clips: [],
            voiceNotice: lastQuotaMessage,
          });
        }
        throw ttsErr;
      } finally {
        inFlightSyntheses.delete(cacheKey);
      }
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'Unable to generate voice audio.';
      console.error('[/api/aura-ad-voice] TTS generation error:', message);
      return res.status(502).json({ error: message });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
