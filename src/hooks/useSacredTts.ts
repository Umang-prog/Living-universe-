import {useCallback, useEffect, useRef, useState} from 'react';

export type TtsSpeed = 0.8 | 1.0 | 1.2;
export type TtsLanguage = 'hi' | 'en' | 'sa';
export type TtsVoiceMode = 'studio' | 'device' | null;

export interface SpeakOptions {
  onEnded?: () => void;
}

export interface UseSacredTtsReturn {
  isSupported: boolean;
  isLoading: boolean;
  isPlaying: boolean;
  isPaused: boolean;
  activeSegment: string | null;
  voiceMode: TtsVoiceMode;
  voiceError: string | null;
  canRetryWithDevice: boolean;
  speed: TtsSpeed;
  setSpeed: (speed: TtsSpeed) => void;
  speak: (
    text: string,
    language: TtsLanguage,
    segmentKey?: string,
    options?: SpeakOptions,
  ) => void;
  playWithDeviceVoice: () => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
}

const SILENT_WAV_DATA_URI =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

const STUDIO_CHUNK_MAX_CHARS = 380;
const DEVICE_PAUSE_BETWEEN_UNITS_MS = 320;
const MAX_CLIENT_AUDIO_CACHE = 40;

function cleanTextForSpeech(raw: string): string {
  return raw
    .replace(/[…•·◇]/g, ', ')
    .replace(/[—–]/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}

function splitIntoBreathUnits(text: string): string[] {
  const cleaned = cleanTextForSpeech(text);
  if (!cleaned) return [];

  const units = cleaned
    .split(/(?<=[॥।\.\?\!\n])/)
    .map((u) => u.trim())
    .filter((u) => u.length > 0);

  return units.length > 0 ? units : [cleaned];
}

function groupIntoStudioChunks(text: string): string[] {
  const units = splitIntoBreathUnits(text);
  if (units.length === 0) return [];

  const chunks: string[] = [];
  let current = '';

  for (const unit of units) {
    if (unit.length > STUDIO_CHUNK_MAX_CHARS) {
      if (current) {
        chunks.push(current);
        current = '';
      }
      // Split overly long sentence cleanly by comma or spaces
      const words = unit.split(/\s+/);
      let slice = '';
      for (const w of words) {
        if (slice && slice.length + w.length + 1 > STUDIO_CHUNK_MAX_CHARS) {
          chunks.push(slice);
          slice = w;
        } else {
          slice = slice ? `${slice} ${w}` : w;
        }
      }
      if (slice) chunks.push(slice);
      continue;
    }

    const candidate = current ? `${current} ${unit}` : unit;
    if (candidate.length > STUDIO_CHUNK_MAX_CHARS && current) {
      chunks.push(current);
      current = unit;
    } else {
      current = candidate;
    }
  }

  if (current) {
    chunks.push(current);
  }

  return chunks;
}

function mapSpeedToStudioPlaybackRate(spd: TtsSpeed): number {
  if (spd === 0.8) return 0.84;
  if (spd === 1.0) return 0.94;
  return 1.12;
}

function base64ToWavObjectUrl(base64: string, mimeType = 'audio/wav'): string {
  const binary = window.atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  const blob = new Blob([bytes], {type: mimeType});
  return URL.createObjectURL(blob);
}

export function useSacredTts(): UseSacredTtsReturn {
  const [isSupported, setIsSupported] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [activeSegment, setActiveSegment] = useState<string | null>(null);
  const [voiceMode, setVoiceMode] = useState<TtsVoiceMode>(null);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [canRetryWithDevice, setCanRetryWithDevice] = useState(false);
  const [speed, setSpeedState] = useState<TtsSpeed>(0.8);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const synthRef = useRef<SpeechSynthesis | null>(null);
  const sessionIdRef = useRef(0);
  const abortControllerRef = useRef<AbortController | null>(null);
  const deviceTimerRef = useRef<number | null>(null);
  const speedRef = useRef<TtsSpeed>(0.8);
  const clientCacheRef = useRef<Map<string, string>>(new Map());
  const onEndedRef = useRef<(() => void) | null>(null);
  const pendingUtterancePayloadRef = useRef<{
    text: string;
    language: TtsLanguage;
    segmentKey: string;
  } | null>(null);

  useEffect(() => {
    speedRef.current = speed;
    if (audioRef.current) {
      audioRef.current.preservesPitch = true;
      audioRef.current.playbackRate = mapSpeedToStudioPlaybackRate(speed);
    }
  }, [speed]);

  useEffect(() => {
    const hasAudio = typeof window !== 'undefined' && typeof Audio !== 'undefined';
    const hasSpeech = typeof window !== 'undefined' && 'speechSynthesis' in window;
    setIsSupported(hasAudio || hasSpeech);

    if (hasSpeech) {
      synthRef.current = window.speechSynthesis;
      const updateVoices = () => {
        setVoices(window.speechSynthesis.getVoices());
      };
      updateVoices();
      window.speechSynthesis.onvoiceschanged = updateVoices;
    }

    return () => {
      sessionIdRef.current += 1;
      onEndedRef.current = null;
      abortControllerRef.current?.abort();
      if (deviceTimerRef.current !== null) {
        window.clearTimeout(deviceTimerRef.current);
      }
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
      }
      if (synthRef.current) {
        synthRef.current.cancel();
      }
      clientCacheRef.current.forEach((url) => URL.revokeObjectURL(url));
      clientCacheRef.current.clear();
    };
  }, []);

  const selectDeepScholarVoice = useCallback(
    (lang: TtsLanguage): SpeechSynthesisVoice | null => {
      if (!voices.length) return null;

      const deepMaleMarkers = [
        'prabhat',
        'madhur',
        'hemant',
        'rishi',
        'daniel',
        'arthur',
        'oliver',
        'guy',
        'andrew',
        'brian',
        'ryan',
        'aaron',
        'david',
        'alex',
        'male',
      ];
      const naturalMarkers = ['natural', 'online', 'google', 'neural', 'enhanced', 'premium'];

      const scoreVoice = (v: SpeechSynthesisVoice): number => {
        const l = v.lang.toLowerCase();
        const n = v.name.toLowerCase();
        let score = 0;

        if (lang === 'hi' || lang === 'sa') {
          if (l.startsWith('hi-in')) score += 40;
          else if (l.startsWith('hi')) score += 32;
          else if (l.startsWith('sa')) score += 30;
          else if (l.startsWith('en-in')) score += 10;
        } else {
          if (l.startsWith('en-in')) score += 38;
          else if (l.startsWith('en-gb')) score += 32;
          else if (l.startsWith('en')) score += 26;
        }

        if (deepMaleMarkers.some((m) => n.includes(m))) score += 28;
        if (naturalMarkers.some((m) => n.includes(m))) score += 16;
        return score;
      };

      const ranked = [...voices]
        .map((v) => ({v, score: scoreVoice(v)}))
        .filter((item) => item.score > 10)
        .sort((a, b) => b.score - a.score);

      return ranked[0]?.v || null;
    },
    [voices],
  );

  const stop = useCallback(() => {
    sessionIdRef.current += 1;
    onEndedRef.current = null;
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;

    if (deviceTimerRef.current !== null) {
      window.clearTimeout(deviceTimerRef.current);
      deviceTimerRef.current = null;
    }

    if (audioRef.current) {
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
      audioRef.current.pause();
      try {
        audioRef.current.currentTime = 0;
      } catch {
        // Ignore seek errors if no source loaded
      }
    }

    if (synthRef.current) {
      synthRef.current.cancel();
    }

    setIsLoading(false);
    setIsPlaying(false);
    setIsPaused(false);
    setActiveSegment(null);
    setVoiceMode(null);
  }, []);

  const pause = useCallback(() => {
    if (voiceMode === 'studio' && audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
      setIsPlaying(false);
      setIsPaused(true);
      return;
    }
    if (voiceMode === 'device' && synthRef.current && isPlaying) {
      synthRef.current.pause();
      setIsPlaying(false);
      setIsPaused(true);
    }
  }, [voiceMode, isPlaying]);

  const resume = useCallback(() => {
    if (voiceMode === 'studio' && audioRef.current && isPaused) {
      audioRef.current.preservesPitch = true;
      audioRef.current.playbackRate = mapSpeedToStudioPlaybackRate(speedRef.current);
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
          setIsPaused(false);
        })
        .catch(() => {
          setVoiceError('Playback could not resume. Tap Listen again.');
        });
      return;
    }
    if (voiceMode === 'device' && synthRef.current && isPaused) {
      synthRef.current.resume();
      setIsPlaying(true);
      setIsPaused(false);
    }
  }, [voiceMode, isPaused]);

  const speakWithDeviceSynth = useCallback(
    (text: string, language: TtsLanguage, segmentKey: string, sessionId: number) => {
      if (!synthRef.current) {
        setIsLoading(false);
        setIsPlaying(false);
        setVoiceMode(null);
        setVoiceError('Speech synthesis is unavailable on this browser.');
        return;
      }

      const units = splitIntoBreathUnits(text);
      if (!units.length) {
        setIsLoading(false);
        setIsPlaying(false);
        return;
      }

      const chosenVoice = selectDeepScholarVoice(language);
      const isSanskritOrHindi = language === 'hi' || language === 'sa';
      // Grave, calm scholar pacing & lowered resonance pitch
      const baseRate = isSanskritOrHindi ? 0.78 : 0.84;
      const effectiveRate = Math.max(0.55, Math.min(1.25, baseRate * speedRef.current));

      setIsLoading(false);
      setVoiceMode('device');
      setIsPlaying(true);
      setIsPaused(false);
      setActiveSegment(segmentKey);

      let index = 0;

      const speakNextUnit = () => {
        if (sessionIdRef.current !== sessionId || !synthRef.current) return;
        if (index >= units.length) {
          const cb = onEndedRef.current;
          onEndedRef.current = null;
          setIsPlaying(false);
          setIsPaused(false);
          setActiveSegment(null);
          setVoiceMode(null);
          cb?.();
          return;
        }

        const u = new SpeechSynthesisUtterance(units[index]);
        u.rate = effectiveRate;
        u.pitch = isSanskritOrHindi ? 0.76 : 0.80;
        u.lang = isSanskritOrHindi ? 'hi-IN' : 'en-IN';
        if (chosenVoice) {
          u.voice = chosenVoice;
        }

        u.onend = () => {
          if (sessionIdRef.current !== sessionId) return;
          index += 1;
          if (index < units.length) {
            deviceTimerRef.current = window.setTimeout(
              speakNextUnit,
              DEVICE_PAUSE_BETWEEN_UNITS_MS,
            );
          } else {
            const cb = onEndedRef.current;
            onEndedRef.current = null;
            setIsPlaying(false);
            setIsPaused(false);
            setActiveSegment(null);
            setVoiceMode(null);
            cb?.();
          }
        };

        u.onerror = () => {
          if (sessionIdRef.current !== sessionId) return;
          onEndedRef.current = null;
          setIsPlaying(false);
          setIsPaused(false);
          setActiveSegment(null);
          setVoiceMode(null);
        };

        synthRef.current.speak(u);
      };

      synthRef.current.cancel();
      speakNextUnit();
    },
    [selectDeepScholarVoice],
  );

  const fetchStudioClipUrl = useCallback(
    async (chunkText: string, language: TtsLanguage, signal: AbortSignal): Promise<string> => {
      const cacheKey = `${language}:${chunkText}`;
      const cachedUrl = clientCacheRef.current.get(cacheKey);
      if (cachedUrl) {
        return cachedUrl;
      }

      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({text: chunkText, language}),
        signal,
      });

      const payload = (await res.json().catch(() => ({}))) as {
        audioBase64?: string;
        mimeType?: string;
        error?: string;
        message?: string;
      };

      if (!res.ok || !payload.audioBase64) {
        throw new Error(
          payload.message || `Studio voice request failed (${res.status})`,
        );
      }

      const objectUrl = base64ToWavObjectUrl(
        payload.audioBase64,
        payload.mimeType || 'audio/wav',
      );

      if (clientCacheRef.current.size >= MAX_CLIENT_AUDIO_CACHE) {
        const oldest = clientCacheRef.current.entries().next().value as
          | [string, string]
          | undefined;
        if (oldest) {
          URL.revokeObjectURL(oldest[1]);
          clientCacheRef.current.delete(oldest[0]);
        }
      }
      clientCacheRef.current.set(cacheKey, objectUrl);
      return objectUrl;
    },
    [],
  );

  const unlockAudioOnGesture = () => {
    if (typeof Audio === 'undefined') return null;
    if (!audioRef.current) {
      audioRef.current = new Audio();
    }
    const audio = audioRef.current;
    audio.preservesPitch = true;
    // Prime mobile WebView/Safari audio gesture synchronously
    try {
      audio.src = SILENT_WAV_DATA_URI;
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    } catch {
      // Ignore if priming is not needed
    }
    return audio;
  };

  const speak = useCallback(
    (
      text: string,
      language: TtsLanguage,
      segmentKey = 'default',
      options?: SpeakOptions,
    ) => {
      const cleaned = cleanTextForSpeech(text);
      if (!cleaned || !isSupported) return;

      stop();
      onEndedRef.current = options?.onEnded ?? null;
      const sessionId = sessionIdRef.current;
      pendingUtterancePayloadRef.current = {text: cleaned, language, segmentKey};
      setVoiceError(null);
      setCanRetryWithDevice(false);

      // Offline PWA mode -> use calm baritone device voice immediately
      if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        speakWithDeviceSynth(cleaned, language, segmentKey, sessionId);
        return;
      }

      const chunks = groupIntoStudioChunks(cleaned);
      if (!chunks.length) return;

      const audio = unlockAudioOnGesture();
      if (!audio) {
        speakWithDeviceSynth(cleaned, language, segmentKey, sessionId);
        return;
      }

      const controller = new AbortController();
      abortControllerRef.current = controller;

      setIsLoading(true);
      setIsPlaying(false);
      setIsPaused(false);
      setActiveSegment(segmentKey);
      setVoiceMode('studio');

      const playChunkAt = async (
        idx: number,
        prefetchedPromise?: Promise<string>,
      ): Promise<void> => {
        if (sessionIdRef.current !== sessionId) return;
        if (idx >= chunks.length) {
          const cb = onEndedRef.current;
          onEndedRef.current = null;
          setIsLoading(false);
          setIsPlaying(false);
          setIsPaused(false);
          setActiveSegment(null);
          setVoiceMode(null);
          cb?.();
          return;
        }

        try {
          const clipUrl = await (prefetchedPromise ||
            fetchStudioClipUrl(chunks[idx], language, controller.signal));

          if (sessionIdRef.current !== sessionId) return;

          // Prefetch next chunk smoothly in parallel while current plays
          let nextPromise: Promise<string> | undefined;
          if (idx + 1 < chunks.length) {
            nextPromise = fetchStudioClipUrl(
              chunks[idx + 1],
              language,
              controller.signal,
            );
            nextPromise.catch(() => {});
          }

          audio.src = clipUrl;
          audio.preservesPitch = true;
          audio.playbackRate = mapSpeedToStudioPlaybackRate(speedRef.current);

          audio.onended = () => {
            if (sessionIdRef.current !== sessionId) return;
            void playChunkAt(idx + 1, nextPromise);
          };

          audio.onerror = () => {
            if (sessionIdRef.current !== sessionId) return;
            onEndedRef.current = null;
            setIsLoading(false);
            setIsPlaying(false);
            setIsPaused(false);
            setActiveSegment(null);
            setVoiceMode(null);
            setVoiceError('Audio playback interrupted.');
          };

          await audio.play();
          if (sessionIdRef.current !== sessionId) return;

          setIsLoading(false);
          setIsPlaying(true);
          setIsPaused(false);
        } catch (err: unknown) {
          if (sessionIdRef.current !== sessionId) return;
          if ((err as {name?: string})?.name === 'AbortError') return;

          onEndedRef.current = null;
          const msg =
            err instanceof Error && err.message
              ? err.message
              : 'Studio scholar voice unavailable right now.';
          setIsLoading(false);
          setIsPlaying(false);
          setIsPaused(false);
          setActiveSegment(null);
          setVoiceMode(null);
          setVoiceError(msg);
          setCanRetryWithDevice(Boolean(synthRef.current));
        }
      };

      void playChunkAt(0);
    },
    [fetchStudioClipUrl, isSupported, speakWithDeviceSynth, stop],
  );

  const playWithDeviceVoice = useCallback(() => {
    const payload = pendingUtterancePayloadRef.current;
    if (!payload) return;
    stop();
    const sessionId = sessionIdRef.current;
    setVoiceError(null);
    setCanRetryWithDevice(false);
    speakWithDeviceSynth(payload.text, payload.language, payload.segmentKey, sessionId);
  }, [speakWithDeviceSynth, stop]);

  const setSpeed = useCallback((nextSpeed: TtsSpeed) => {
    setSpeedState(nextSpeed);
  }, []);

  return {
    isSupported,
    isLoading,
    isPlaying,
    isPaused,
    activeSegment,
    voiceMode,
    voiceError,
    canRetryWithDevice,
    speed,
    setSpeed,
    speak,
    playWithDeviceVoice,
    pause,
    resume,
    stop,
  };
}
