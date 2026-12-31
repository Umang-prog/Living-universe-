import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Atom,
  Bookmark,
  BookOpen,
  Check,
  Columns2,
  Copy,
  Eye,
  List,
  Loader2,
  Minus,
  Pause,
  Plus,
  Square,
  Volume2,
} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import type {
  ArchiveEntry,
  RealmType,
  ScienceEntry,
  VanmayaEntry,
} from '../types/universe';
import {
  DUAL_LENS_TOPICS,
  resolveDualLensByTopicId,
  resolveDualLensForEntry,
  type DualLensResolvedTopic,
} from '../data/dualLensTopics';
import {useUniverseData, VANMAYA_ENTRIES} from '../data/universeData';
import type {GlossaryTerm} from '../data/scienceGlossary';
import {useLanguage} from '../context/LanguageContext';
import {useTheme} from '../context/ThemeContext';
import {useSacredTts} from '../hooks/useSacredTts';
import {useLowGlareMode} from '../hooks/useLowGlareMode';
import {useEdgeBackGesture} from '../hooks/useEdgeBackGesture';
import {EdgeBackGestureOverlay} from './EdgeBackGestureOverlay';
import {MobileBottomSheet} from './MobileBottomSheet';
import {ResilientImage} from './ResilientImage';
import {AnnotatedScienceText, AutoGlossaryPopover} from './AutoGlossaryPopover';
import {VedicSvaraText} from './VedicSvaraText';
import {hasVedicSvaras} from '../utils/vedicSvara';
import {
  SacredGeometryTransition,
  SacredLensCrest,
} from './SacredGeometryTransition';

export interface DualLensReaderProps {
  initialEntry?: ArchiveEntry | null;
  initialTopicId?: string | null;
  initialLens?: RealmType;
  onClose: () => void;
  onOpenFullEntry: (entry: ArchiveEntry) => void;
  isEntrySaved: (entryId: string) => boolean;
  onToggleSave: (entryId: string, realm: RealmType) => void;
  onLensChange?: (lens: RealmType) => void;
}

type FontScaleKey = 'compact' | 'comfortable' | 'large';
type ReaderLayoutMode = 'single' | 'split';

const FONT_SCALE_CONFIG: Record<
  FontScaleKey,
  {proseEn: string; proseHi: string; sanskrit: string; label: string}
> = {
  compact: {
    proseEn: 'text-[14.5px] sm:text-[15.5px] leading-[1.74] sm:leading-[1.78]',
    proseHi: 'text-[15.5px] sm:text-[16.5px] leading-[1.86] sm:leading-[1.92]',
    sanskrit: 'text-[17.5px] sm:text-[21px] leading-[1.95] sm:leading-[2.02]',
    label: '95%',
  },
  comfortable: {
    proseEn: 'text-[15px] sm:text-[17.5px] leading-[1.78] sm:leading-[1.82]',
    proseHi: 'text-[16px] sm:text-[18.5px] leading-[1.9] sm:leading-[1.96]',
    sanskrit: 'text-[18.5px] sm:text-[24px] leading-[1.98] sm:leading-[2.05]',
    label: '100%',
  },
  large: {
    proseEn: 'text-[17px] sm:text-[19.5px] leading-[1.82] sm:leading-[1.86]',
    proseHi: 'text-[18px] sm:text-[21px] leading-[1.95] sm:leading-[2.02]',
    sanskrit: 'text-[21px] sm:text-[27px] leading-[2.05] sm:leading-[2.1]',
    label: '112%',
  },
};

const FONT_SCALES: FontScaleKey[] = ['compact', 'comfortable', 'large'];

const LENS_INDICATOR_SPRING = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 29,
  mass: 0.85,
};

const LENS_PANEL_SPRING = {
  type: 'spring' as const,
  stiffness: 360,
  damping: 32,
  mass: 0.85,
};

const LENS_PLATE_SPRING = {
  type: 'spring' as const,
  stiffness: 310,
  damping: 30,
  mass: 0.9,
};

