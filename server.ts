import 'dotenv/config';
import express from 'express';
import {GoogleGenAI} from '@google/genai';
import path from 'node:path';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProd = process.env.NODE_ENV === 'production';

type TtsLang = 'sa' | 'hi' | 'en';

const MAX_TTS_CHARS = 1800;
const MAX_TTS_CACHE = 48;
const ttsAudioCache = new Map<string, string>();

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    apiVersion: 'v1beta',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function normalizeForScholarVoice(raw: string): string {
  return raw
    .replace(/[…•·◇]/g, ', ')
    .replace(/[—–]/g, ', ')
    .replace(/॥/g, '. ')
    .replace(/।/g, '. ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_TTS_CHARS);
}

function getScholarSpeechStyle(lang: TtsLang): string {
  if (lang === 'sa') {
    return [
      'Deep, grave, tranquil baritone voice of an elderly classical Indian Vedic Acharya and Sanskrit scholar (Gambhir and Shant).',
      'Speak slowly and unhurriedly with reverent stillness, crisp Devanagari syllable clarity, measured breathing pauses, warm gravity, and calm dignity.',
      'Never sound robotic, rushed, bubbly, or theatrical.',
    ].join(' ');
  }
  if (lang === 'hi') {
    return [
      'Deep, grave, serene baritone voice of a wise classical Indian philosopher-scholar (Gambhir and Shant Vidwan).',
      'Speak gently and unhurriedly in clear Hindi and Sanskrit with thoughtful pauses, warm resonance, and meditative composure.',
      'Never sound hurried, bright, synthetic, or announcer-like.',
    ].join(' ');
  }
  return [
    'Deep, calm, measured baritone voice of a seasoned contemplative scholar and physicist.',
    'Speak thoughtfully and unhurriedly with warm intellectual gravity, serene clarity, natural gentle pauses, and quiet authority.',
    'Never sound rushed, overly bright, or synthetic.',
  ].join(' ');
}

function setCachedTts(key: string, base64Wav: string) {
  if (ttsAudioCache.has(key)) {
    ttsAudioCache.delete(key);
  } else if (ttsAudioCache.size >= MAX_TTS_CACHE) {
    const oldestKey = ttsAudioCache.keys().next().value;
    if (oldestKey) ttsAudioCache.delete(oldestKey);
  }
  ttsAudioCache.set(key, base64Wav);
}

async function startServer() {
  const app = express();
  app.use(express.json({limit: '1mb'}));

  app.get('/api/health', (_req, res) => {
    res.json({status: 'ok'});
  });

  app.post('/api/tts', async (req, res) => {
    const rawText = typeof req.body?.text === 'string' ? req.body.text : '';
    const langInput = req.body?.language;
    const language: TtsLang =
      langInput === 'sa' || langInput === 'hi' || langInput === 'en' ? langInput : 'hi';

    const cleanedText = normalizeForScholarVoice(rawText);
    if (!cleanedText) {
      res.status(400).json({
        error: 'INVALID_TEXT',
        message: 'Text is required for speech recitation.',
      });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'GEMINI_API_KEY_NOT_CONFIGURED',
        message:
          'Studio scholar voice requires GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const cacheKey = `${language}:Charon:${cleanedText}`;
    const cached = ttsAudioCache.get(cacheKey);
    if (cached) {
      res.json({
        audioBase64: cached,
        mimeType: 'audio/wav',
        voiceName: 'Charon',
        cached: true,
      });
      return;
    }

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash-lite-tts',
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: cleanedText,
                speechMetadata: {
                  style: getScholarSpeechStyle(language),
                },
              },
            ],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              // Charon provides a deep, resonant, grave & calm baritone tone suited for a Vedic/science scholar
              prebuiltVoiceConfig: {voiceName: 'Charon'},
            },
          },
        },
      });

      const base64Audio =
        response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

      if (!base64Audio) {
        res.status(502).json({
          error: 'EMPTY_AUDIO_RESPONSE',
          message: 'Speech model returned no audio output.',
        });
        return;
      }

      setCachedTts(cacheKey, base64Audio);
      res.json({
        audioBase64: base64Audio,
        mimeType: 'audio/wav',
        voiceName: 'Charon',
        cached: false,
      });
    } catch (err: unknown) {
      const e = err as {status?: number; message?: string};
      const rawStatus = typeof e?.status === 'number' ? e.status : 502;
      const status = rawStatus >= 400 && rawStatus < 600 ? rawStatus : 502;
      const message =
        typeof e?.message === 'string' && e.message.trim()
          ? e.message
          : 'Failed to synthesize scholar audio.';
      console.error('Gemini TTS error:', status, message);
      res.status(status).json({
        error: 'TTS_UPSTREAM_ERROR',
        message,
      });
    }
  });

  const libraryImageCache = new Map<string, {imageUrl: string; caption?: string}>();
  const MAX_IMAGE_CACHE = 36;
  let imageQuotaExhaustedUntil = 0;

  app.post('/api/library/generate-image', async (req, res) => {
    const rawPrompt = typeof req.body?.prompt === 'string' ? req.body.prompt.trim() : '';
    const bookTitle = typeof req.body?.bookTitle === 'string' ? req.body.bookTitle.trim() : '';
    const chapterTitle =
      typeof req.body?.chapterTitle === 'string' ? req.body.chapterTitle.trim() : '';
    const aspectRatioInput = req.body?.aspectRatio;
    const aspectRatio =
      aspectRatioInput === '16:9' ||
      aspectRatioInput === '4:3' ||
      aspectRatioInput === '1:1' ||
      aspectRatioInput === '3:4'
        ? aspectRatioInput
        : '16:9';

    if (!rawPrompt && !chapterTitle && !bookTitle) {
      res.status(400).json({
        error: 'INVALID_PROMPT',
        message: 'A visual prompt or chapter context is required to generate AI imagery.',
      });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'GEMINI_API_KEY_NOT_CONFIGURED',
        message:
          'AI Imagery synthesis requires a configured GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const synthesizedPrompt = [
      'Create a museum-grade, ultra-detailed editorial book plate illustration in a Cyber-Vedic philosophical and contemplative fine-art aesthetic.',
      bookTitle ? `Volume Context: "${bookTitle}".` : '',
      chapterTitle ? `Chapter Theme: "${chapterTitle}".` : '',
      rawPrompt ? `Visual Concept: ${rawPrompt}` : '',
      'Palette & Lighting: Deep obsidian indigo (#070A14), warm burnished gold leaf (#F2B84B), luminous cyan-emerald bioluminescence, dramatic chiaroscuro gallery lighting, sacred geometric precision, no text or watermarks.',
    ]
      .filter(Boolean)
      .join(' ');

    const cacheKey = `${aspectRatio}:${synthesizedPrompt.slice(0, 500)}`;
    const cached = libraryImageCache.get(cacheKey);
    if (cached) {
      res.json({
        imageUrl: cached.imageUrl,
        caption: cached.caption,
        cached: true,
      });
      return;
    }

    if (Date.now() < imageQuotaExhaustedUntil) {
      res.status(429).json({
        error: 'RESOURCE_EXHAUSTED',
        quotaExceeded: true,
        message:
          'Live AI image generation requires a billing-enabled API key (free-tier image quota is 0). Displaying curated archive AI artwork—select a paid API key in Settings > Secrets to synthesize new custom plates.',
      });
      return;
    }

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-lite-image',
        contents: {
          parts: [
            {
              text: synthesizedPrompt,
            },
          ],
        },
        config: {
          imageConfig: {
            aspectRatio,
          },
        },
      });

      let generatedDataUrl = '';
      let generatedCaption = '';

      for (const part of response.candidates?.[0]?.content?.parts ?? []) {
        if (part.inlineData?.data) {
          const mime = part.inlineData.mimeType ?? 'image/png';
          generatedDataUrl = `data:${mime};base64,${part.inlineData.data}`;
        } else if (part.text) {
          generatedCaption += part.text;
        }
      }

      if (!generatedDataUrl) {
        res.status(502).json({
          error: 'EMPTY_IMAGE_RESPONSE',
          message: 'The image model returned no visual data for this prompt.',
        });
        return;
      }

      if (libraryImageCache.size >= MAX_IMAGE_CACHE) {
        const oldestKey = libraryImageCache.keys().next().value;
        if (oldestKey) libraryImageCache.delete(oldestKey);
      }
      libraryImageCache.set(cacheKey, {
        imageUrl: generatedDataUrl,
        caption: generatedCaption.trim() || undefined,
      });

      res.json({
        imageUrl: generatedDataUrl,
        caption: generatedCaption.trim() || undefined,
        cached: false,
      });
    } catch (err: unknown) {
      const e = err as {status?: number; message?: string};
      const rawMessage = typeof e?.message === 'string' ? e.message : '';
      const isQuotaError =
        e?.status === 429 ||
        rawMessage.includes('429') ||
        rawMessage.includes('RESOURCE_EXHAUSTED') ||
        rawMessage.includes('Quota exceeded');

      if (isQuotaError) {
        // Pause further live image generation calls for 5 minutes unless restarted or key is updated
        imageQuotaExhaustedUntil = Date.now() + 5 * 60 * 1000;
        res.status(429).json({
          error: 'RESOURCE_EXHAUSTED',
          quotaExceeded: true,
          message:
            'Live AI image generation requires a billing-enabled API key (free-tier image quota is 0). Displaying curated archive AI artwork—select a paid API key in Settings > Secrets to synthesize new custom plates.',
        });
        return;
      }

      const rawStatus = typeof e?.status === 'number' ? e.status : 502;
      const status = rawStatus >= 400 && rawStatus < 600 ? rawStatus : 502;
      const message =
        rawMessage.trim() || 'Failed to synthesize AI editorial illustration.';
      res.status(status).json({
        error: 'IMAGE_GENERATION_ERROR',
        message,
      });
    }
  });

  const srcAssetsDir = path.resolve(import.meta.dirname, 'src/assets');
  if (fs.existsSync(srcAssetsDir)) {
    const staticAssets = express.static(srcAssetsDir);
    app.use('/src/assets', (req, res, next) => {
      if (
        !isProd &&
        ('import' in req.query ||
          'url' in req.query ||
          'raw' in req.query ||
          'inline' in req.query)
      ) {
        return next();
      }
      return staticAssets(req, res, next);
    });
  }

  // Ensure unknown /api/* routes return JSON 404 instead of falling through to SPA HTML
  app.all('/api/*', (_req, res) => {
    res.status(404).json({
      error: 'NOT_FOUND',
      message: 'The requested API endpoint does not exist.',
    });
  });

  // Express JSON parsing & body error handling middleware to prevent HTML stack trace leaks
  app.use((err: unknown, _req: express.Request, res: express.Response, next: express.NextFunction) => {
    if (res.headersSent) {
      return next(err);
    }
    const e = err as {status?: number; statusCode?: number; type?: string; message?: string};
    const status = (typeof e?.status === 'number' && e.status >= 400 && e.status < 600) ? e.status :
                   (typeof e?.statusCode === 'number' && e.statusCode >= 400 && e.statusCode < 600) ? e.statusCode : 400;
    const message = e?.type === 'entity.parse.failed' ? 'Malformed JSON payload.' :
                    e?.type === 'entity.too.large' ? 'Payload size exceeds 1MB limit.' :
                    (e?.message || 'Invalid request payload.');
    res.status(status).json({
      error: 'BAD_REQUEST',
      message,
    });
  });

  if (!isProd) {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false,
      },
      appType: 'spa',
    });

    // Replace WebSocket transport in @vite/client with a no-op transport so HMR stays cleanly disabled without WebSocket or SendBeforeConnectError
    app.get('/@vite/client', async (_req, res, next) => {
      try {
        const result = await vite.transformRequest('/@vite/client');
        if (result?.code) {
          const patchedCode = result.code.replace(
            /let wsTransport = createWebSocketModuleRunnerTransport\(\{[\s\S]*?\}\);/,
            'let wsTransport = { async connect() {}, async disconnect() {}, send() {} };',
          );
          res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
          res.setHeader('Cache-Control', 'no-cache');
          res.send(patchedCode);
          return;
        }
      } catch {
        // Fallback to standard vite middleware
      }
      next();
    });

    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Living Universe server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start Living Universe server:', err);
  process.exit(1);
});