export function DualLensReader({
  initialEntry = null,
  initialTopicId = null,
  initialLens,
  onClose,
  onOpenFullEntry,
  isEntrySaved,
  onToggleSave,
  onLensChange,
}: DualLensReaderProps) {
  const {language, t} = useLanguage();
  const {isVedicModern} = useTheme();
  const {isLowGlare, toggleLowGlare} = useLowGlareMode();
  const {
    scienceEntries,
    isLoading: isUniverseLoading,
    error: universeError,
    retry: retryUniverseData,
  } = useUniverseData();

  const tts = useSacredTts();

  const prefersReducedMotion = useReducedMotion();

  // Track active selection: either an explicit entry passed in, or a chosen bridge topic ID
  const [selectedEntry, setSelectedEntry] = useState<ArchiveEntry | null>(initialEntry);
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(initialTopicId);
  const [activeLens, setActiveLens] = useState<RealmType>(
    initialLens ?? (initialEntry ? initialEntry.realm : 'vanmaya'),
  );
  const [lensDirection, setLensDirection] = useState<1 | -1>(1);
  const [transitionBurstKey, setTransitionBurstKey] = useState(0);
  const [isDualHarmonyBurst, setIsDualHarmonyBurst] = useState(false);
  const [layoutMode, setLayoutMode] = useState<ReaderLayoutMode>('single');
  const [fontScale, setFontScale] = useState<FontScaleKey>('comfortable');
  const [isTopicSheetOpen, setIsTopicSheetOpen] = useState(false);
  const [activeGlossaryTerm, setActiveGlossaryTerm] = useState<GlossaryTerm | null>(null);
  const [copiedCitationKey, setCopiedCitationKey] = useState<string | null>(null);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const perspectiveTopRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const scrollRafRef = useRef<number>(0);
  const toggleSwipeStartXRef = useRef<number | null>(null);

  // Resolve current Dual-Lens topic pairing cleanly for ANY entry or topic ID
  const resolvedTopic = useMemo<DualLensResolvedTopic | null>(() => {
    if (VANMAYA_ENTRIES.length === 0 || scienceEntries.length === 0) return null;

    if (selectedEntry) {
      const match = resolveDualLensForEntry(
        selectedEntry,
        VANMAYA_ENTRIES,
        scienceEntries,
      );
      return match ? match.resolved : null;
    }

    return resolveDualLensByTopicId(
      selectedTopicId || DUAL_LENS_TOPICS[0].id,
      VANMAYA_ENTRIES,
      scienceEntries,
    );
  }, [selectedEntry, selectedTopicId, scienceEntries]);

  const activeEntry: ArchiveEntry | null = resolvedTopic
    ? activeLens === 'vanmaya'
      ? resolvedTopic.vanmayaEntry
      : resolvedTopic.scienceEntry
    : null;

  useEffect(() => {
    onLensChange?.(activeLens);
  }, [activeLens, onLensChange]);

  // Stop audio cleanly when closing or switching topics/lenses
  useEffect(() => {
    return () => {
      tts.stop();
    };
  }, [tts.stop]);

  useEffect(() => {
    tts.stop();
  }, [activeLens, selectedTopicId, selectedEntry?.id, tts.stop]);

  const handleClose = useCallback(() => {
    tts.stop();
    onClose();
  }, [onClose, tts]);

  const {pillRef: edgeBackPillRef, edgeTouchProps} = useEdgeBackGesture({
    enabled: !isTopicSheetOpen && !activeGlossaryTerm,
    onBack: handleClose,
  });

  const handleSelectLens = useCallback(
    (nextLens: RealmType, scrollToPanel = false) => {
      if (nextLens === activeLens && layoutMode === 'single') return;
      setLensDirection(nextLens === 'science' ? 1 : -1);
      setActiveLens(nextLens);
      setIsDualHarmonyBurst(false);
      setTransitionBurstKey((k) => k + 1);
      if (layoutMode === 'split') {
        setLayoutMode('single');
      }
      navigator.vibrate?.(6);
      if (scrollToPanel && perspectiveTopRef.current && scrollRef.current) {
        const containerTop = scrollRef.current.getBoundingClientRect().top;
        const targetTop = perspectiveTopRef.current.getBoundingClientRect().top;
        const nextScrollTop = Math.max(
          0,
          scrollRef.current.scrollTop + (targetTop - containerTop) - 72,
        );
        scrollRef.current.scrollTo({top: nextScrollTop, behavior: 'smooth'});
      }
    },
    [activeLens, layoutMode],
  );

  const handleToggleLayoutMode = useCallback(() => {
    setLayoutMode((prev) => {
      const next: ReaderLayoutMode = prev === 'single' ? 'split' : 'single';
      setIsDualHarmonyBurst(next === 'split');
      setTransitionBurstKey((k) => k + 1);
      navigator.vibrate?.(6);
      return next;
    });
  }, []);

  const handleSelectBridgeTopic = useCallback((topicId: string) => {
    setSelectedEntry(null);
    setSelectedTopicId(topicId);
    setIsTopicSheetOpen(false);
    setActiveGlossaryTerm(null);
    if (scrollRef.current) {
      scrollRef.current.scrollTo({top: 0, behavior: 'auto'});
    }
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = 'scaleX(0)';
    }
  }, []);

  const handleStepFont = useCallback((delta: -1 | 1) => {
    setFontScale((prev) => {
      const idx = FONT_SCALES.indexOf(prev);
      const nextIdx = Math.max(0, Math.min(FONT_SCALES.length - 1, idx + delta));
      return FONT_SCALES[nextIdx];
    });
  }, []);

  // Keyboard shortcuts: Escape closes, Left/Right switches lens smoothly
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeGlossaryTerm) return;
      if (e.key === 'Escape') {
        if (isTopicSheetOpen) {
          setIsTopicSheetOpen(false);
        } else {
          handleClose();
        }
        return;
      }
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'ArrowLeft') {
        handleSelectLens('vanmaya');
      } else if (e.key === 'ArrowRight') {
        handleSelectLens('science');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeGlossaryTerm, handleClose, handleSelectLens, isTopicSheetOpen]);

  // 120Hz zero-re-render scroll progress hairline
  const handleScroll = useCallback(() => {
    if (scrollRafRef.current) return;
    scrollRafRef.current = window.requestAnimationFrame(() => {
      scrollRafRef.current = 0;
      const el = scrollRef.current;
      const bar = progressBarRef.current;
      if (!el || !bar) return;
      const maxScroll = Math.max(1, el.scrollHeight - el.clientHeight);
      const ratio = Math.min(1, Math.max(0, el.scrollTop / maxScroll));
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    });
  }, []);

  useEffect(() => {
    return () => {
      if (scrollRafRef.current) {
        window.cancelAnimationFrame(scrollRafRef.current);
      }
    };
  }, []);

  const scaleStyle = FONT_SCALE_CONFIG[fontScale];
  const isVanmayaActive = activeLens === 'vanmaya';

  const handleCopyDualCitation = useCallback(async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } finally {
        document.body.removeChild(ta);
      }
    }
    setCopiedCitationKey(key);
    navigator.vibrate?.(8);
    window.setTimeout(() => {
      setCopiedCitationKey((prev) => (prev === key ? null : prev));
    }, 1800);
  }, []);

  const handleToggleSanskritAudio = useCallback(
    (entry: VanmayaEntry) => {
      if (tts.isPlaying && tts.activeSegment === `dual-sanskrit-${entry.id}`) {
        tts.pause();
        return;
      }
      if (tts.isPaused && tts.activeSegment === `dual-sanskrit-${entry.id}`) {
        tts.resume();
        return;
      }
      const sampleText =
        entry.sanskritDevanagari ||
        entry.verses?.[0]?.sanskritDevanagari ||
        '';
      if (!sampleText) return;
      tts.speak(sampleText, 'sa', `dual-sanskrit-${entry.id}`);
    },
    [tts],
  );

  // Render the Vāṇmaya editorial perspective column
  const renderVanmayaPerspective = (vanmaya: VanmayaEntry, isSplit = false) => {
    const title = language === 'hi' ? vanmaya.titleHi : vanmaya.title;
    const subtitle = language === 'hi' ? vanmaya.subtitleHi : vanmaya.subtitle;
    const tradition = language === 'hi' ? vanmaya.traditionHi : vanmaya.tradition;
    const granth = language === 'hi' ? vanmaya.granthHi : vanmaya.granth;
    const translation = language === 'hi' ? vanmaya.translationHi : vanmaya.translation;
    const keyTerm =
      language === 'hi' && vanmaya.keyTermHi ? vanmaya.keyTermHi : vanmaya.keyTerm;
    const keyTermMeaning =
      language === 'hi' ? vanmaya.keyTermMeaningHi : vanmaya.keyTermMeaning;
    const paragraphs =
      language === 'hi' && vanmaya.essayHi?.length ? vanmaya.essayHi : vanmaya.essay;
    const concepts =
      language === 'hi' && vanmaya.conceptsHi?.length
        ? vanmaya.conceptsHi
        : vanmaya.concepts;
    const contemplation =
      language === 'hi' ? vanmaya.contemplationHi : vanmaya.contemplation;
    const verifiedSource =
      language === 'hi' && vanmaya.verifiedSourceHi
        ? vanmaya.verifiedSourceHi
        : vanmaya.verifiedSource;

    const isSpeakingThis =
      tts.activeSegment === `dual-sanskrit-${vanmaya.id}` &&
      (tts.isPlaying || tts.isLoading);

    const proseClass =
      language === 'hi'
        ? `font-devanagari ${scaleStyle.proseHi}`
        : scaleStyle.proseEn;

    return (
      <article
        aria-label={t('Vāṇmaya Perspective', 'वाङ्मय दृष्टिकोण')}
        className="min-w-0 space-y-5 sm:space-y-8"
      >
        {/* Perspective Header Block — Clean unboxed editorial metadata */}
        <div className="space-y-2 sm:space-y-3">
          <div
            className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] sm:text-xs font-medium ${
              isVedicModern ? 'text-[#735A36]' : 'text-[#E7C072]'
            }`}
          >
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <BookOpen className="h-3.5 w-3.5 shrink-0" />
              <span>{t('Vāṇmaya Perspective', 'वाङ्मय दृष्टिकोण')}</span>
            </span>
            <span aria-hidden="true" className="opacity-45">
              ·
            </span>
            <span className="font-mono tabular-nums">{vanmaya.indexLabel}</span>
            <span aria-hidden="true" className="opacity-45">
              ·
            </span>
            <span>{tradition}</span>
            <span aria-hidden="true" className="opacity-45">
              ·
            </span>
            <span>{vanmaya.era}</span>
          </div>

          <h2
            className={`font-display font-bold tracking-tight text-balance ${
              isSplit
                ? 'text-xl sm:text-[28px] leading-[1.22]'
                : 'text-[19px] sm:text-[38px] leading-[1.22]'
            } ${isVedicModern ? 'text-[#1C1915]' : 'text-[#FFF8EC]'}`}
          >
            {title}
          </h2>

          <p
            className={`max-w-[66ch] text-[13.5px] sm:text-[15.5px] leading-[1.64] sm:leading-[1.68] ${
              language === 'hi' ? 'font-devanagari' : ''
            } ${isVedicModern ? 'text-[#5A5144]' : 'text-[#B8C2D4]'}`}
          >
            {subtitle}
          </p>

          <p
            className={`text-[11px] sm:text-xs ${
              isVedicModern ? 'text-[#6B6153]' : 'text-[#929FB5]'
            }`}
          >
            {granth}
            <span aria-hidden="true" className="mx-2 opacity-50">
              ·
            </span>
            <span className="tabular-nums">{vanmaya.readTime}</span>
          </p>
        </div>

        {/* Primary Sanskrit Verse — Hairline top/bottom dividers, zero border-l-4 */}
        {vanmaya.sanskritDevanagari && (
          <figure
            className={`border-y py-4 sm:py-7 ${
              isVedicModern
                ? 'border-[#D7C8AE] bg-[#F5EFE2]/55 px-4 sm:px-7 rounded-xl'
                : 'border-[#F2B84B]/24 bg-[#100D08]/70 px-4 sm:px-7 rounded-xl'
            }`}
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <figcaption
                className={`text-xs font-semibold tracking-wide ${
                  isVedicModern ? 'text-[#8A6529]' : 'text-[#F2C76E]'
                }`}
              >
                {t('Primary Sanskrit Citation', 'मूल संस्कृत उद्धरण')}
              </figcaption>

              <div className="flex items-center gap-1.5">
                {tts.isSupported && (
                  <>
                    <button
                      type="button"
                      onClick={() => handleToggleSanskritAudio(vanmaya)}
                      className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 ${
                        isVedicModern
                          ? 'border-[#C9B38C] bg-[#FBF9F4] text-[#8A6529] hover:bg-[#EFE7D6] focus-visible:outline-[#8A6529]'
                          : 'border-[#F2B84B]/35 bg-[#F2B84B]/10 text-[#FFE29E] hover:bg-[#F2B84B]/20 focus-visible:outline-[#F2B84B]'
                      }`}
                    >
                      {tts.isLoading &&
                      tts.activeSegment === `dual-sanskrit-${vanmaya.id}` ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin shrink-0" />
                      ) : isSpeakingThis ? (
                        <Pause className="h-3.5 w-3.5 shrink-0" />
                      ) : (
                        <Volume2 className="h-3.5 w-3.5 shrink-0" />
                      )}
                      <span>
                        {isSpeakingThis
                          ? t('Pause', 'रोकें')
                          : t('Listen', 'श्रवण')}
                      </span>
                    </button>
                    {tts.activeSegment === `dual-sanskrit-${vanmaya.id}` &&
                      (tts.isPlaying || tts.isPaused) && (
                        <button
                          type="button"
                          onClick={tts.stop}
                          aria-label={t('Stop audio', 'श्रवण बन्द करें')}
                          className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
                            isVedicModern
                              ? 'border-[#D7C8AE] text-[#595247] hover:bg-[#EFE7D6]'
                              : 'border-white/15 text-[#CBD5E1] hover:bg-white/10'
                          }`}
                        >
                          <Square className="h-3.5 w-3.5" />
                        </button>
                      )}
                  </>
                )}

                <button
                  type="button"
                  onClick={() => {
                    const citation = [
                      `॥ ${vanmaya.sanskritDevanagari.trim()} ॥`,
                      vanmaya.sanskritTransliteration?.trim() || '',
                      `“${translation}”`,
                      `— ${title} · ${granth}${verifiedSource ? ` (${verifiedSource})` : ''}`,
                    ]
                      .filter(Boolean)
                      .join('\n\n');
                    void handleCopyDualCitation(`vanmaya-${vanmaya.id}`, citation);
                  }}
                  aria-label={t('Copy Sanskrit citation', 'संस्कृत उद्धरण कॉपी करें')}
                  title={t('Copy Mantra & Source Citation', 'मन्त्र व सन्दर्भ कॉपी करें')}
                  className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    copiedCitationKey === `vanmaya-${vanmaya.id}`
                      ? isVedicModern
                        ? 'border-[#154734] bg-[#E8F2EC] text-[#154734]'
                        : 'border-emerald-400/50 bg-emerald-500/15 text-emerald-300'
                      : isVedicModern
                        ? 'border-[#D7C8AE] bg-[#FBF9F4] text-[#595247] hover:bg-[#EFE7D6]'
                        : 'border-white/15 bg-white/[0.04] text-[#CBD5E1] hover:bg-white/10'
                  }`}
                >
                  {copiedCitationKey === `vanmaya-${vanmaya.id}` ? (
                    <>
                      <Check className="h-3.5 w-3.5 shrink-0" />
                      <span>{t('Copied', 'कॉपी')}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 shrink-0" />
                      <span className="hidden sm:inline">{t('Copy', 'कॉपी')}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <blockquote className="space-y-4">
              <p
                lang="sa"
                className={`font-devanagari font-semibold tracking-normal break-words ${scaleStyle.sanskrit} ${
                  isVedicModern ? 'text-[#251D11]' : 'text-[#FFF4D6]'
                }`}
              >
                {hasVedicSvaras(vanmaya.sanskritDevanagari) ? (
                  <VedicSvaraText
                    text={vanmaya.sanskritDevanagari}
                    enabled
                    language={language}
                  />
                ) : (
                  vanmaya.sanskritDevanagari
                )}
              </p>

              {vanmaya.sanskritTransliteration && (
                <p
                  className={`font-display text-[15.5px] sm:text-[17px] italic leading-[1.7] ${
                    isVedicModern ? 'text-[#6A573B]' : 'text-[#DFC48D]'
                  }`}
                >
                  {vanmaya.sanskritTransliteration}
                </p>
              )}

              <p
                className={`max-w-[64ch] border-t pt-4 ${
                  language === 'hi' ? 'font-devanagari' : ''
                } text-[15px] sm:text-[16px] leading-[1.75] ${
                  isVedicModern
                    ? 'border-[#DFD3BE] text-[#302A22]'
                    : 'border-white/[0.08] text-[#E6ECF6]'
                }`}
              >
                “{translation}”
              </p>
            </blockquote>
          </figure>
        )}

        {/* Key Philosophical Anchor */}
        <div
          className={`border-b pb-6 ${
            isVedicModern ? 'border-[#DFD5C3]' : 'border-white/[0.08]'
          }`}
        >
          <p
            className={`text-xs font-semibold ${
              isVedicModern ? 'text-[#8A6529]' : 'text-[#E9BE6A]'
            }`}
          >
            {t('Core Philosophical Concept', 'मूल दार्शनिक सूत्र')}
          </p>
          <p
            className={`mt-1.5 font-display text-xl sm:text-2xl font-bold leading-snug ${
              isVedicModern ? 'text-[#1C1915]' : 'text-[#FFF7E6]'
            }`}
          >
            {keyTerm}
          </p>
          <p
            className={`mt-2 max-w-[66ch] ${proseClass} ${
              isVedicModern ? 'text-[#3A342B]' : 'text-[#D6DFEE]'
            }`}
          >
            {keyTermMeaning}
          </p>
        </div>

        {/* Main Editorial Essay */}
        <div className="space-y-5 max-w-[66ch]">
          {paragraphs.map((para, idx) => (
            <p
              key={idx}
              className={`${proseClass} ${
                isVedicModern ? 'text-[#26221C]' : 'text-[#E3EAF5]'
              } ${
                idx === 0 && language === 'en'
                  ? 'first-letter:float-left first-letter:mr-2.5 first-letter:mt-1 first-letter:font-display first-letter:text-[2.85rem] first-letter:font-bold first-letter:leading-[0.82]'
                  : ''
              }`}
            >
              {para}
            </p>
          ))}
        </div>

        {/* Structured Lexicon / Concepts Definition List (Zero Cards-in-Cards) */}
        {concepts && concepts.length > 0 && (
          <section
            aria-label={t('Key Sanskrit Concepts', 'प्रमुख वैदिक पारिभाषिक शब्द')}
            className={`border-t pt-6 ${
              isVedicModern ? 'border-[#DFD5C3]' : 'border-white/[0.09]'
            }`}
          >
            <h3
              className={`font-display text-xl font-bold ${
                isVedicModern ? 'text-[#1C1915]' : 'text-[#FFF8EC]'
              }`}
            >
              {t('Foundational Terms', 'आधारभूत पारिभाषिक शब्द')}
            </h3>
            <dl
              className={`mt-4 divide-y ${
                isVedicModern ? 'divide-[#E6DDD0]' : 'divide-white/[0.07]'
              }`}
            >
              {concepts.map((item, i) => (
                <div
                  key={`${item.name}-${i}`}
                  className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-[minmax(140px,190px)_1fr] sm:gap-5"
                >
                  <dt
                    className={`font-display text-base font-bold leading-snug ${
                      isVedicModern ? 'text-[#7D5A20]' : 'text-[#F5CC7A]'
                    }`}
                  >
                    {item.name}
                  </dt>
                  <dd
                    className={`text-sm leading-[1.7] ${
                      language === 'hi' ? 'font-devanagari' : ''
                    } ${isVedicModern ? 'text-[#3C362D]' : 'text-[#CFD9E8]'}`}
                  >
                    {item.gloss}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {/* Contemplative Inquiry & Provenance */}
        {contemplation && (
          <div
            className={`border-t pt-6 ${
              isVedicModern ? 'border-[#DFD5C3]' : 'border-white/[0.09]'
            }`}
          >
            <p
              className={`text-xs font-semibold ${
                isVedicModern ? 'text-[#8A6529]' : 'text-[#F2C76E]'
              }`}
            >
              {t('Contemplative Inquiry', 'मनन एवं स्वाध्याय')}
            </p>
            <p
              className={`mt-2 max-w-[66ch] ${proseClass} italic ${
                isVedicModern ? 'text-[#383127]' : 'text-[#E2EAF7]'
              }`}
            >
              {contemplation}
            </p>
          </div>
        )}

        {verifiedSource && (
          <p
            className={`border-t pt-4 text-xs leading-relaxed ${
              isVedicModern
                ? 'border-[#E6DDD0] text-[#6A6052]'
                : 'border-white/[0.07] text-[#8E9BB2]'
            }`}
          >
            {verifiedSource}
          </p>
        )}

        {/* Action Footer for Vāṇmaya Lens */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2">
          <button
            type="button"
            onClick={() => onOpenFullEntry(vanmaya)}
            className={`inline-flex min-h-[38px] sm:min-h-[42px] items-center gap-1.5 sm:gap-2 rounded-xl border px-3.5 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 ${
              isVedicModern
                ? 'border-[#C9B38C] bg-[#F5EFE2] text-[#7A561D] hover:bg-[#ECE2CE] focus-visible:outline-[#8A6529]'
                : 'border-[#F2B84B]/40 bg-[#F2B84B]/12 text-[#FFE29E] hover:bg-[#F2B84B]/22 focus-visible:outline-[#F2B84B]'
            }`}
          >
            <span>{t('Open Full Vāṇmaya Granth', 'सम्पूर्ण वाङ्मय ग्रन्थ खोलें')}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" />
          </button>

          {!isSplit && (
            <button
              type="button"
              onClick={() => handleSelectLens('science', true)}
              className={`inline-flex min-h-[38px] sm:min-h-[42px] items-center gap-1.5 sm:gap-2 rounded-xl border px-3.5 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 ${
                isVedicModern
                  ? 'border-[#154734]/35 bg-[#154734] text-[#FBF9F4] hover:bg-[#103829] focus-visible:outline-[#154734]'
                  : 'border-[#38D4FF]/50 bg-[#38D4FF]/16 text-[#D8F6FF] hover:bg-[#38D4FF]/26 focus-visible:outline-[#38D4FF]'
              }`}
            >
              <span>{t('View Science Perspective', 'विज्ञान दृष्टिकोण देखें')}</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </button>
          )}
        </div>
      </article>
    );
  };

  // Render the Science editorial perspective column
  const renderSciencePerspective = (science: ScienceEntry, isSplit = false) => {
    const title =
      language === 'hi' && science.titleHi ? science.titleHi : science.title;
    const subtitle =
      language === 'hi' && science.subtitleHi
        ? science.subtitleHi
        : science.subtitle;
    const discipline =
      language === 'hi' && science.disciplineHi
        ? science.disciplineHi
        : science.discipline;
    const primaryPrinciple =
      language === 'hi' && science.primaryPrincipleHi
        ? science.primaryPrincipleHi
        : science.primaryPrinciple;
    const metricLabel =
      language === 'hi' && science.metricLabelHi
        ? science.metricLabelHi
        : science.metricLabel;
    const keyObservation =
      language === 'hi' && science.keyObservationHi
        ? science.keyObservationHi
        : science.keyObservation;
    const paragraphs =
      language === 'hi' && science.essayHi?.length
        ? science.essayHi
        : science.essay;
    const anchors =
      language === 'hi' && science.anchorsHi?.length
        ? science.anchorsHi
        : science.anchors;
    const researchHorizon =
      language === 'hi' && science.researchHorizonHi
        ? science.researchHorizonHi
        : science.researchHorizon;
    const verifiedSource =
      language === 'hi' && science.verifiedSourceHi
        ? science.verifiedSourceHi
        : science.verifiedSource;

    const proseClass =
      language === 'hi'
        ? `font-devanagari ${scaleStyle.proseHi}`
        : scaleStyle.proseEn;

    return (
      <article
        aria-label={t('Science Perspective', 'विज्ञान दृष्टिकोण')}
        className="min-w-0 space-y-5 sm:space-y-8"
      >
        {/* Perspective Header Block — Clean unboxed editorial metadata */}
        <div className="space-y-2 sm:space-y-3">
          <div
            className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] sm:text-xs font-medium ${
              isVedicModern ? 'text-[#154734]' : 'text-[#7BE0FF]'
            }`}
          >
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <Atom className="h-3.5 w-3.5 shrink-0" />
              <span>{t('Science Perspective', 'विज्ञान दृष्टिकोण')}</span>
            </span>
            <span aria-hidden="true" className="opacity-45">
              ·
            </span>
            <span className="font-mono tabular-nums">{science.indexLabel}</span>
            <span aria-hidden="true" className="opacity-45">
              ·
            </span>
            <span>{discipline}</span>
          </div>

          <h2
            className={`font-display font-bold tracking-tight text-balance ${
              isSplit
                ? 'text-xl sm:text-[28px] leading-[1.22]'
                : 'text-[19px] sm:text-[38px] leading-[1.22]'
            } ${isVedicModern ? 'text-[#1C1915]' : 'text-[#FFF8EC]'}`}
          >
            {title}
          </h2>

          <p
            className={`max-w-[66ch] text-[13.5px] sm:text-[15.5px] leading-[1.64] sm:leading-[1.68] ${
              language === 'hi' ? 'font-devanagari' : ''
            } ${isVedicModern ? 'text-[#4F5A54]' : 'text-[#B4C4D8]'}`}
          >
            {subtitle}
          </p>

          <p
            className={`text-[11px] sm:text-xs ${
              isVedicModern ? 'text-[#5C6660]' : 'text-[#8FA2BA]'
            }`}
          >
            {primaryPrinciple}
            <span aria-hidden="true" className="mx-2 opacity-50">
              ·
            </span>
            <span className="tabular-nums">{science.readTime}</span>
          </p>
        </div>

        {/* Key Empirical Measurement & Observation — Crisp hairline box, tabular figures */}
        <section
          aria-label={t('Primary Empirical Observation', 'मुख्य वैज्ञानिक अवलोकन')}
          className={`rounded-xl border-y px-4 py-4 sm:px-7 sm:py-7 ${
            isVedicModern
              ? 'border-[#BFCFC6] bg-[#EFF4F1]/75'
              : 'border-[#38D4FF]/24 bg-[#07101A]/75'
          }`}
        >
          <div className="mb-3 flex items-center justify-between gap-2">
            <span
              className={`text-[11px] font-semibold uppercase tracking-wider ${
                isVedicModern ? 'text-[#154734]/80' : 'text-[#7BE0FF]/80'
              }`}
            >
              {t('Empirical Summary', 'वैज्ञानिक सारांश')}
            </span>
            <button
              type="button"
              onClick={() => {
                const summaryCitation = [
                  `${title} (${discipline})`,
                  `${metricLabel}: ${science.metricValue}`,
                  `${primaryPrinciple}`,
                  keyObservation,
                  verifiedSource ? `Source: ${verifiedSource}` : '',
                ]
                  .filter(Boolean)
                  .join('\n\n');
                void handleCopyDualCitation(`science-${science.id}`, summaryCitation);
              }}
              aria-label={t('Copy scientific citation', 'वैज्ञानिक सारांश कॉपी करें')}
              className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                copiedCitationKey === `science-${science.id}`
                  ? isVedicModern
                    ? 'border-[#154734] bg-[#E2ECE6] text-[#154734]'
                    : 'border-emerald-400/50 bg-emerald-500/15 text-emerald-300'
                  : isVedicModern
                    ? 'border-[#BFCFC6] bg-[#FBF9F4] text-[#3F534A] hover:bg-[#E2ECE6]'
                    : 'border-white/15 bg-white/[0.04] text-[#B8D4E8] hover:bg-white/10'
              }`}
            >
              {copiedCitationKey === `science-${science.id}` ? (
                <>
                  <Check className="h-3.5 w-3.5 shrink-0" />
                  <span>{t('Copied', 'कॉपी')}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 shrink-0" />
                  <span>{t('Copy', 'कॉपी')}</span>
                </>
              )}
            </button>
          </div>
          <div className="flex flex-col gap-2 sm:gap-3 sm:flex-row sm:items-baseline sm:justify-between">
            <div className="min-w-0">
              <p
                className={`text-xs font-semibold ${
                  isVedicModern ? 'text-[#154734]' : 'text-[#7BE0FF]'
                }`}
              >
                {metricLabel}
              </p>
              <p
                className={`mt-1 font-mono text-xl sm:text-3xl font-bold tabular-nums tracking-tight ${
                  isVedicModern ? 'text-[#102B20]' : 'text-[#E8FAFF]'
                }`}
              >
                {science.metricValue}
              </p>
            </div>
            <p
              className={`text-xs sm:text-right max-w-xs leading-relaxed ${
                isVedicModern ? 'text-[#3F534A]' : 'text-[#9CB8CE]'
              }`}
            >
              {primaryPrinciple}
            </p>
          </div>

          <p
            className={`mt-5 border-t pt-4 max-w-[64ch] text-[15px] sm:text-[16px] leading-[1.75] ${
              language === 'hi' ? 'font-devanagari' : ''
            } ${
              isVedicModern
                ? 'border-[#CDDBD3] text-[#212D27]'
                : 'border-white/[0.08] text-[#E4F0FA]'
            }`}
          >
            {keyObservation}
          </p>
        </section>

        {/* Main Empirical Essay with Interactive Scientific Glossary */}
        <div className="space-y-5 max-w-[66ch]">
          {paragraphs.map((para, idx) => (
            <p
              key={idx}
              className={`${proseClass} ${
                isVedicModern ? 'text-[#212824]' : 'text-[#E1ECF7]'
              }`}
            >
              <AnnotatedScienceText
                text={para}
                isGlossaryEnabled
                onSelectTerm={(term) => setActiveGlossaryTerm(term)}
              />
            </p>
          ))}
        </div>

        {/* Quantitative Anchors Definition Table (Tabular Numerals) */}
        {anchors && anchors.length > 0 && (
          <section
            aria-label={t('Empirical Anchors', 'वैज्ञानिक मापदण्ड')}
            className={`border-t pt-6 ${
              isVedicModern ? 'border-[#D0DDD5]' : 'border-white/[0.09]'
            }`}
          >
            <h3
              className={`font-display text-xl font-bold ${
                isVedicModern ? 'text-[#1C1915]' : 'text-[#FFF8EC]'
              }`}
            >
              {t('Empirical Anchors', 'मापन एवं वैज्ञानिक आधार')}
            </h3>
            <dl
              className={`mt-4 divide-y ${
                isVedicModern ? 'divide-[#DCE5DF]' : 'divide-white/[0.07]'
              }`}
            >
              {anchors.map((anchor, i) => (
                <div
                  key={`${anchor.label}-${i}`}
                  className="grid grid-cols-1 gap-1.5 py-3.5 sm:grid-cols-[minmax(145px,185px)_minmax(110px,140px)_1fr] sm:items-baseline sm:gap-4"
                >
                  <dt
                    className={`text-sm font-semibold leading-snug ${
                      isVedicModern ? 'text-[#154734]' : 'text-[#8CE4FF]'
                    }`}
                  >
                    {anchor.label}
                  </dt>
                  <dd
                    className={`font-mono text-sm font-semibold tabular-nums ${
                      isVedicModern ? 'text-[#1C1915]' : 'text-[#F5FAFF]'
                    }`}
                  >
                    {anchor.value}
                  </dd>
                  <dd
                    className={`text-sm leading-[1.68] ${
                      language === 'hi' ? 'font-devanagari' : ''
                    } ${isVedicModern ? 'text-[#424D47]' : 'text-[#C4D3E4]'}`}
                  >
                    {anchor.note}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {/* Active Research Horizon */}
        {researchHorizon && (
          <div
            className={`border-t pt-6 ${
              isVedicModern ? 'border-[#D0DDD5]' : 'border-white/[0.09]'
            }`}
          >
            <p
              className={`text-xs font-semibold ${
                isVedicModern ? 'text-[#154734]' : 'text-[#7BE0FF]'
              }`}
            >
              {t('Active Research Horizon', 'सक्रिय अनुसंधान दिशा')}
            </p>
            <p
              className={`mt-2 max-w-[66ch] ${proseClass} ${
                isVedicModern ? 'text-[#28332D]' : 'text-[#DCE9F6]'
              }`}
            >
              {researchHorizon}
            </p>
          </div>
        )}

        {verifiedSource && (
          <p
            className={`border-t pt-4 text-xs leading-relaxed ${
              isVedicModern
                ? 'border-[#DCE5DF] text-[#5B6861]'
                : 'border-white/[0.07] text-[#8FA2BA]'
            }`}
          >
            {verifiedSource}
          </p>
        )}

        {/* Action Footer for Science Lens */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2">
          <button
            type="button"
            onClick={() => onOpenFullEntry(science)}
            className={`inline-flex min-h-[38px] sm:min-h-[42px] items-center gap-1.5 sm:gap-2 rounded-xl border px-3.5 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 ${
              isVedicModern
                ? 'border-[#B6C9BF] bg-[#EFF5F1] text-[#154734] hover:bg-[#E2ECE6] focus-visible:outline-[#154734]'
                : 'border-[#38D4FF]/40 bg-[#38D4FF]/12 text-[#B8F0FF] hover:bg-[#38D4FF]/22 focus-visible:outline-[#38D4FF]'
            }`}
          >
            <span>{t('Open Full Science Monograph', 'सम्पूर्ण वैज्ञानिक शोध खोलें')}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" />
          </button>

          {!isSplit && (
            <button
              type="button"
              onClick={() => handleSelectLens('vanmaya', true)}
              className={`inline-flex min-h-[38px] sm:min-h-[42px] items-center gap-1.5 sm:gap-2 rounded-xl border px-3.5 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 ${
                isVedicModern
                  ? 'border-[#8A6529]/35 bg-[#8A6529] text-[#FBF9F4] hover:bg-[#73521E] focus-visible:outline-[#8A6529]'
                  : 'border-[#F2B84B]/50 bg-[#F2B84B]/16 text-[#FFF0C4] hover:bg-[#F2B84B]/26 focus-visible:outline-[#F2B84B]'
              }`}
            >
              <ArrowLeft className="h-4 w-4 shrink-0" />
              <span>{t('View Vāṇmaya Perspective', 'वाङ्मय दृष्टिकोण देखें')}</span>
            </button>
          )}
        </div>
      </article>
    );
  };

  const activeBridgeTitle = resolvedTopic
    ? language === 'hi'
      ? resolvedTopic.bridge.titleHi
      : resolvedTopic.bridge.titleEn
    : t('Dual-Lens Reader', 'द्वि-दृष्टि पठन कक्ष');

  const activeBridgeQuestion = resolvedTopic
    ? language === 'hi'
      ? resolvedTopic.bridge.questionHi
      : resolvedTopic.bridge.questionEn
    : '';

  const activeBridgeNote = resolvedTopic
    ? language === 'hi'
      ? resolvedTopic.bridge.bridgeNoteHi
      : resolvedTopic.bridge.bridgeNoteEn
    : '';

  const currentSaved = activeEntry ? isEntrySaved(activeEntry.id) : false;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={t('Dual-Lens Reader', 'द्वि-दृष्टि पठन कक्ष')}
      initial={{opacity: 0}}
      animate={{opacity: 1}}
      exit={{opacity: 0}}
      transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
      {...edgeTouchProps}
      className={`fixed inset-0 z-50 flex flex-col overflow-hidden ${
        isVedicModern
          ? 'bg-[#FBF9F4] text-[#1C1915]'
          : 'bg-[#05070D] text-[#F4EFE6]'
      }`}
    >
      <EdgeBackGestureOverlay
        pillRef={edgeBackPillRef}
        tone={isVanmayaActive ? 'gold' : 'cyan'}
      />
      {isLowGlare && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[29] transition-opacity duration-300"
          style={{
            background: isVedicModern
              ? 'rgba(176, 128, 56, 0.14)'
              : 'rgba(14, 9, 2, 0.24)',
          }}
        />
      )}

      {/* Compact Sticky Reader Bar (56px — stays well below 15% mobile sticky cap) */}
      <header
        className={`relative z-30 shrink-0 border-b pt-[var(--safe-top)] backdrop-blur-xl ${
          isVedicModern
            ? 'border-[#DFD4C0] bg-[#FBF9F4]/96'
            : 'border-white/[0.1] bg-[#060911]/95'
        }`}
      >
        {/* 1:1 GPU Reading Progress Hairline */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] ${
            isVedicModern ? 'bg-[#E6DDD0]' : 'bg-white/[0.05]'
          }`}
        >
          <div
            ref={progressBarRef}
            className={`h-full will-change-transform ${
              isVedicModern
                ? isVanmayaActive
                  ? 'bg-[#8A6529]'
                  : 'bg-[#154734]'
                : isVanmayaActive
                  ? 'bg-[#F2B84B]'
                  : 'bg-[#38D4FF]'
            }`}
            style={{transform: 'scaleX(0)', transformOrigin: '0% 50%'}}
          />
        </div>

        <div className="mx-auto flex h-[44px] sm:h-[52px] max-w-6xl items-center justify-between gap-2 px-2.5 sm:px-6">
          {/* Left: Back Button */}
          <button
            type="button"
            onClick={handleClose}
            aria-label={t('Close Dual-Lens Reader', 'द्वि-दृष्टि कक्ष बन्द करें')}
            className={`inline-flex min-h-[36px] sm:min-h-[40px] items-center gap-1.5 rounded-xl px-2 sm:px-2.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 ${
              isVedicModern
                ? 'text-[#4E473D] hover:bg-[#EFE8DA] hover:text-[#1C1915] focus-visible:outline-[#154734]'
                : 'text-[#D6DFEE] hover:bg-white/[0.08] hover:text-[#FFF8EC] focus-visible:outline-[#F2B84B]'
            }`}
          >
            <ArrowLeft className="h-4.5 w-4.5 shrink-0" />
            <span className="hidden sm:inline">{t('Back', 'वापस')}</span>
          </button>

          {/* Center: Title */}
          <div className="min-w-0 flex-1 text-center px-1">
            <p
              className={`truncate font-display text-[15px] sm:text-lg font-bold leading-tight ${
                isVedicModern ? 'text-[#1C1915]' : 'text-[#FFF8EC]'
              }`}
            >
              {activeBridgeTitle}
            </p>
          </div>

          {/* Right: Functional Controls (Topics, Font Size, Desktop Split, Bookmark) */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
            {/* Font size stepper (desktop & tablet) */}
            <div
              className={`hidden md:inline-flex items-center rounded-xl border p-0.5 ${
                isVedicModern
                  ? 'border-[#DCD1BE] bg-[#F3EDE0]'
                  : 'border-white/[0.12] bg-white/[0.04]'
              }`}
            >
              <button
                type="button"
                onClick={() => handleStepFont(-1)}
                disabled={fontScale === 'compact'}
                aria-label={t('Decrease text size', 'अक्षर छोटे करें')}
                className="flex h-8 w-8 items-center justify-center rounded-lg transition-colors disabled:opacity-35 hover:bg-black/5 dark:hover:bg-white/10"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="px-1.5 font-mono text-[11px] tabular-nums opacity-75">
                A
              </span>
              <button
                type="button"
                onClick={() => handleStepFont(1)}
                disabled={fontScale === 'large'}
                aria-label={t('Increase text size', 'अक्षर बड़े करें')}
                className="flex h-8 w-8 items-center justify-center rounded-lg transition-colors disabled:opacity-35 hover:bg-black/5 dark:hover:bg-white/10"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Desktop Split Comparison Toggle */}
            <button
              type="button"
              onClick={handleToggleLayoutMode}
              aria-pressed={layoutMode === 'split'}
              title={t('Toggle Side-by-Side Comparison', 'साथ-साथ तुलना दृश्य')}
              className={`hidden lg:inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                layoutMode === 'split'
                  ? isVedicModern
                    ? 'border-[#154734] bg-[#154734] text-[#FBF9F4]'
                    : 'border-[#F2B84B]/60 bg-[#F2B84B]/20 text-[#FFF0C4]'
                  : isVedicModern
                    ? 'border-[#DCD1BE] bg-[#F3EDE0] text-[#3F382E] hover:bg-[#EAE1CE]'
                    : 'border-white/[0.12] bg-white/[0.05] text-[#D8E2F2] hover:bg-white/[0.1]'
              }`}
            >
              <Columns2 className="h-3.5 w-3.5 shrink-0" />
              <span>
                {layoutMode === 'split'
                  ? t('Single Lens', 'एकल दृष्टि')
                  : t('Split Compare', 'तुलना दृश्य')}
              </span>
            </button>

            {/* Low-Glare Warm Eye-Comfort Toggle */}
            <button
              type="button"
              onClick={toggleLowGlare}
              aria-pressed={isLowGlare}
              aria-label={t('Low-Glare Eye-Comfort Mode', 'मृदु लो-ग्लेयर (नेत्र-सुकून)')}
              title={t('Low-Glare Eye-Comfort Mode', 'मृदु लो-ग्लेयर (नेत्र-सुकून)')}
              className={`flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border transition-colors shrink-0 ${
                isLowGlare
                  ? isVedicModern
                    ? 'border-[#8A6529] bg-[#8A6529] text-[#FBF9F4]'
                    : 'border-[#F2B84B]/60 bg-[#F2B84B]/20 text-[#FFE39F]'
                  : isVedicModern
                    ? 'border-[#DCD1BE] bg-[#F3EDE0] text-[#3F382E] hover:bg-[#EAE1CE]'
                    : 'border-white/[0.12] bg-white/[0.05] text-[#D8E2F2] hover:bg-white/[0.1]'
              }`}
            >
              <Eye className="h-4 w-4 shrink-0" />
            </button>

            {/* All Topics Picker */}
            <button
              type="button"
              onClick={() => setIsTopicSheetOpen(true)}
              aria-label={t('Choose Dual-Lens Topic', 'विषय चुनें')}
              className={`inline-flex min-h-[36px] sm:min-h-[40px] items-center gap-1.5 rounded-xl border px-2.5 sm:px-3 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                isVedicModern
                  ? 'border-[#DCD1BE] bg-[#F3EDE0] text-[#3F382E] hover:bg-[#EAE1CE]'
                  : 'border-white/[0.12] bg-white/[0.05] text-[#D8E2F2] hover:bg-white/[0.1]'
              }`}
            >
              <List className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">{t('Topics', 'विषय')}</span>
            </button>

            {/* Bookmark active entry */}
            {activeEntry && (
              <button
                type="button"
                onClick={() => onToggleSave(activeEntry.id, activeEntry.realm)}
                aria-label={
                  currentSaved
                    ? t('Remove bookmark', 'बुकमार्क हटाएं')
                    : t('Save current perspective', 'वर्तमान दृष्टिकोण सहेजें')
                }
                aria-pressed={currentSaved}
                className={`flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl transition-colors shrink-0 ${
                  currentSaved
                    ? isVedicModern
                      ? isVanmayaActive
                        ? 'bg-[#8A6529]/15 text-[#8A6529]'
                        : 'bg-[#154734]/15 text-[#154734]'
                      : isVanmayaActive
                        ? 'bg-[#F2B84B]/18 text-[#FFE099]'
                        : 'bg-[#38D4FF]/18 text-[#9CEBFF]'
                    : isVedicModern
                      ? 'text-[#595247] hover:bg-[#EFE8DA]'
                      : 'text-[#9BA8BE] hover:bg-white/[0.08]'
                }`}
              >
                <Bookmark
                  className="h-4 w-4 sm:h-4.5 sm:w-4.5"
                  fill={currentSaved ? 'currentColor' : 'none'}
                />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Scrollable Reading Canvas */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="reader-scroll-container flex-1 overflow-y-auto"
      >
        <div
          className={`mx-auto w-full px-3.5 pt-3.5 pb-14 sm:px-6 sm:pt-9 sm:pb-20 lg:px-8 ${
            layoutMode === 'split' ? 'max-w-6xl' : 'max-w-3xl'
          }`}
        >
          {/* Loading / Error State if Science JSON is still fetching */}
          {!resolvedTopic ? (
            <div
              className={`my-16 rounded-2xl border p-8 text-center ${
                isVedicModern
                  ? 'border-[#DFD4C0] bg-[#F5EFE2]'
                  : 'border-white/[0.1] bg-[#0B0F1A]'
              }`}
            >
              {universeError ? (
                <>
                  <p className="font-display text-2xl font-bold">
                    {t(
                      'Unable to load Dual-Lens perspectives',
                      'द्वि-दृष्टि सामग्री लोड नहीं हो सकी',
                    )}
                  </p>
                  <p className="mt-2 text-sm opacity-75">{universeError}</p>
                  <button
                    type="button"
                    onClick={() => void retryUniverseData()}
                    className={`mt-5 inline-flex min-h-[42px] items-center rounded-xl px-5 py-2 text-sm font-semibold ${
                      isVedicModern
                        ? 'bg-[#154734] text-[#FBF9F4]'
                        : 'bg-[#38D4FF]/20 text-[#D8F6FF] border border-[#38D4FF]/45'
                    }`}
                  >
                    {t('Retry Loading', 'पुनः प्रयास करें')}
                  </button>
                </>
              ) : (
                <div className="flex flex-col items-center gap-3 py-6">
                  <Loader2 className="h-6 w-6 animate-spin opacity-75" />
                  <p className="text-sm opacity-80">
                    {isUniverseLoading
                      ? t(
                          'Preparing Vāṇmaya & Science perspectives...',
                          'वाङ्मय व विज्ञान दृष्टिकोण तैयार किए जा रहे हैं...',
                        )
                      : t('Loading archive...', 'अभिलेख लोड हो रहा है...')}
                  </p>
                </div>
              )}
            </div>
          ) : (
            <>
              {/* Shared Topic Masthead */}
              <section
                aria-label={t('Shared Topic Context', 'साझा विषय परिचय')}
                className={`border-b pb-4 sm:pb-8 ${
                  isVedicModern ? 'border-[#DFD5C3]' : 'border-white/[0.09]'
                }`}
              >
                {/* Clean unboxed editorial metadata line */}
                <div
                  className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] sm:text-xs ${
                    isVedicModern ? 'text-[#6A6052]' : 'text-[#96A5BC]'
                  }`}
                >
                  <span className="font-mono tabular-nums font-semibold">
                    {resolvedTopic.bridge.indexLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {t(
                      'Dual-Lens Comparative Inquiry',
                      'द्वि-दृष्टि तुलनात्मक स्वाध्याय',
                    )}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {t(
                      'Distinct Methods, Shared Question',
                      'पृथक् प्रमाण-पद्धति, साझा जिज्ञासा',
                    )}
                  </span>
                </div>

                <h1
                  className={`mt-2 sm:mt-3 font-display text-[21px] sm:text-4xl font-bold leading-[1.18] tracking-tight text-balance ${
                    isVedicModern ? 'text-[#1C1915]' : 'text-[#FFF8EC]'
                  }`}
                >
                  {activeBridgeTitle}
                </h1>

                <p
                  className={`mt-2 sm:mt-3 max-w-[66ch] font-display text-[15.5px] sm:text-[21px] italic leading-[1.52] ${
                    isVedicModern ? 'text-[#5D4C32]' : 'text-[#E5D3AC]'
                  }`}
                >
                  {activeBridgeQuestion}
                </p>

                <p
                  className={`mt-2 sm:mt-3 max-w-[66ch] text-[13px] sm:text-sm leading-[1.68] sm:leading-[1.72] ${
                    language === 'hi' ? 'font-devanagari' : ''
                  } ${isVedicModern ? 'text-[#4F483E]' : 'text-[#AEBBD0]'}`}
                >
                  {activeBridgeNote}
                </p>

                {/* Horizontal Topic Selector Rail (Interactive filter buttons, touch-action safe) */}
                <div className="mt-3.5 sm:mt-5">
                  <div
                    role="region"
                    aria-label={t('Switch Dual-Lens Topic', 'अन्य विषय चुनें')}
                    className="reader-chip-rail -mx-1 flex items-center gap-1.5 overflow-x-auto px-1 pb-1"
                  >
                    {DUAL_LENS_TOPICS.map((item) => {
                      const isCurrent = item.id === resolvedTopic.bridge.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelectBridgeTopic(item.id)}
                          aria-current={isCurrent ? 'true' : undefined}
                          className={`inline-flex min-h-[32px] sm:min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1 sm:px-3 sm:py-1.5 text-[11px] sm:text-xs font-medium transition-colors whitespace-nowrap focus-visible:outline-2 ${
                            isCurrent
                              ? isVedicModern
                                ? 'border-[#1C1915] bg-[#1C1915] text-[#FBF9F4]'
                                : 'border-[#F2B84B]/70 bg-[#F2B84B]/18 text-[#FFF2D2]'
                              : isVedicModern
                                ? 'border-[#DFD5C3] bg-[#F4EEE2] text-[#4E473D] hover:border-[#B89862] hover:text-[#1C1915]'
                                : 'border-white/[0.1] bg-white/[0.03] text-[#9BA9BF] hover:border-white/25 hover:text-[#F4EFE6]'
                          }`}
                        >
                          <span className="font-mono text-[10px] tabular-nums opacity-75">
                            {item.indexLabel}
                          </span>
                          <span className="max-w-[165px] sm:max-w-[190px] truncate">
                            {language === 'hi' ? item.titleHi : item.titleEn}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </section>

              {/* Focal Interactive Lens Toggle Bar (Single-Column Mode or Mobile) */}
              <div
                ref={perspectiveTopRef}
                className={`py-4 sm:py-6 ${layoutMode === 'split' ? 'lg:hidden' : ''}`}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  {/* Switcher container with localized sacred geometry particle burst & touch-swipe support */}
                  <div className="relative w-full sm:w-auto sm:min-w-[356px]">
                    {/* Ambient compositor-only realm aura behind the switcher */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-2 rounded-2xl transition-opacity duration-300"
                      style={{
                        background: isVedicModern
                          ? isVanmayaActive
                            ? 'radial-gradient(60% 100% at 28% 50%, rgba(138,101,41,0.14), transparent 72%)'
                            : 'radial-gradient(60% 100% at 72% 50%, rgba(21,71,52,0.14), transparent 72%)'
                          : isVanmayaActive
                            ? 'radial-gradient(60% 100% at 28% 50%, rgba(242,184,75,0.22), transparent 72%)'
                            : 'radial-gradient(60% 100% at 72% 50%, rgba(56,212,255,0.22), transparent 72%)',
                      }}
                    />

                    {/* Localized Sacred Geometry Particle Burst over the Switcher */}
                    <SacredGeometryTransition
                      burstKey={transitionBurstKey}
                      targetRealm={activeLens}
                      direction={lensDirection}
                      isVedicModern={isVedicModern}
                      isDualHarmony={isDualHarmonyBurst}
                      variant="toggle"
                      className="absolute -inset-x-4 -inset-y-5 z-20 h-[calc(100%+40px)] w-[calc(100%+32px)]"
                    />

                    <div
                      role="tablist"
                      aria-label={t(
                        'Toggle reading perspective between Vāṇmaya and Science',
                        'वाङ्मय और विज्ञान दृष्टिकोण बदलें',
                      )}
                      onTouchStart={(e) => {
                        if (e.touches.length === 1) {
                          toggleSwipeStartXRef.current = e.touches[0].clientX;
                        }
                      }}
                      onTouchEnd={(e) => {
                        const startX = toggleSwipeStartXRef.current;
                        toggleSwipeStartXRef.current = null;
                        if (startX === null || e.changedTouches.length === 0) return;
                        const deltaX = e.changedTouches[0].clientX - startX;
                        if (Math.abs(deltaX) > 36) {
                          handleSelectLens(deltaX > 0 ? 'science' : 'vanmaya');
                        }
                      }}
                      className={`relative z-10 grid w-full grid-cols-2 rounded-xl border p-1 transition-colors duration-300 ${
                        isVedicModern
                          ? isVanmayaActive
                            ? 'border-[#CBB68F] bg-[#F1EADE]'
                            : 'border-[#B6CCC0] bg-[#EDF2EF]'
                          : isVanmayaActive
                            ? 'border-[#F2B84B]/28 bg-[#0D0B09]'
                            : 'border-[#38D4FF]/28 bg-[#080E17]'
                      }`}
                    >
                      {/* Vāṇmaya Tab */}
                      <motion.button
                        type="button"
                        role="tab"
                        id="dual-lens-tab-vanmaya"
                        aria-selected={isVanmayaActive}
                        aria-controls="dual-lens-panel"
                        whileTap={prefersReducedMotion ? undefined : {scale: 0.975}}
                        transition={LENS_INDICATOR_SPRING}
                        onClick={() => handleSelectLens('vanmaya')}
                        className={`relative z-10 inline-flex min-h-[38px] sm:min-h-[44px] items-center justify-center gap-2 rounded-lg px-3 py-1.5 sm:px-4 sm:py-2 text-[13px] sm:text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 ${
                          isVanmayaActive
                            ? isVedicModern
                              ? 'text-[#FBF9F4] focus-visible:outline-[#8A6529]'
                              : 'text-[#FFF4D6] focus-visible:outline-[#F2B84B]'
                            : isVedicModern
                              ? 'text-[#5A5246] hover:text-[#1C1915]'
                              : 'text-[#96A5BC] hover:text-[#FFF8EC]'
                        }`}
                      >
                        {isVanmayaActive && (
                          <motion.span
                            layoutId="dualLensActiveIndicator"
                            transition={
                              prefersReducedMotion
                                ? {duration: 0.12}
                                : LENS_INDICATOR_SPRING
                            }
                            aria-hidden="true"
                            className={`absolute inset-0 rounded-lg ${
                              isVedicModern
                                ? 'bg-[#8A6529] shadow-[0_4px_14px_-3px_rgba(138,101,41,0.45)]'
                                : 'border border-[#F2B84B]/65 bg-gradient-to-b from-[#F2B84B]/26 to-[#F2B84B]/14 shadow-[0_0_22px_-4px_rgba(242,184,75,0.42)]'
                            }`}
                          />
                        )}
                        <motion.span
                          aria-hidden="true"
                          animate={
                            prefersReducedMotion
                              ? undefined
                              : isVanmayaActive
                                ? {scale: [0.84, 1.12, 1], rotate: [0, -6, 0]}
                                : {scale: 0.96, rotate: 0}
                          }
                          transition={{duration: 0.36, ease: [0.22, 1.28, 0.36, 1]}}
                          className="relative z-10 inline-flex items-center"
                        >
                          <BookOpen className="h-4 w-4 shrink-0" />
                        </motion.span>
                        <span className="relative z-10">
                          {t('Vāṇmaya', 'वाङ्मय')}
                        </span>
                      </motion.button>

                      {/* Science Tab */}
                      <motion.button
                        type="button"
                        role="tab"
                        id="dual-lens-tab-science"
                        aria-selected={!isVanmayaActive}
                        aria-controls="dual-lens-panel"
                        whileTap={prefersReducedMotion ? undefined : {scale: 0.975}}
                        transition={LENS_INDICATOR_SPRING}
                        onClick={() => handleSelectLens('science')}
                        className={`relative z-10 inline-flex min-h-[38px] sm:min-h-[44px] items-center justify-center gap-2 rounded-lg px-3 py-1.5 sm:px-4 sm:py-2 text-[13px] sm:text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 ${
                          !isVanmayaActive
                            ? isVedicModern
                              ? 'text-[#FBF9F4] focus-visible:outline-[#154734]'
                              : 'text-[#E0F8FF] focus-visible:outline-[#38D4FF]'
                            : isVedicModern
                              ? 'text-[#5A5246] hover:text-[#1C1915]'
                              : 'text-[#96A5BC] hover:text-[#FFF8EC]'
                        }`}
                      >
                        {!isVanmayaActive && (
                          <motion.span
                            layoutId="dualLensActiveIndicator"
                            transition={
                              prefersReducedMotion
                                ? {duration: 0.12}
                                : LENS_INDICATOR_SPRING
                            }
                            aria-hidden="true"
                            className={`absolute inset-0 rounded-lg ${
                              isVedicModern
                                ? 'bg-[#154734] shadow-[0_4px_14px_-3px_rgba(21,71,52,0.45)]'
                                : 'border border-[#38D4FF]/65 bg-gradient-to-b from-[#38D4FF]/26 to-[#38D4FF]/14 shadow-[0_0_22px_-4px_rgba(56,212,255,0.42)]'
                            }`}
                          />
                        )}
                        <motion.span
                          aria-hidden="true"
                          animate={
                            prefersReducedMotion
                              ? undefined
                              : !isVanmayaActive
                                ? {scale: [0.84, 1.12, 1], rotate: [0, 35, 0]}
                                : {scale: 0.96, rotate: 0}
                          }
                          transition={{duration: 0.42, ease: [0.22, 1.28, 0.36, 1]}}
                          className="relative z-10 inline-flex items-center"
                        >
                          <Atom className="h-4 w-4 shrink-0" />
                        </motion.span>
                        <span className="relative z-10">
                          {t('Science', 'विज्ञान')}
                        </span>
                      </motion.button>
                    </div>
                  </div>

                  {/* Morphing Sacred Geometry Crest + Quiet keyboard hint on desktop */}
                  <div className="hidden sm:flex items-center gap-2.5">
                    <SacredLensCrest
                      activeLens={activeLens}
                      isVedicModern={isVedicModern}
                    />
                    <p
                      className={`text-xs ${
                        isVedicModern ? 'text-[#776D5E]' : 'text-[#8494AC]'
                      }`}
                    >
                      {t('Use ← / → keys to switch lens', 'दृष्टि बदलने के लिए ← / → दबाएँ')}
                    </p>
                  </div>
                </div>

                {/* Curated Visual Plate for Active Lens + Sacred Geometry Particle Veil (Zero text overlay collision) */}
                <div
                  className={`relative mt-3.5 sm:mt-5 overflow-hidden rounded-xl border transition-colors duration-300 ${
                    isVedicModern
                      ? isVanmayaActive
                        ? 'border-[#D5C3A2]'
                        : 'border-[#BED0C6]'
                      : isVanmayaActive
                        ? 'border-[#F2B84B]/24'
                        : 'border-[#38D4FF]/24'
                  }`}
                >
                  <div className="relative aspect-[21/9] w-full overflow-hidden bg-black/20">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={`plate-${resolvedTopic.bridge.id}-${activeLens}`}
                        initial={
                          prefersReducedMotion
                            ? {opacity: 0}
                            : {
                                opacity: 0,
                                scale: 1.035,
                                x: lensDirection * 14,
                              }
                        }
                        animate={
                          prefersReducedMotion
                            ? {opacity: 1}
                            : {opacity: 1, scale: 1, x: 0}
                        }
                        exit={
                          prefersReducedMotion
                            ? {opacity: 0}
                            : {
                                opacity: 0,
                                scale: 0.985,
                                x: lensDirection * -10,
                                transition: {duration: 0.14, ease: [0.4, 0, 1, 1]},
                              }
                        }
                        transition={
                          prefersReducedMotion
                            ? {duration: 0.14}
                            : {
                                opacity: {duration: 0.2, ease: [0.16, 1, 0.3, 1]},
                                scale: LENS_PLATE_SPRING,
                                x: LENS_PLATE_SPRING,
                              }
                        }
                        className="h-full w-full will-change-transform"
                      >
                        <ResilientImage
                          src={
                            isVanmayaActive
                              ? resolvedTopic.vanmayaEntry.imageUrl
                              : resolvedTopic.scienceEntry.imageUrl
                          }
                          alt={
                            isVanmayaActive
                              ? resolvedTopic.vanmayaEntry.imageAlt
                              : resolvedTopic.scienceEntry.imageAlt
                          }
                          objectPosition={
                            (isVanmayaActive
                              ? resolvedTopic.vanmayaEntry.imageFocus
                              : resolvedTopic.scienceEntry.imageFocus) || 'center'
                          }
                          fallbackTitle={
                            isVanmayaActive
                              ? resolvedTopic.vanmayaEntry.title
                              : resolvedTopic.scienceEntry.title
                          }
                          priority
                          className="h-full w-full object-cover"
                        />
                      </motion.div>
                    </AnimatePresence>

                    {/* Sacred Geometry & Particle Transition Projection over the Plate */}
                    <SacredGeometryTransition
                      burstKey={transitionBurstKey}
                      targetRealm={activeLens}
                      direction={lensDirection}
                      isVedicModern={isVedicModern}
                      isDualHarmony={isDualHarmonyBurst}
                      variant="stage"
                      className="absolute inset-0 z-20 h-full w-full"
                    />
                  </div>

                  {/* Directional Spring-Animated Realm Hairline Divider */}
                  <div
                    aria-hidden="true"
                    className={`relative h-[1.5px] w-full overflow-hidden ${
                      isVedicModern ? 'bg-[#E5DCCB]' : 'bg-white/[0.06]'
                    }`}
                  >
                    <motion.div
                      key={`hairline-${resolvedTopic.bridge.id}-${activeLens}`}
                      initial={
                        prefersReducedMotion ? {scaleX: 1} : {scaleX: 0, opacity: 0.95}
                      }
                      animate={{scaleX: 1, opacity: 1}}
                      transition={
                        prefersReducedMotion
                          ? {duration: 0}
                          : {type: 'spring', stiffness: 260, damping: 28}
                      }
                      style={{
                        transformOrigin: lensDirection === 1 ? '0% 50%' : '100% 50%',
                      }}
                      className={`h-full w-full will-change-transform ${
                        isVedicModern
                          ? isVanmayaActive
                            ? 'bg-gradient-to-r from-[#8A6529]/85 via-[#C49B50] to-[#8A6529]/30'
                            : 'bg-gradient-to-r from-[#154734]/30 via-[#267358] to-[#154734]/85'
                          : isVanmayaActive
                            ? 'bg-gradient-to-r from-[#F2B84B] via-[#FFE29E] to-[#F2B84B]/20'
                            : 'bg-gradient-to-r from-[#38D4FF]/20 via-[#9CEBFF] to-[#38D4FF]'
                      }`}
                    />
                  </div>

                  <div
                    className={`flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-xs ${
                      isVedicModern
                        ? 'bg-[#F4EEE2] text-[#595247]'
                        : 'bg-[#0A0E18] text-[#9BAAC0]'
                    }`}
                  >
                    <span className="font-medium">
                      {isVanmayaActive
                        ? language === 'hi'
                          ? resolvedTopic.bridge.vanmayaAngleHi
                          : resolvedTopic.bridge.vanmayaAngleEn
                        : language === 'hi'
                          ? resolvedTopic.bridge.scienceAngleHi
                          : resolvedTopic.bridge.scienceAngleEn}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tabular-nums opacity-85">
                      <span className="sm:hidden inline-flex items-center">
                        <SacredLensCrest
                          activeLens={activeLens}
                          isVedicModern={isVedicModern}
                        />
                      </span>
                      <span>
                        {isVanmayaActive
                          ? t('Lens I · Vāṇmaya', 'दृष्टि १ · वाङ्मय')
                          : t('Lens II · Science', 'दृष्टि २ · विज्ञान')}
                      </span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Active Perspective Content — AnimatePresence mode="wait" guarantees ZERO text overlap */}
              <div className="relative">
                {layoutMode === 'split' && (
                  <SacredGeometryTransition
                    burstKey={transitionBurstKey}
                    targetRealm={activeLens}
                    direction={lensDirection}
                    isVedicModern={isVedicModern}
                    isDualHarmony
                    variant="stage"
                    className="absolute inset-x-0 top-0 z-20 h-[260px] w-full"
                  />
                )}
                <AnimatePresence mode="wait" initial={false}>
                  {layoutMode === 'split' ? (
                    <motion.div
                      key={`split-${resolvedTopic.bridge.id}`}
                      initial={
                        prefersReducedMotion ? {opacity: 0} : {opacity: 0, y: 12, scale: 0.99}
                      }
                      animate={
                        prefersReducedMotion ? {opacity: 1} : {opacity: 1, y: 0, scale: 1}
                      }
                      exit={
                        prefersReducedMotion
                          ? {opacity: 0}
                          : {
                              opacity: 0,
                              y: -8,
                              scale: 0.992,
                              transition: {duration: 0.13, ease: [0.4, 0, 1, 1]},
                            }
                      }
                      transition={
                        prefersReducedMotion
                          ? {duration: 0.14}
                          : {
                              opacity: {duration: 0.18, ease: [0.16, 1, 0.3, 1]},
                              y: LENS_PANEL_SPRING,
                              scale: LENS_PANEL_SPRING,
                            }
                      }
                      className="pt-8 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-12 will-change-transform"
                    >
                      <div className="min-w-0">
                        {renderVanmayaPerspective(resolvedTopic.vanmayaEntry, true)}
                      </div>
                      <div
                        className={`min-w-0 border-t pt-10 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12 ${
                          isVedicModern
                            ? 'border-[#DFD5C3]'
                            : 'border-white/[0.1]'
                        }`}
                      >
                        {renderSciencePerspective(resolvedTopic.scienceEntry, true)}
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      id="dual-lens-panel"
                      role="tabpanel"
                      aria-labelledby={
                        isVanmayaActive
                          ? 'dual-lens-tab-vanmaya'
                          : 'dual-lens-tab-science'
                      }
                      key={`single-${resolvedTopic.bridge.id}-${activeLens}`}
                      initial={
                        prefersReducedMotion
                          ? {opacity: 0}
                          : {
                              opacity: 0,
                              x: lensDirection * 28,
                              scale: 0.988,
                            }
                      }
                      animate={
                        prefersReducedMotion
                          ? {opacity: 1}
                          : {opacity: 1, x: 0, scale: 1}
                      }
                      exit={
                        prefersReducedMotion
                          ? {opacity: 0}
                          : {
                              opacity: 0,
                              x: lensDirection * -20,
                              scale: 0.992,
                              transition: {duration: 0.13, ease: [0.4, 0, 1, 1]},
                            }
                      }
                      transition={
                        prefersReducedMotion
                          ? {duration: 0.14}
                          : {
                              opacity: {duration: 0.18, ease: [0.16, 1, 0.3, 1]},
                              x: LENS_PANEL_SPRING,
                              scale: LENS_PANEL_SPRING,
                            }
                      }
                      className="pt-2 will-change-transform"
                    >
                      {isVanmayaActive
                        ? renderVanmayaPerspective(resolvedTopic.vanmayaEntry, false)
                        : renderSciencePerspective(resolvedTopic.scienceEntry, false)}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Topic Directory Sheet (Mobile & Desktop quick switcher across all 12 curated Dual-Lens inquiries) */}
      <MobileBottomSheet
        isOpen={isTopicSheetOpen}
        onClose={() => setIsTopicSheetOpen(false)}
        title={t('Dual-Lens Topics', 'द्वि-दृष्टि विषय सूची')}
        subtitle={t(
          'Select any topic to explore both Vāṇmaya and Science perspectives',
          'वाङ्मय व विज्ञान दोनों दृष्टियों से अध्ययन हेतु विषय चुनें',
        )}
        tone={isVanmayaActive ? 'gold' : 'cyan'}
      >
        <div
          className={`divide-y ${
            isVedicModern ? 'divide-[#E6DDD0]' : 'divide-white/[0.08]'
          }`}
        >
          {DUAL_LENS_TOPICS.map((item) => {
            const isSelected = resolvedTopic?.bridge.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectBridgeTopic(item.id)}
                className={`flex w-full items-start justify-between gap-3 py-3.5 px-2 text-left transition-colors rounded-lg ${
                  isSelected
                    ? isVedicModern
                      ? 'bg-[#EFE8DA]'
                      : 'bg-white/[0.07]'
                    : isVedicModern
                      ? 'hover:bg-[#F5EFE2]'
                      : 'hover:bg-white/[0.04]'
                }`}
              >
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center gap-2 text-[11px] font-mono tabular-nums opacity-70">
                    <span>{item.indexLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate font-sans">
                      {language === 'hi'
                        ? `${item.vanmayaAngleHi} / ${item.scienceAngleHi}`
                        : `${item.vanmayaAngleEn} / ${item.scienceAngleEn}`}
                    </span>
                  </div>
                  <p
                    className={`font-display text-base font-bold leading-snug ${
                      isVedicModern ? 'text-[#1C1915]' : 'text-[#FFF8EC]'
                    }`}
                  >
                    {language === 'hi' ? item.titleHi : item.titleEn}
                  </p>
                </div>
                {isSelected && (
                  <span
                    className={`shrink-0 pt-1 text-xs font-semibold ${
                      isVedicModern ? 'text-[#154734]' : 'text-[#F2B84B]'
                    }`}
                  >
                    {t('Active', 'सक्रिय')}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </MobileBottomSheet>

      {/* Interactive Science Glossary Popover */}
      <AutoGlossaryPopover
        term={activeGlossaryTerm}
        onClose={() => setActiveGlossaryTerm(null)}
        onSelectTerm={(next) => setActiveGlossaryTerm(next)}
      />
    </motion.div>
  );
}
