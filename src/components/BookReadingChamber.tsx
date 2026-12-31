import {memo, useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  List,
  Maximize2,
  Minimize2,
  Moon,
  Pause,
  PenTool,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Volume2,
  Wand2,
  X,
} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import type {EnrichedBookChapter, LearningBook} from '../data/learningBooksData';
import {useLanguage} from '../context/LanguageContext';
import {useTheme} from '../context/ThemeContext';
import {useSacredTts} from '../hooks/useSacredTts';
import {useEdgeBackGesture} from '../hooks/useEdgeBackGesture';
import {useReaderScrollPhysics} from '../hooks/useReaderScrollPhysics';
import {EdgeBackGestureOverlay} from './EdgeBackGestureOverlay';
import {MobileBottomSheet} from './MobileBottomSheet';
import {ResilientImage} from './ResilientImage';
import {saveLastReadingSession} from '../utils/readingSession';

export interface SavedBookPosition {
  bookId: string;
  chapterIndex: number; // -1 for Introduction/Frontispiece, 0..N-1 for chapters
  scrollPercent: number;
  sectionHeading?: string;
  updatedAt: number;
}

export interface PassageBookmark {
  id: string;
  bookId: string;
  chapterIndex: number;
  chapterTitle: string;
  chapterTitleHi: string;
  sectionId: string;
  sectionHeading: string;
  sectionHeadingHi: string;
  excerpt: string;
  excerptHi: string;
  scrollPercent: number;
  createdAt: number;
}

type ReadingPaperTheme = 'obsidian' | 'vellum' | 'ivory';
type FontScale = 'compact' | 'comfortable' | 'expansive';

interface BookReadingChamberProps {
  book: LearningBook;
  initialChapterIndex?: number;
  initialScrollPercent?: number;
  completedChapters: Record<string, boolean>;
  reflectionNotes: Record<string, string>;
  passageBookmarks: PassageBookmark[];
  onClose: () => void;
  onSavePosition: (pos: SavedBookPosition) => void;
  onToggleChapterComplete: (chapterId: string) => void;
  onReflectionChange: (chapterId: string, text: string) => void;
  onTogglePassageBookmark: (bookmark: Omit<PassageBookmark, 'id' | 'createdAt'>) => void;
  onRemovePassageBookmark: (bookmarkId: string) => void;
}

const PAPER_THEME_STORAGE_KEY = 'vanmaya_book_chamber_theme_v1';
const FONT_SCALE_STORAGE_KEY = 'vanmaya_book_chamber_font_v1';

// Session-wide cache for generated chapter visual headers so revisited chapters render instantaneously
const CHAPTER_VISUAL_HEADER_CACHE = new Map<string, string>();
const CHAPTER_VISUAL_INFLIGHT = new Map<string, Promise<string | null>>();

const DOMAIN_ATMOSPHERIC_MOTIFS: Record<string, string> = {
  'intention-mindset':
    'luminous golden astronomical astrolabe and crystalline prism refracting focused saffron light beams into sacred constellation geometry inside a quiet obsidian observatory',
  'emotional-mastery':
    'serene bioluminescent lotus and ancient bronze anchor resting over a mirror-still midnight ocean where turbulent storm clouds dissolve into concentric golden ripples of calm',
  'human-psychology':
    'sculptural obsidian and burnished-gold mirror revealing intricate bioluminescent neural networks, cognitive labyrinths, and warm synaptic light pathways',
  'purpose-longevity':
    'ancient glowing golden bonsai tree with roots woven into four celestial rings of light in a misty dawn mountain sanctuary with warm lantern light and flowing water',
  'strategic-dynamics':
    'handcrafted obsidian and brushed-gold king chess piece composed on a translucent celestial chessboard overlooking a nocturnal citadel under warm candlelight',
  'habit-architecture':
    'intricate glowing golden crystalline lattice and antique brass hourglass where grains of amber light assemble into ascending architectural steps inside a classical library',
};

// Curated atmospheric AI fine-art plates per domain so every chapter within a book gets a distinct, theme-appropriate visual header even on free-tier quota
const DOMAIN_CHAPTER_VISUAL_PLATES: Record<string, string[]> = {
  'intention-mindset': [
    '/src/assets/images/lib_intention_prism_1796116896895.webp',
    '/src/assets/images/knowledge_hub_hero_astrolabe_1795830312893.webp',
    '/src/assets/images/vedic_futuristic_gateway_hero_1795830617751.webp',
    '/src/assets/images/topic_time_resonance_1795795158010.webp',
    '/src/assets/images/world_unified_horizon_1795795153093.webp',
  ],
  'emotional-mastery': [
    '/src/assets/images/lib_emotional_calm_1796116896021.webp',
    '/src/assets/images/vasistha_ch6_upashama_1795927755802.webp',
    '/src/assets/images/vasistha_ch3_santosha_1795927754756.webp',
    '/src/assets/images/vasistha_ch5_sthiti_1795927755326.webp',
    '/src/assets/images/deep_hadal_mariana_ocean_1795944766550.webp',
  ],
  'human-psychology': [
    '/src/assets/images/lib_psychology_mind_1796116896754.webp',
    '/src/assets/images/topic_consciousness_mind_1795795156434.webp',
    '/src/assets/images/synaptic_memory_engram_1795944763247.webp',
    '/src/assets/images/dark_triad_predation_neuro_1795944764807.webp',
    '/src/assets/images/vasistha_ch4_cidakasha_1795927754835.webp',
  ],
  'purpose-longevity': [
    '/src/assets/images/lib_purpose_ikigai_1796116902667.webp',
    '/src/assets/images/topic_nature_geometry_1795795158404.webp',
    '/src/assets/images/topic_bg_bioenergetics_1795930627168.webp',
    '/src/assets/images/grihya_sutra_hearth_1796035579562.webp',
    '/src/assets/images/vasistha_ch2_purushartha_1795927754831.webp',
  ],
  'strategic-dynamics': [
    '/src/assets/images/lib_strategy_chess_1796116898905.webp',
    '/src/assets/images/nyaya_darshana_art_1796035862281.webp',
    '/src/assets/images/shad_darshana_pillars_1796032678095.webp',
    '/src/assets/images/dharma_sutras_art_1796035867419.webp',
    '/src/assets/images/vedic_futuristic_sanctum_1795796749073.webp',
  ],
  'habit-architecture': [
    '/src/assets/images/lib_habit_lattice_1796116899785.webp',
    '/src/assets/images/sutra_sulba_geometry_1796032679342.webp',
    '/src/assets/images/vedangas_cosmic_astrolabe_1796032677361.webp',
    '/src/assets/images/topic_bg_library_archive_1795930627588.webp',
    '/src/assets/images/science_quantum_observatory_1795796746052.webp',
  ],
};

function getCuratedChapterVisualPlate(
  book: LearningBook,
  chapter: EnrichedBookChapter
): string {
  const domainPlates = DOMAIN_CHAPTER_VISUAL_PLATES[book.domain] || [
    book.coverImageUrl,
  ];
  const idx = Math.max(0, (chapter.chapterNumber - 1) % domainPlates.length);
  return domainPlates[idx] || book.coverImageUrl;
}

/**
 * Helper function that uses AI image generation to create atmospheric,
 * theme-appropriate visual headers for a specific book chapter, with automatic
 * curated AI plate selection during chapter navigation so free-tier keys never trigger 429 errors.
 */
export async function fetchChapterVisualHeader(
  book: LearningBook,
  chapter: EnrichedBookChapter,
  options?: {forceRefresh?: boolean; signal?: AbortSignal}
): Promise<{imageUrl: string; isLiveGenerated: boolean; warningMessage?: string}> {
  const cacheKey = `${book.id}::${chapter.id}`;
  const curatedFallback = getCuratedChapterVisualPlate(book, chapter);

  if (!options?.forceRefresh) {
    const cached = CHAPTER_VISUAL_HEADER_CACHE.get(cacheKey);
    if (cached) {
      return {imageUrl: cached, isLiveGenerated: true};
    }
    return {imageUrl: curatedFallback, isLiveGenerated: false};
  }

  if (CHAPTER_VISUAL_INFLIGHT.has(cacheKey)) {
    const inflightUrl = await CHAPTER_VISUAL_INFLIGHT.get(cacheKey);
    return {
      imageUrl: inflightUrl || curatedFallback,
      isLiveGenerated: Boolean(inflightUrl),
    };
  }

  const domainMotif =
    DOMAIN_ATMOSPHERIC_MOTIFS[book.domain] ||
    'sacred geometric astrolabe and illuminated manuscript sanctuary in warm golden chiaroscuro lighting';

  const atmosphericPrompt = [
    `Atmospheric editorial chapter header illustration for Chapter ${chapter.numeralRoman} ("${chapter.title}: ${chapter.subtitle}") of the volume "${book.title}" (${book.domainLabel}).`,
    `Core Philosophical Principle: "${chapter.corePrinciple}".`,
    `Visual Metaphor & Symbolic Motif: ${domainMotif}, accented with ${book.accentColor} and ${book.secondaryColor} highlights, deep obsidian shadows, museum-grade fine-art book plate composition, widescreen 16:9 cinematic framing, no text or typography.`,
  ].join(' ');

  let warningMessage: string | undefined;

  const requestPromise = (async (): Promise<string | null> => {
    try {
      const res = await fetch('/api/library/generate-image', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          bookTitle: book.title,
          chapterTitle: `Chapter ${chapter.numeralRoman}: ${chapter.title} — ${chapter.subtitle}`,
          prompt: atmosphericPrompt,
          aspectRatio: '16:9',
        }),
        signal: options?.signal,
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        warningMessage =
          typeof data?.message === 'string'
            ? data.message
            : 'Live AI image generation requires a billing-enabled API key in Settings > Secrets.';
        return null;
      }

      if (typeof data?.imageUrl === 'string' && data.imageUrl.trim()) {
        CHAPTER_VISUAL_HEADER_CACHE.set(cacheKey, data.imageUrl);
        return data.imageUrl;
      }
      return null;
    } catch {
      warningMessage =
        'Unable to reach AI image synthesis service; displaying curated atmospheric chapter plate.';
      return null;
    } finally {
      CHAPTER_VISUAL_INFLIGHT.delete(cacheKey);
    }
  })();

  CHAPTER_VISUAL_INFLIGHT.set(cacheKey, requestPromise);
  const generatedUrl = await requestPromise;

  return {
    imageUrl: generatedUrl || curatedFallback,
    isLiveGenerated: Boolean(generatedUrl),
    warningMessage,
  };
}

export const BookReadingChamber = memo(function BookReadingChamber({
  book,
  initialChapterIndex = -1,
  initialScrollPercent = 0,
  completedChapters,
  reflectionNotes,
  passageBookmarks,
  onClose,
  onSavePosition,
  onToggleChapterComplete,
  onReflectionChange,
  onTogglePassageBookmark,
  onRemovePassageBookmark,
}: BookReadingChamberProps) {
  const {language, setLanguage, t} = useLanguage();
  const {isVedicModern} = useTheme();
  const isHi = language === 'hi';

  const [chapterIndex, setChapterIndex] = useState<number>(initialChapterIndex);
  const [scrollPercent, setScrollPercent] = useState<number>(initialScrollPercent);
  const [isTocDrawerOpen, setIsTocDrawerOpen] = useState(false);
  const [isQuickTocCollapsed, setIsQuickTocCollapsed] = useState(true);
  const [expandedTocChapters, setExpandedTocChapters] = useState<Record<string, boolean>>({});
  const [tocTab, setTocTab] = useState<'contents' | 'bookmarks'>('contents');
  const [isMarginaliaOpen, setIsMarginaliaOpen] = useState(false);
  const [isAppearanceSheetOpen, setIsAppearanceSheetOpen] = useState(false);
  const [isImmersiveMode, setIsImmersiveMode] = useState(false);
  const [chapterAiImages, setChapterAiImages] = useState<Record<string, string>>({});
  const [isSynthesizingPlate, setIsSynthesizingPlate] = useState(false);
  const [plateError, setPlateError] = useState<string | null>(null);

  const [paperTheme, setPaperTheme] = useState<ReadingPaperTheme>(() => {
    try {
      const saved = localStorage.getItem(PAPER_THEME_STORAGE_KEY) as ReadingPaperTheme | null;
      if (saved === 'vellum' || saved === 'ivory' || saved === 'obsidian') {
        return saved;
      }
      return isVedicModern ? 'ivory' : 'obsidian';
    } catch {
      return isVedicModern ? 'ivory' : 'obsidian';
    }
  });

  const [fontScale, setFontScale] = useState<FontScale>(() => {
    try {
      const saved = localStorage.getItem(FONT_SCALE_STORAGE_KEY) as FontScale | null;
      return saved === 'compact' || saved === 'comfortable' || saved === 'expansive'
        ? saved
        : 'comfortable';
    } catch {
      return 'comfortable';
    }
  });

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const bookContentRef = useRef<HTMLDivElement | null>(null);
  const scrollRafRef = useRef<number>(0);
  const lastScrollTopRef = useRef<number>(0);
  const scrollDirAccumRef = useRef<number>(0);
  const scrollSettleTimerRef = useRef<number>(0);
  const pendingRestorePercentRef = useRef<number | null>(
    initialScrollPercent > 0 ? initialScrollPercent : null
  );

  const {isPlaying, isPaused, isLoading, isSupported, speak, pause, resume, stop} =
    useSacredTts();

  const activeChapter: EnrichedBookChapter | null =
    chapterIndex >= 0 ? book.chapters[chapterIndex] || book.chapters[0] : null;

  // Dynamically resolve and display atmospheric, theme-appropriate AI visual headers as the user navigates across chapters
  useEffect(() => {
    if (!activeChapter) return;
    let isCancelled = false;
    setPlateError(null);

    fetchChapterVisualHeader(book, activeChapter, {forceRefresh: false}).then(
      (result) => {
        if (isCancelled) return;
        setChapterAiImages((prev) =>
          prev[activeChapter.id] === result.imageUrl
            ? prev
            : {...prev, [activeChapter.id]: result.imageUrl}
        );
      }
    );

    return () => {
      isCancelled = true;
    };
  }, [book, activeChapter]);

  const handleSynthesizeChapterPlate = useCallback(async () => {
    if (!activeChapter || isSynthesizingPlate) return;
    setIsSynthesizingPlate(true);
    setPlateError(null);
    try {
      const result = await fetchChapterVisualHeader(book, activeChapter, {
        forceRefresh: true,
      });
      setChapterAiImages((prev) => ({
        ...prev,
        [activeChapter.id]: result.imageUrl,
      }));
      if (result.warningMessage) {
        setPlateError(result.warningMessage);
      }
    } finally {
      setIsSynthesizingPlate(false);
    }
  }, [activeChapter, book, isSynthesizingPlate]);

  const bookBookmarks = useMemo(
    () => passageBookmarks.filter((b) => b.bookId === book.id),
    [passageBookmarks, book.id]
  );

  const completedCount = useMemo(
    () => book.chapters.filter((ch) => Boolean(completedChapters[ch.id])).length,
    [book.chapters, completedChapters]
  );

  const overallBookProgress = useMemo(() => {
    if (chapterIndex === -1) {
      return Math.round((completedCount / Math.max(1, book.chapters.length)) * 100);
    }
    const basePerChapter = 100 / Math.max(1, book.chapters.length);
    const currentContribution = (scrollPercent / 100) * basePerChapter;
    return Math.min(
      100,
      Math.round(chapterIndex * basePerChapter + currentContribution)
    );
  }, [chapterIndex, scrollPercent, completedCount, book.chapters.length]);

  const handleSetTheme = useCallback((theme: ReadingPaperTheme) => {
    setPaperTheme(theme);
    try {
      localStorage.setItem(PAPER_THEME_STORAGE_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, []);

  const cycleFontScale = useCallback(() => {
    setFontScale((prev) => {
      const next: FontScale =
        prev === 'compact'
          ? 'comfortable'
          : prev === 'comfortable'
            ? 'expansive'
            : 'compact';
      try {
        localStorage.setItem(FONT_SCALE_STORAGE_KEY, next);
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  // Restore scroll position on initial open or bookmark jump
  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;

    if (pendingRestorePercentRef.current !== null && pendingRestorePercentRef.current > 0) {
      const targetPct = pendingRestorePercentRef.current;
      pendingRestorePercentRef.current = null;
      const timer = window.setTimeout(() => {
        const maxScroll = el.scrollHeight - el.clientHeight;
        if (maxScroll > 0) {
          el.scrollTo({
            top: (targetPct / 100) * maxScroll,
            behavior: 'smooth',
          });
        }
      }, 90);
      return () => window.clearTimeout(timer);
    } else {
      el.scrollTo({top: 0, behavior: 'auto'});
      setScrollPercent(0);
    }
  }, [chapterIndex]);

  useReaderScrollPhysics({
    scrollRef: scrollContainerRef,
    contentRef: bookContentRef,
    enabled: true,
    resetKey: `${book.id}:${chapterIndex}:${language}`,
  });

  useEffect(() => {
    return () => {
      if (scrollRafRef.current) {
        window.cancelAnimationFrame(scrollRafRef.current);
      }
      if (scrollSettleTimerRef.current) {
        window.clearTimeout(scrollSettleTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    saveLastReadingSession({
      kind: 'book',
      bookId: book.id,
      title: book.title,
      titleHi: book.titleHi,
      subtitle: book.subtitle,
      subtitleHi: book.subtitleHi,
      chapterIndex,
      chapterTitle: activeChapter
        ? `Ch. ${activeChapter.numeralRoman}: ${activeChapter.title}`
        : undefined,
      chapterTitleHi: activeChapter
        ? `अध्याय ${activeChapter.numeralHi}: ${activeChapter.titleHi}`
        : undefined,
      scrollPercent: Math.max(4, scrollPercent || 5),
      updatedAt: Date.now(),
    });
  }, [activeChapter, book.id, book.subtitle, book.subtitleHi, book.title, book.titleHi, chapterIndex]);

  const handleScroll = useCallback(() => {
    if (scrollRafRef.current) return;
    scrollRafRef.current = window.requestAnimationFrame(() => {
      scrollRafRef.current = 0;
      const el = scrollContainerRef.current;
      if (!el) return;
      const scrollTop = el.scrollTop;
      const maxScroll = el.scrollHeight - el.clientHeight;
      const pct =
        maxScroll <= 0
          ? 0
          : Math.min(100, Math.max(0, Math.round((scrollTop / maxScroll) * 100)));

      // 120Hz-invariant directional scroll auto-immersive mode
      const deltaY = scrollTop - lastScrollTopRef.current;
      lastScrollTopRef.current = scrollTop;
      if (scrollTop < 64) {
        scrollDirAccumRef.current = 0;
        setIsImmersiveMode((prev) => (prev ? false : prev));
      } else if (deltaY !== 0) {
        if ((deltaY > 0 && scrollDirAccumRef.current < 0) || (deltaY < 0 && scrollDirAccumRef.current > 0)) {
          scrollDirAccumRef.current = deltaY;
        } else {
          scrollDirAccumRef.current += deltaY;
        }
        if (scrollTop > 130 && scrollDirAccumRef.current > 48) {
          scrollDirAccumRef.current = 0;
          setIsImmersiveMode((prev) => (prev ? prev : true));
        } else if (scrollDirAccumRef.current < -36) {
          scrollDirAccumRef.current = 0;
          setIsImmersiveMode((prev) => (prev ? false : prev));
        }
      }

      if (scrollSettleTimerRef.current) {
        window.clearTimeout(scrollSettleTimerRef.current);
      }
      scrollSettleTimerRef.current = window.setTimeout(() => {
        scrollSettleTimerRef.current = 0;
        setScrollPercent((prev) => (prev === pct ? prev : pct));
        onSavePosition({
          bookId: book.id,
          chapterIndex,
          scrollPercent: pct,
          updatedAt: Date.now(),
        });
        saveLastReadingSession({
          kind: 'book',
          bookId: book.id,
          title: book.title,
          titleHi: book.titleHi,
          subtitle: book.subtitle,
          subtitleHi: book.subtitleHi,
          chapterIndex,
          chapterTitle: activeChapter
            ? `Ch. ${activeChapter.numeralRoman}: ${activeChapter.title}`
            : undefined,
          chapterTitleHi: activeChapter
            ? `अध्याय ${activeChapter.numeralHi}: ${activeChapter.titleHi}`
            : undefined,
          scrollPercent: Math.max(4, pct),
          updatedAt: Date.now(),
        });
      }, 120);
    });
  }, [
    activeChapter,
    book.id,
    book.subtitle,
    book.subtitleHi,
    book.title,
    book.titleHi,
    chapterIndex,
    onSavePosition,
  ]);

  const handleBookCanvasTapForImmersive = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (window.getSelection()?.toString()) return;
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('button, a, input, select, textarea, [role="button"]')) {
        return;
      }
      setIsImmersiveMode((prev) => !prev);
    },
    [],
  );

  const navigateToChapter = useCallback(
    (targetIdx: number, targetScrollPct = 0) => {
      stop();
      pendingRestorePercentRef.current = targetScrollPct > 0 ? targetScrollPct : null;
      setChapterIndex(targetIdx);
      setIsTocDrawerOpen(false);
      setIsQuickTocCollapsed(true);
      onSavePosition({
        bookId: book.id,
        chapterIndex: targetIdx,
        scrollPercent: targetScrollPct,
        updatedAt: Date.now(),
      });
    },
    [book.id, onSavePosition, stop]
  );

  const handleCloseChamber = useCallback(() => {
    stop();
    onClose();
  }, [onClose, stop]);

  const {
    pillRef: edgePillRef,
    edgeTouchProps,
  } = useEdgeBackGesture({
    enabled: !isTocDrawerOpen && !isMarginaliaOpen && !isAppearanceSheetOpen,
    onBack: handleCloseChamber,
  });

  const chapterSwipeStartRef = useRef<{x: number; y: number} | null>(null);

  const handleChapterTouchStart = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      if (
        isTocDrawerOpen ||
        isMarginaliaOpen ||
        isAppearanceSheetOpen ||
        e.touches.length !== 1
      ) {
        chapterSwipeStartRef.current = null;
        return;
      }
      const touch = e.touches[0];
      if (!touch || touch.clientX <= 36) {
        // Reserve left edge strictly for predictive back gesture
        chapterSwipeStartRef.current = null;
        return;
      }
      if (
        e.target instanceof Element &&
        e.target.closest('input, textarea, select, [data-no-tab-swipe="true"]')
      ) {
        chapterSwipeStartRef.current = null;
        return;
      }
      chapterSwipeStartRef.current = {x: touch.clientX, y: touch.clientY};
    },
    [isAppearanceSheetOpen, isMarginaliaOpen, isTocDrawerOpen],
  );

  const handleChapterTouchEnd = useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      const start = chapterSwipeStartRef.current;
      chapterSwipeStartRef.current = null;
      if (!start || window.getSelection()?.toString()) return;

      const touch = e.changedTouches[0];
      if (!touch) return;
      const dx = touch.clientX - start.x;
      const dy = touch.clientY - start.y;

      if (Math.abs(dx) > 68 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        if (dx < 0 && chapterIndex < book.chapters.length - 1) {
          navigator.vibrate?.(10);
          navigateToChapter(chapterIndex + 1, 0);
        } else if (dx > 0 && chapterIndex > -1) {
          navigator.vibrate?.(10);
          navigateToChapter(chapterIndex - 1, 0);
        }
      }
    },
    [book.chapters.length, chapterIndex, navigateToChapter],
  );

  const toggleTocChapterExpand = useCallback((chapterId: string) => {
    setExpandedTocChapters((prev) => ({
      ...prev,
      [chapterId]: !prev[chapterId],
    }));
  }, []);

  const navigateToChapterSection = useCallback(
    (targetChapterIdx: number, sectionId: string) => {
      stop();
      setIsTocDrawerOpen(false);
      setIsQuickTocCollapsed(true);
      if (chapterIndex !== targetChapterIdx) {
        setChapterIndex(targetChapterIdx);
        window.setTimeout(() => {
          const secEl = document.getElementById(sectionId);
          secEl?.scrollIntoView({behavior: 'smooth', block: 'start'});
        }, 160);
      } else {
        const secEl = document.getElementById(sectionId);
        secEl?.scrollIntoView({behavior: 'smooth', block: 'start'});
      }
    },
    [chapterIndex, stop]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isAppearanceSheetOpen) {
          setIsAppearanceSheetOpen(false);
        } else if (!isQuickTocCollapsed) {
          setIsQuickTocCollapsed(true);
        } else if (isTocDrawerOpen) {
          setIsTocDrawerOpen(false);
        } else {
          stop();
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isAppearanceSheetOpen, isQuickTocCollapsed, isTocDrawerOpen, onClose, stop]);

  const handleListenCurrentView = useCallback(() => {
    if (isLoading) {
      stop();
      return;
    }
    if (isPlaying) {
      pause();
      return;
    }
    if (isPaused) {
      resume();
      return;
    }

    if (chapterIndex === -1) {
      const introText = isHi
        ? `${book.titleHi}। ${book.subtitleHi}। प्रस्तावना: ${book.introductionHi.join(' ')}`
        : `${book.title}. ${book.subtitle}. Introduction: ${book.introduction.join(' ')}`;
      speak(introText, isHi ? 'hi' : 'en', isHi ? 'hindi' : 'english');
      return;
    }

    if (activeChapter) {
      const sectionsText = activeChapter.sections
        .slice(0, 3)
        .map((s) =>
          isHi
            ? `${s.headingHi}। ${s.paragraphsHi.join(' ')}`
            : `${s.heading}. ${s.paragraphs.join(' ')}`
        )
        .join(' ');

      const fullSpeech = isHi
        ? `अध्याय ${activeChapter.numeralHi}: ${activeChapter.titleHi}। ${activeChapter.openingParagraphsHi.join(' ')} ${sectionsText}`
        : `Chapter ${activeChapter.numeralRoman}: ${activeChapter.title}. ${activeChapter.openingParagraphs.join(' ')} ${sectionsText}`;

      speak(fullSpeech, isHi ? 'hi' : 'en', isHi ? 'hindi' : 'english');
    }
  }, [
    isLoading,
    isPlaying,
    isPaused,
    stop,
    pause,
    resume,
    chapterIndex,
    isHi,
    book,
    activeChapter,
    speak,
  ]);

  const handleBookmarkCurrentPosition = useCallback(() => {
    if (!activeChapter) return;
    onTogglePassageBookmark({
      bookId: book.id,
      chapterIndex,
      chapterTitle: activeChapter.title,
      chapterTitleHi: activeChapter.titleHi,
      sectionId: `${activeChapter.id}-pos-${scrollPercent}`,
      sectionHeading: `Chapter ${activeChapter.numeralRoman} · ${scrollPercent}% Position`,
      sectionHeadingHi: `अध्याय ${activeChapter.numeralHi} · ${scrollPercent}% पृष्ठ स्थिति`,
      excerpt: activeChapter.openingParagraphs[0]?.slice(0, 160) + '...' || activeChapter.corePrinciple,
      excerptHi:
        activeChapter.openingParagraphsHi[0]?.slice(0, 160) + '...' ||
        activeChapter.corePrincipleHi,
      scrollPercent,
    });
  }, [activeChapter, book.id, chapterIndex, onTogglePassageBookmark, scrollPercent]);

  // Theme palette tokens for the book reading room
  const themeTokens = {
    obsidian: {
      outerBg: 'bg-[#07090F]',
      pageBg: 'bg-[#0D1018]',
      pageBorder: 'border-[#E6B85C]/18',
      topBarBg: 'bg-[#080B12]/95 border-b border-white/[0.08]',
      headingText: 'text-[#FBF5E8]',
      bodyText: 'text-[#E3DAC8]',
      mutedText: 'text-[#9BA5B8]',
      accentText: 'text-[#E8BC62]',
      ruleColor: 'border-[#E8BC62]/22',
      quoteBg: 'bg-[#121622]/70 border-l-2 border-[#E8BC62]',
      spineShadow: 'sm:shadow-[inset_22px_0_45px_rgba(0,0,0,0.65),0_25px_80px_rgba(0,0,0,0.85)]',
      buttonSurface: 'border-white/[0.12] bg-white/[0.04] text-[#E6DEC8] hover:border-[#E8BC62]/45',
    },
    vellum: {
      outerBg: 'bg-[#E5D9C0]',
      pageBg: 'bg-[#F5EBD6]',
      pageBorder: 'border-[#8C6223]/25',
      topBarBg: 'bg-[#EFE3CA]/95 border-b border-[#8C6223]/20',
      headingText: 'text-[#1E160D]',
      bodyText: 'text-[#2B2116]',
      mutedText: 'text-[#6E583F]',
      accentText: 'text-[#8C5615]',
      ruleColor: 'border-[#8C6223]/25',
      quoteBg: 'bg-[#EBE0C7]/85 border-l-2 border-[#8C5615]',
      spineShadow: 'sm:shadow-[inset_22px_0_40px_rgba(95,68,32,0.13),0_20px_60px_rgba(65,45,18,0.22)]',
      buttonSurface: 'border-[#8C6223]/28 bg-[#E8DCC2] text-[#2B2116] hover:border-[#8C5615]',
    },
    ivory: {
      outerBg: 'bg-[#EFE9DC]',
      pageBg: 'bg-[#FBF9F4]',
      pageBorder: 'border-[#D8CEBC]',
      topBarBg: 'bg-[#F6F2E9]/95 border-b border-[#D8CEBC]',
      headingText: 'text-[#1C1B18]',
      bodyText: 'text-[#2A2620]',
      mutedText: 'text-[#5C564D]',
      accentText: 'text-[#154734]',
      ruleColor: 'border-[#D8CEBC]',
      quoteBg: 'bg-[#F3EDE0] border-l-2 border-[#154734]',
      spineShadow: 'sm:shadow-[inset_22px_0_36px_rgba(28,27,24,0.05),0_20px_55px_rgba(28,27,24,0.12)]',
      buttonSurface: 'border-[#D8CEBC] bg-[#F3EDE0] text-[#1C1B18] hover:border-[#154734]',
    },
  }[paperTheme];

  const isLightPaper = paperTheme === 'ivory' || paperTheme === 'vellum';

  const typographyScale = {
    compact: {
      prose: isHi
        ? 'text-[15.5px] sm:text-[17.5px] leading-[1.88] sm:leading-[1.95]'
        : 'text-[15px] sm:text-[17px] leading-[1.82] sm:leading-[1.88]',
      sectionHeading: isHi
        ? 'text-lg sm:text-2xl leading-snug'
        : 'text-lg sm:text-2xl leading-snug',
      chapterTitle: isHi
        ? 'text-xl sm:text-4xl leading-snug'
        : 'text-[22px] sm:text-4xl leading-tight',
    },
    comfortable: {
      prose: isHi
        ? 'text-[16.5px] sm:text-[19.5px] leading-[1.94] sm:leading-[2.02]'
        : 'text-[16px] sm:text-[19px] leading-[1.86] sm:leading-[1.94]',
      sectionHeading: isHi
        ? 'text-xl sm:text-[26px] leading-snug'
        : 'text-xl sm:text-[26px] leading-snug',
      chapterTitle: isHi
        ? 'text-2xl sm:text-[42px] leading-snug'
        : 'text-2xl sm:text-5xl leading-tight',
    },
    expansive: {
      prose: isHi
        ? 'text-[18.5px] sm:text-[22px] leading-[2.0] sm:leading-[2.08]'
        : 'text-[18px] sm:text-[21.5px] leading-[1.92] sm:leading-[2.0]',
      sectionHeading: isHi
        ? 'text-xl sm:text-3xl leading-snug'
        : 'text-xl sm:text-3xl leading-snug',
      chapterTitle: isHi
        ? 'text-[26px] sm:text-5xl leading-snug'
        : 'text-[28px] sm:text-5xl leading-tight',
    },
  }[fontScale];

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={isHi ? book.titleHi : book.title}
      initial={{opacity: 0}}
      animate={{opacity: 1}}
      exit={{opacity: 0}}
      transition={{duration: 0.2}}
      {...edgeTouchProps}
      className={`fixed inset-0 z-50 flex flex-col ${themeTokens.outerBg} transition-colors duration-200`}
    >
      <EdgeBackGestureOverlay pillRef={edgePillRef} tone="gold" />
      {/* Floating Pill to Exit Distraction-Free Immersive Mode */}
      {isImmersiveMode && (
        <button
          type="button"
          onClick={() => setIsImmersiveMode(false)}
          aria-label={t('Exit Fullscreen Reading', 'टूलबार दिखाएँ')}
          className={`fixed top-[calc(0.75rem+var(--safe-top))] right-3 z-50 inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold shadow-lg transition active:scale-95 ${
            isLightPaper
              ? 'border-[#C9B38C] bg-[#FBF9F4]/[0.97] text-[#1C1B18]'
              : 'border-white/20 bg-[#070A12]/[0.96] text-[#FFF8EC]'
          }`}
        >
          <Minimize2 className="h-3.5 w-3.5" />
          <span>{t('Controls', 'टूलबार')}</span>
        </button>
      )}

      {/* Top 2px Chapter & Book Progress Ribbon */}
      <div className="relative z-40 mt-[var(--safe-top)] h-1 w-full bg-black/25">
        <div
          className="h-full transition-all duration-150"
          style={{
            width: `${chapterIndex === -1 ? overallBookProgress : scrollPercent}%`,
            backgroundColor: book.accentColor,
          }}
        />
      </div>

      {/* Native Android Reader Top App Bar (< sm, GPU-only transform hide with zero scroll reflow) */}
      <header
        className={`fixed inset-x-0 top-0 z-30 flex min-h-[calc(44px+0.25rem+var(--safe-top))] shrink-0 items-center justify-between gap-1.5 px-1.5 pt-[calc(0.25rem+var(--safe-top))] transition-transform duration-200 will-change-transform sm:hidden ${
          isImmersiveMode
            ? 'pointer-events-none -translate-y-full opacity-0'
            : 'translate-y-0 opacity-100'
        } ${themeTokens.topBarBg}`}
      >
        <button
          type="button"
          onClick={() => {
            stop();
            onClose();
          }}
          aria-label={t('Back to Library', 'पुस्तकालय पर वापस जाएँ')}
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors active:scale-95 ${
            isLightPaper ? 'text-[#2B2116] active:bg-black/10' : 'text-[#FFF8EC] active:bg-white/10'
          }`}
        >
          <ArrowLeft className="h-[19px] w-[19px]" />
        </button>

        <button
          type="button"
          onClick={() => {
            setTocTab('contents');
            setIsTocDrawerOpen(true);
          }}
          className="min-w-0 flex-1 px-1 text-left"
        >
          <p
            className={`truncate text-[13.5px] font-bold leading-tight ${themeTokens.headingText} ${
              isHi ? 'font-devanagari' : 'font-display'
            }`}
          >
            {isHi ? book.titleHi : book.title}
          </p>
          <p
            className={`truncate text-[10.5px] leading-tight mt-0.5 ${themeTokens.mutedText} ${
              isHi ? 'font-devanagari' : 'font-mono'
            }`}
          >
            {chapterIndex === -1
              ? t('Prologue & Contents', 'प्रस्तावना एवं विषय-सूची')
              : isHi
                ? `अध्याय ${activeChapter?.numeralHi} · ${scrollPercent}%`
                : `Ch. ${activeChapter?.numeralRoman} · ${scrollPercent}%`}
          </p>
        </button>

        <div className="flex shrink-0 items-center gap-0.5">
          <button
            type="button"
            onClick={() => setIsImmersiveMode(true)}
            aria-label={t('Fullscreen Reading', 'पूर्ण स्क्रीन पठन')}
            className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors active:scale-95 ${
              isLightPaper ? 'text-[#2B2116] active:bg-black/10' : 'text-[#E6DEC8] active:bg-white/10'
            }`}
          >
            <Maximize2 className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              setTocTab('contents');
              setIsTocDrawerOpen(true);
            }}
            aria-label={t('Table of Contents & Bookmarks', 'विषय-सूची एवं बुकमार्क')}
            className={`relative flex h-9 w-9 items-center justify-center rounded-full transition-colors active:scale-95 ${
              isLightPaper ? 'text-[#2B2116] active:bg-black/10' : 'text-[#E6DEC8] active:bg-white/10'
            }`}
          >
            <List className="h-[18px] w-[18px]" style={{color: book.accentColor}} />
            {bookBookmarks.length > 0 && (
              <span
                className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full"
                style={{backgroundColor: book.accentColor}}
              />
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsAppearanceSheetOpen(true)}
            aria-label={t('Reading Appearance & Controls', 'पठन सेटिंग्स एवं प्रारूप')}
            className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors active:scale-95 ${
              isLightPaper ? 'text-[#2B2116] active:bg-black/10' : 'text-[#E6DEC8] active:bg-white/10'
            }`}
          >
            <SlidersHorizontal className="h-[18px] w-[18px]" />
          </button>

          <button
            type="button"
            onClick={() => {
              if (chapterIndex >= 0) {
                handleBookmarkCurrentPosition();
              } else {
                setTocTab('bookmarks');
                setIsTocDrawerOpen(true);
              }
            }}
            aria-label={
              chapterIndex >= 0
                ? t('Bookmark this position', 'इस पृष्ठ को बुकमार्क करें')
                : t('View Bookmarks', 'बुकमार्क देखें')
            }
            className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors active:scale-95 ${
              isLightPaper ? 'text-[#2B2116] active:bg-black/10' : 'text-[#E6DEC8] active:bg-white/10'
            }`}
          >
            {chapterIndex >= 0 ? (
              <Bookmark className="h-[18px] w-[18px]" style={{color: book.accentColor}} />
            ) : (
              <BookmarkCheck className="h-[18px] w-[18px]" style={{color: book.accentColor}} />
            )}
          </button>
        </div>
      </header>

      {/* Desktop Literary Reading Room Top Bar (sm:+) */}
      <header
        className={`z-30 hidden sm:flex flex-wrap items-center justify-between gap-2 px-7 py-2.5 backdrop-blur-md transition-all duration-200 ${
          isImmersiveMode
            ? '-mt-12 pointer-events-none -translate-y-full opacity-0'
            : 'translate-y-0 opacity-100'
        } ${themeTokens.topBarBg}`}
      >
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => {
              stop();
              onClose();
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${themeTokens.buttonSurface}`}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className={isHi ? 'font-devanagari' : ''}>
              {t('Library', 'पुस्तकालय')}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setIsQuickTocCollapsed((prev) => !prev)}
            aria-expanded={!isQuickTocCollapsed}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${themeTokens.buttonSurface}`}
          >
            <List className="h-3.5 w-3.5" style={{color: book.accentColor}} />
            <span className={isHi ? 'font-devanagari' : ''}>
              {t('Table of Contents', 'विषय-सूची')}
            </span>
            {isQuickTocCollapsed ? (
              <ChevronDown className="h-3.5 w-3.5 opacity-70" />
            ) : (
              <ChevronUp className="h-3.5 w-3.5 opacity-70" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setTocTab('bookmarks');
              setIsTocDrawerOpen(true);
            }}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${themeTokens.buttonSurface}`}
            title={t('View Saved Bookmarks', 'सुरक्षित बुकमार्क देखें')}
          >
            <BookmarkCheck className="h-3.5 w-3.5" style={{color: book.accentColor}} />
            <span className={`hidden sm:inline ${isHi ? 'font-devanagari' : ''}`}>
              {t('Bookmarks', 'बुकमार्क')}
            </span>
            <span
              className="rounded-full px-1.5 py-0.2 font-mono text-[10px] font-bold"
              style={{
                backgroundColor: `${book.accentColor}30`,
                color: book.accentColor,
              }}
            >
              {bookBookmarks.length}
            </span>
          </button>

          {/* Running Book Title & Current Location Indicator on Desktop */}
          <div className={`hidden items-center gap-2 pl-2 text-xs md:flex ${themeTokens.mutedText}`}>
            <span className={`font-semibold ${themeTokens.headingText} ${isHi ? 'font-devanagari' : 'font-display'}`}>
              {isHi ? book.titleHi : book.title}
            </span>
            <span>·</span>
            <span className={isHi ? 'font-devanagari' : 'font-mono'}>
              {chapterIndex === -1
                ? t('Frontispiece & Table of Contents', 'मुखपृष्ठ एवं प्रस्तावना')
                : isHi
                  ? `अध्याय ${activeChapter?.numeralHi} (${scrollPercent}%)`
                  : `Chapter ${activeChapter?.numeralRoman} (${scrollPercent}%)`}
            </span>
          </div>
        </div>

        {/* Right Subtle Controls: Language, Paper Theme, Typography, Bookmark, Audio */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Instant English / Hindi Switcher */}
          <div
            role="group"
            aria-label="Reading Language"
            className={`inline-flex items-center rounded-lg border p-0.5 ${themeTokens.pageBorder}`}
          >
            <button
              type="button"
              onClick={() => {
                stop();
                setLanguage('en');
              }}
              className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                language === 'en'
                  ? 'bg-[#E8BC62] text-[#0A0D14]'
                  : `${themeTokens.mutedText} hover:${themeTokens.headingText}`
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => {
                stop();
                setLanguage('hi');
              }}
              className={`rounded-md px-2.5 py-1 font-devanagari text-[11px] font-semibold transition-colors ${
                language === 'hi'
                  ? 'bg-[#E8BC62] text-[#0A0D14]'
                  : `${themeTokens.mutedText} hover:${themeTokens.headingText}`
              }`}
            >
              हिन्दी
            </button>
          </div>

          {/* Paper Surface Switcher (Obsidian / Vellum Sepia / Ivory Print) */}
          <div
            role="group"
            aria-label="Paper Theme"
            className={`hidden items-center gap-1 rounded-lg border p-0.5 sm:inline-flex ${themeTokens.pageBorder}`}
          >
            <button
              type="button"
              onClick={() => handleSetTheme('obsidian')}
              title={t('Obsidian Night Folio', 'रात्रि पृष्ठ')}
              className={`flex h-6 w-6 items-center justify-center rounded-md text-xs ${
                paperTheme === 'obsidian'
                  ? 'bg-[#1D2436] text-[#F2B84B] ring-1 ring-[#F2B84B]/50'
                  : themeTokens.mutedText
              }`}
            >
              <Moon className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => handleSetTheme('vellum')}
              title={t('Warm Sepia Vellum', 'भोजपत्र सेपिया पृष्ठ')}
              className={`flex h-6 w-6 items-center justify-center rounded-md font-serif text-[11px] font-bold ${
                paperTheme === 'vellum'
                  ? 'bg-[#E2D0AE] text-[#5E3A0E] ring-1 ring-[#8C5615]'
                  : themeTokens.mutedText
              }`}
            >
              S
            </button>
            <button
              type="button"
              onClick={() => handleSetTheme('ivory')}
              title={t('Classic Ivory Page', 'श्वेत मुद्रण पृष्ठ')}
              className={`flex h-6 w-6 items-center justify-center rounded-md text-xs ${
                paperTheme === 'ivory'
                  ? 'bg-white text-[#18181B] ring-1 ring-black/30'
                  : themeTokens.mutedText
              }`}
            >
              <Sun className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Font Scale Button */}
          <button
            type="button"
            onClick={cycleFontScale}
            title={t('Adjust book typography size', 'अक्षर का आकार बदलें')}
            className={`rounded-lg border px-2.5 py-1 text-xs font-serif font-semibold transition-colors ${themeTokens.buttonSurface}`}
          >
            {fontScale === 'compact' ? 'A-' : fontScale === 'comfortable' ? 'A' : 'A+'}
          </button>

          {/* Bookmark Current Reading Position */}
          {chapterIndex >= 0 && (
            <button
              type="button"
              onClick={handleBookmarkCurrentPosition}
              title={t('Bookmark this reading position', 'इस पृष्ठ स्थिति को बुकमार्क करें')}
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${themeTokens.buttonSurface}`}
            >
              <Bookmark className="h-3.5 w-3.5" style={{color: book.accentColor}} />
            </button>
          )}

          {/* Subtle Audio Recitation Trigger */}
          {isSupported && (
            <button
              type="button"
              onClick={handleListenCurrentView}
              title={t('Listen to book narration', 'पुस्तक का सस्वर पाठ सुनें')}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${themeTokens.buttonSurface}`}
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5" style={{color: book.accentColor}} />
              ) : (
                <Volume2 className="h-3.5 w-3.5" style={{color: book.accentColor}} />
              )}
              <span className={`hidden sm:inline ${isHi ? 'font-devanagari' : ''}`}>
                {isPlaying ? t('Pause', 'रोकें') : t('Listen', 'सुनें')}
              </span>
            </button>
          )}
        </div>
      </header>

      {/* Main Scrollable Book Folio Sanctuary */}
      <div
        ref={scrollContainerRef}
        onScroll={handleScroll}
        onClick={handleBookCanvasTapForImmersive}
        onTouchStart={handleChapterTouchStart}
        onTouchEnd={handleChapterTouchEnd}
        className="reader-scroll-container flex-1 px-0 pt-[calc(44px+var(--safe-top))] pb-0 sm:px-6 sm:py-10"
      >
        <div
          ref={bookContentRef}
          key={`${book.id}-ch-${chapterIndex}-${language}`}
          className={`relative mx-auto w-full max-w-4xl rounded-none sm:rounded-2xl border-0 sm:border ${themeTokens.pageBorder} ${themeTokens.pageBg} ${themeTokens.spineShadow} px-4 pt-4 pb-[calc(5rem+env(safe-area-inset-bottom,0px))] sm:px-14 sm:py-16 md:px-20 md:py-20`}
        >
            {/* Subtle Left Book Spine Binding Shadow Line (Desktop) */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-3 sm:w-5 opacity-45"
              style={{
                background:
                  'linear-gradient(90deg, rgba(0,0,0,0.38) 0%, rgba(232,188,98,0.08) 65%, transparent 100%)',
              }}
            />

            {/* Running Folio Header Inside Book Page */}
            <div
              className={`mb-10 flex items-center justify-between border-b pb-3 text-[11px] uppercase tracking-[0.18em] ${themeTokens.ruleColor} ${themeTokens.mutedText}`}
            >
              <span className={isHi ? 'font-devanagari tracking-normal text-xs' : 'font-mono'}>
                {isHi ? book.titleHi : book.title}
              </span>
              <span className={isHi ? 'font-devanagari tracking-normal text-xs' : 'font-mono'}>
                {chapterIndex === -1
                  ? isHi
                    ? 'प्रस्तावना एवं अनुक्रमणिका'
                    : 'FRONTISPIECE & CONTENTS'
                  : isHi
                    ? `अध्याय ${activeChapter?.numeralHi} · ${activeChapter?.titleHi}`
                    : `CHAPTER ${activeChapter?.numeralRoman}`}
              </span>
            </div>

            {chapterIndex === -1 ? (
              /* =========================================================
                 BOOK FRONTISPIECE, INTRODUCTION & TABLE OF CONTENTS PAGE
                 ========================================================= */
              <div className="mx-auto max-w-[65ch] space-y-12">
                {/* Book Title Page / Cover Jacket Presentation */}
                <div className={`border-b pb-12 text-center ${themeTokens.ruleColor}`}>
                  <p
                    className={`text-xs uppercase tracking-[0.22em] ${themeTokens.accentText} ${
                      isHi ? 'font-devanagari tracking-wider text-sm' : 'font-mono'
                    }`}
                  >
                    {isHi ? book.editorialImprintHi : book.editorialImprint}
                  </p>

                  <h1
                    className={`mt-4 font-bold tracking-tight ${themeTokens.headingText} ${
                      typographyScale.chapterTitle
                    } ${isHi ? 'font-devanagari' : 'font-display'}`}
                  >
                    {isHi ? book.titleHi : book.title}
                  </h1>

                  <p
                    className={`mx-auto mt-4 max-w-xl text-base italic sm:text-xl ${themeTokens.mutedText} ${
                      isHi ? 'font-devanagari not-italic' : 'font-pothi-en'
                    }`}
                  >
                    {isHi ? book.subtitleHi : book.subtitle}
                  </p>

                  {/* Bespoke Book Cover Plate */}
                  <div className="mx-auto my-8 max-w-md overflow-hidden rounded-xl border border-[#E8BC62]/30 shadow-2xl">
                    <div className="relative h-56 w-full">
                      <ResilientImage
                        src={book.coverImageUrl}
                        alt={book.coverImageAlt}
                        className="h-full w-full object-cover"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            'linear-gradient(180deg, rgba(8,10,18,0.2) 0%, rgba(8,10,18,0.84) 100%)',
                        }}
                      />
                      <div className="absolute inset-x-5 bottom-4 text-left">
                        <p className="font-mono text-[10px] uppercase tracking-widest text-[#F2B84B]">
                          {isHi ? book.seriesTagHi : book.seriesTag}
                        </p>
                        <p
                          className={`mt-1 text-sm font-medium text-[#FFF8EC] ${
                            isHi ? 'font-devanagari' : 'font-pothi-en italic'
                          }`}
                        >
                          “{isHi ? book.taglineHi : book.tagline}”
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Author / Editorial Identity & Volume Colophon */}
                  <div className="space-y-1.5">
                    <p
                      className={`text-sm font-semibold ${themeTokens.headingText} ${
                        isHi ? 'font-devanagari' : 'font-display'
                      }`}
                    >
                      {isHi ? book.authorPersonaHi : book.authorPersona}
                    </p>
                    <p
                      className={`text-xs ${themeTokens.mutedText} ${
                        isHi ? 'font-devanagari' : 'font-mono'
                      }`}
                    >
                      {isHi ? book.editionNoteHi : book.editionNote}
                    </p>
                    <p
                      className={`pt-1 text-xs ${themeTokens.accentText} ${
                        isHi ? 'font-devanagari' : 'font-mono'
                      }`}
                    >
                      {isHi
                        ? `${book.chapters.length} पूर्ण अध्याय · ~${book.totalWords.toLocaleString()} शब्द · ${book.readTimeHi}`
                        : `${book.chapters.length} Unabridged Chapters · ~${book.totalWords.toLocaleString()} Words · ${book.readTime}`}
                    </p>
                  </div>

                  {/* Primary Action: Begin Chapter I */}
                  <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => navigateToChapter(0, 0)}
                      className="inline-flex items-center gap-2.5 rounded-xl px-6 py-3 text-sm font-semibold text-[#080B12] shadow-lg transition-transform hover:scale-[1.02]"
                      style={{backgroundColor: book.accentColor}}
                    >
                      <BookOpen className="h-4 w-4" />
                      <span className={isHi ? 'font-devanagari text-base' : ''}>
                        {t('Begin Reading Chapter I', 'प्रथम अध्याय से पठन प्रारम्भ करें')}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Book Introduction / Preface in Literary Typography */}
                <section aria-label="Book Introduction" className="space-y-6">
                  <div className="text-center">
                    <span
                      className={`text-xs uppercase tracking-[0.25em] ${themeTokens.accentText} ${
                        isHi ? 'font-devanagari tracking-wider text-sm' : 'font-mono'
                      }`}
                    >
                      {t('Prologue & Preface', 'प्रस्तावना एवं ग्रन्थ-प्रवेश')}
                    </span>
                    <h2
                      className={`mt-2 font-bold ${themeTokens.headingText} ${
                        typographyScale.sectionHeading
                      } ${isHi ? 'font-devanagari' : 'font-display'}`}
                    >
                      {t('Introduction to the Volume', 'ग्रन्थ की वैचारिक पृष्ठभूमि')}
                    </h2>
                  </div>

                  <div className="space-y-5">
                    {(isHi ? book.introductionHi : book.introduction).map((para, pIdx) => (
                      <p
                        key={pIdx}
                        className={`${themeTokens.bodyText} ${typographyScale.prose} ${
                          isHi ? 'font-devanagari' : 'font-pothi-en'
                        } ${
                          pIdx === 0
                            ? 'first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-5xl first-letter:font-bold first-letter:leading-none'
                            : ''
                        }`}
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                </section>

                {/* Literary Table of Contents */}
                <section
                  aria-label="Table of Contents"
                  className={`border-t pt-10 ${themeTokens.ruleColor}`}
                >
                  <div className="mb-8 text-center">
                    <span
                      className={`text-xs uppercase tracking-[0.25em] ${themeTokens.accentText} ${
                        isHi ? 'font-devanagari tracking-wider text-sm' : 'font-mono'
                      }`}
                    >
                      {t('Structure of the Work', 'ग्रन्थ की अध्याय-संरचना')}
                    </span>
                    <h2
                      className={`mt-2 font-bold ${themeTokens.headingText} ${
                        typographyScale.sectionHeading
                      } ${isHi ? 'font-devanagari' : 'font-display'}`}
                    >
                      {t('Table of Contents', 'विषय-सूची (अनुक्रमणिका)')}
                    </h2>
                  </div>

                  <div className={`divide-y ${themeTokens.ruleColor}`}>
                    {book.chapters.map((ch, idx) => {
                      const isDone = Boolean(completedChapters[ch.id]);
                      return (
                        <button
                          key={ch.id}
                          type="button"
                          onClick={() => navigateToChapter(idx, 0)}
                          className="group flex w-full items-baseline justify-between gap-4 py-5 text-left transition-opacity hover:opacity-90"
                        >
                          <div className="space-y-1 pr-4">
                            <div className="flex items-center gap-2.5">
                              <span
                                className={`text-xs font-bold uppercase tracking-widest ${themeTokens.accentText} ${
                                  isHi ? 'font-devanagari text-sm' : 'font-mono'
                                }`}
                              >
                                {isHi
                                  ? `अध्याय ${ch.numeralHi}`
                                  : `CHAPTER ${ch.numeralRoman}`}
                              </span>
                              {isDone && (
                                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#10B981]">
                                  <CheckCircle2 className="h-3.5 w-3.5" />
                                  <span className={isHi ? 'font-devanagari' : ''}>
                                    {t('Read', 'पठित')}
                                  </span>
                                </span>
                              )}
                            </div>

                            <h3
                              className={`text-lg font-bold group-hover:underline sm:text-xl ${
                                themeTokens.headingText
                              } ${isHi ? 'font-devanagari' : 'font-display'}`}
                            >
                              {isHi ? ch.titleHi : ch.title}
                            </h3>

                            <p
                              className={`text-xs sm:text-sm ${themeTokens.mutedText} ${
                                isHi ? 'font-devanagari' : 'font-pothi-en italic'
                              }`}
                            >
                              {isHi ? ch.subtitleHi : ch.subtitle}
                            </p>
                          </div>

                          <div className="shrink-0 text-right">
                            <span
                              className={`block font-mono text-xs ${themeTokens.mutedText}`}
                            >
                              ~{ch.estimatedWords.toLocaleString()}{' '}
                              {t('words', 'शब्द')}
                            </span>
                            <span
                              className={`mt-0.5 block text-[11px] ${themeTokens.accentText} ${
                                isHi ? 'font-devanagari' : 'font-mono'
                              }`}
                            >
                              {isHi ? `${ch.readMinutes} मिनट` : `${ch.readMinutes} min`}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </section>
              </div>
            ) : activeChapter ? (
              /* =========================================================
                 CONTINUOUS LONG-FORM LITERARY CHAPTER READING PAGE
                 ========================================================= */
              <article className="mx-auto max-w-[65ch]">
                {/* Chapter Title Frontispiece Header */}
                <header className={`mb-12 border-b pb-10 text-center ${themeTokens.ruleColor}`}>
                  <p
                    className={`text-xs font-bold uppercase tracking-[0.28em] ${themeTokens.accentText} ${
                      isHi ? 'font-devanagari tracking-wider text-sm' : 'font-mono'
                    }`}
                  >
                    {isHi
                      ? `अध्याय ${activeChapter.numeralHi}`
                      : `CHAPTER ${activeChapter.numeralRoman}`}
                  </p>

                  <h1
                    className={`mt-3 font-bold tracking-tight ${themeTokens.headingText} ${
                      typographyScale.chapterTitle
                    } ${isHi ? 'font-devanagari' : 'font-display'}`}
                  >
                    {isHi ? activeChapter.titleHi : activeChapter.title}
                  </h1>

                  <p
                    className={`mx-auto mt-3 max-w-xl text-base sm:text-lg ${themeTokens.mutedText} ${
                      isHi ? 'font-devanagari' : 'font-pothi-en italic'
                    }`}
                  >
                    {isHi ? activeChapter.subtitleHi : activeChapter.subtitle}
                  </p>

                  <div
                    className={`mt-4 flex items-center justify-center gap-3 text-xs ${themeTokens.mutedText}`}
                  >
                    <span className="font-mono">
                      ~{activeChapter.estimatedWords.toLocaleString()} {t('words', 'शब्द')}
                    </span>
                    <span>·</span>
                    <span className={isHi ? 'font-devanagari' : 'font-mono'}>
                      {isHi
                        ? `${activeChapter.readMinutes} मिनट पठन`
                        : `${activeChapter.readMinutes} min read`}
                    </span>
                  </div>

                  {/* Literary Epigraph */}
                  <blockquote
                    className={`mx-auto mt-8 max-w-lg px-5 py-3 text-sm sm:text-base ${themeTokens.quoteBg} ${themeTokens.bodyText} ${
                      isHi ? 'font-devanagari' : 'font-pothi-en italic'
                    }`}
                  >
                    {isHi ? activeChapter.epigraphHi : activeChapter.epigraph}
                  </blockquote>

                  {/* Editorial Chapter Visual Plate */}
                  <div className="mx-auto mt-8 max-w-2xl overflow-hidden rounded-2xl border border-[#E8BC62]/30 shadow-xl">
                    <div className="relative h-52 sm:h-64 w-full bg-[#070A12]">
                      <ResilientImage
                        src={
                          chapterAiImages[activeChapter.id] ||
                          getCuratedChapterVisualPlate(book, activeChapter)
                        }
                        alt={activeChapter.title}
                        className="h-full w-full object-cover"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            'linear-gradient(180deg, rgba(6,9,18,0.12) 0%, rgba(6,9,18,0.88) 100%)',
                        }}
                      />
                      <div className="absolute inset-x-4 bottom-3.5 text-left">
                        <div className="max-w-xl space-y-1">
                          <span className="inline-flex items-center gap-1 rounded bg-[#E8BC62]/25 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#FFE29E]">
                            <Sparkles className="h-2.5 w-2.5" />
                            {t('Core Principle', 'मूल सिद्धान्त')}
                          </span>
                          <p
                            className={`text-xs text-[#E5ECF8] line-clamp-2 ${
                              isHi ? 'font-devanagari' : 'font-pothi-en italic'
                            }`}
                          >
                            {isHi
                              ? activeChapter.corePrincipleHi
                              : activeChapter.corePrinciple}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  {plateError && (
                    <p className="mx-auto mt-2 max-w-2xl text-center text-xs text-amber-400/90">
                      {plateError}
                    </p>
                  )}
                </header>

                {/* Chapter Opening Movement with Drop-Cap First Paragraph */}
                <div className="space-y-6">
                  {(isHi
                    ? activeChapter.openingParagraphsHi
                    : activeChapter.openingParagraphs
                  ).map((para, idx) => (
                    <p
                      key={idx}
                      className={`${themeTokens.bodyText} ${typographyScale.prose} ${
                        isHi ? 'font-devanagari' : 'font-pothi-en'
                      } ${
                        idx === 0
                          ? 'first-letter:float-left first-letter:mr-3.5 first-letter:font-display first-letter:text-5xl sm:first-letter:text-6xl first-letter:font-bold first-letter:leading-none'
                          : ''
                      }`}
                    >
                      {para}
                    </p>
                  ))}
                </div>

                {/* Continuous Literary Sections (I through VII) */}
                <div className="mt-12 space-y-12">
                  {activeChapter.sections.map((sec) => {
                    const isSectionBookmarked = bookBookmarks.some(
                      (b) => b.sectionId === sec.id
                    );
                    const paragraphs = isHi ? sec.paragraphsHi : sec.paragraphs;
                    const pullQuote = isHi ? sec.pullQuoteHi : sec.pullQuote;

                    return (
                      <section
                        key={sec.id}
                        id={sec.id}
                        className="space-y-6 pt-2"
                      >
                        {/* Literary Section Heading + Discreet Margin Bookmark Button */}
                        <div
                          className={`flex items-baseline justify-between gap-4 border-b pb-2.5 ${themeTokens.ruleColor}`}
                        >
                          <h2
                            className={`font-bold ${themeTokens.headingText} ${
                              typographyScale.sectionHeading
                            } ${isHi ? 'font-devanagari' : 'font-display'}`}
                          >
                            {isHi ? sec.headingHi : sec.heading}
                          </h2>

                          <button
                            type="button"
                            onClick={() =>
                              onTogglePassageBookmark({
                                bookId: book.id,
                                chapterIndex,
                                chapterTitle: activeChapter.title,
                                chapterTitleHi: activeChapter.titleHi,
                                sectionId: sec.id,
                                sectionHeading: sec.heading,
                                sectionHeadingHi: sec.headingHi,
                                excerpt: (sec.paragraphs[0] || '').slice(0, 165) + '...',
                                excerptHi:
                                  (sec.paragraphsHi[0] || '').slice(0, 165) + '...',
                                scrollPercent,
                              })
                            }
                            title={
                              isSectionBookmarked
                                ? t('Bookmarked in your notes', 'बुकमार्क में सुरक्षित')
                                : t('Bookmark this section', 'इस अनुभाग को बुकमार्क करें')
                            }
                            className={`shrink-0 rounded-md p-1.5 transition-opacity ${
                              isSectionBookmarked
                                ? 'opacity-100'
                                : 'opacity-45 hover:opacity-100'
                            }`}
                          >
                            {isSectionBookmarked ? (
                              <BookmarkCheck
                                className="h-4 w-4"
                                style={{color: book.accentColor}}
                              />
                            ) : (
                              <Bookmark
                                className={`h-4 w-4 ${themeTokens.mutedText}`}
                              />
                            )}
                          </button>
                        </div>

                        {/* Section Paragraphs */}
                        {paragraphs.map((para, pIdx) => (
                          <div key={pIdx} className="space-y-6">
                            <p
                              className={`${themeTokens.bodyText} ${typographyScale.prose} ${
                                isHi ? 'font-devanagari' : 'font-pothi-en'
                              }`}
                            >
                              {para}
                            </p>

                            {/* Insert Pull-Quote naturally after the first paragraph if present */}
                            {pIdx === 0 && pullQuote && (
                              <blockquote
                                className={`my-6 py-3 pl-5 pr-4 ${themeTokens.quoteBg}`}
                              >
                                <p
                                  className={`text-base font-medium sm:text-lg ${
                                    themeTokens.headingText
                                  } ${isHi ? 'font-devanagari' : 'font-display italic'}`}
                                >
                                  “{pullQuote}”
                                </p>
                              </blockquote>
                            )}
                          </div>
                        ))}
                      </section>
                    );
                  })}
                </div>

                {/* Chapter Concluding Synthesis & Bridge */}
                <section
                  className={`mt-14 space-y-6 border-t pt-10 ${themeTokens.ruleColor}`}
                >
                  <div className="text-center">
                    <span
                      className={`text-xs uppercase tracking-[0.25em] ${themeTokens.accentText} ${
                        isHi ? 'font-devanagari tracking-wider text-sm' : 'font-mono'
                      }`}
                    >
                      {t('Chapter Synthesis', 'अध्याय का सार एवं समन्वय')}
                    </span>
                  </div>

                  {(isHi
                    ? activeChapter.closingSynthesisHi
                    : activeChapter.closingSynthesis
                  ).map((para, idx) => (
                    <p
                      key={idx}
                      className={`${themeTokens.bodyText} ${typographyScale.prose} ${
                        isHi ? 'font-devanagari' : 'font-pothi-en'
                      }`}
                    >
                      {para}
                    </p>
                  ))}
                </section>

                {/* End-of-Chapter Contemplation & Marginalia Notebook */}
                <section
                  className={`mt-12 border-t pt-8 ${themeTokens.ruleColor}`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span
                        className={`text-[11px] font-bold uppercase tracking-widest ${themeTokens.accentText} ${
                          isHi ? 'font-devanagari text-xs' : 'font-mono'
                        }`}
                      >
                        {t(
                          'Reader’s Contemplation & Marginalia',
                          'पाठक का आत्म-चिन्तन एवं स्वाध्याय-पृष्ठ'
                        )}
                      </span>
                      <h3
                        className={`mt-1 text-lg font-bold ${themeTokens.headingText} ${
                          isHi ? 'font-devanagari' : 'font-display'
                        }`}
                      >
                        {isHi
                          ? activeChapter.contemplationTitleHi
                          : activeChapter.contemplationTitle}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsMarginaliaOpen((prev) => !prev)}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${themeTokens.buttonSurface}`}
                    >
                      <PenTool className="h-3.5 w-3.5" />
                      <span className={isHi ? 'font-devanagari' : ''}>
                        {isMarginaliaOpen
                          ? t('Hide Notebook', 'नोटबुक बंद करें')
                          : t('Open Marginalia Notes', 'स्वाध्याय नोट्स लिखें')}
                      </span>
                    </button>
                  </div>

                  <p
                    className={`mt-3 ${themeTokens.bodyText} ${typographyScale.prose} ${
                      isHi ? 'font-devanagari' : 'font-pothi-en italic'
                    }`}
                  >
                    {isHi
                      ? activeChapter.contemplationPromptHi
                      : activeChapter.contemplationPrompt}
                  </p>

                  {isMarginaliaOpen && (
                    <div className="mt-4 space-y-2">
                      <textarea
                        rows={4}
                        value={reflectionNotes[activeChapter.id] || ''}
                        onChange={(e) =>
                          onReflectionChange(activeChapter.id, e.target.value)
                        }
                        placeholder={t(
                          'Record your personal marginalia, reflections, or real-life observations for this chapter...',
                          'इस अध्याय पर अपने निजी विचार, अनुभव या संकल्प यहाँ दर्ज करें...'
                        )}
                        className={`w-full rounded-xl border p-4 text-sm focus:outline-none ${themeTokens.pageBorder} bg-black/10 ${themeTokens.headingText} ${
                          isHi ? 'font-devanagari' : ''
                        }`}
                      />
                    </div>
                  )}
                </section>

                {/* Mark Chapter Complete & Seamless Chapter Transition Footer */}
                <footer
                  className={`mt-14 space-y-6 border-t pt-8 ${themeTokens.ruleColor}`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span
                      className={`text-xs ${themeTokens.mutedText} ${
                        isHi ? 'font-devanagari' : 'font-mono'
                      }`}
                    >
                      {isHi
                        ? `अध्याय ${activeChapter.numeralHi} समाप्त · कुल पुस्तक प्रगति ${overallBookProgress}%`
                        : `End of Chapter ${activeChapter.numeralRoman} · Book Progress ${overallBookProgress}%`}
                    </span>

                    <button
                      type="button"
                      onClick={() => onToggleChapterComplete(activeChapter.id)}
                      className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${
                        completedChapters[activeChapter.id]
                          ? 'border-[#10B981]/60 bg-[#10B981]/15 text-[#10B981]'
                          : themeTokens.buttonSurface
                      }`}
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      <span className={isHi ? 'font-devanagari' : ''}>
                        {completedChapters[activeChapter.id]
                          ? t('Chapter Marked Read', 'अध्याय पठित चिह्नित')
                          : t('Mark Chapter as Read', 'अध्याय पूर्ण चिह्नित करें')}
                      </span>
                    </button>
                  </div>

                  {/* Previous / Next Chapter Folio Cards */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => navigateToChapter(chapterIndex - 1, 0)}
                      className={`flex flex-col items-start rounded-xl border p-4 text-left transition-colors ${themeTokens.buttonSurface}`}
                    >
                      <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-wider opacity-70">
                        <ChevronLeft className="h-3.5 w-3.5" />
                        <span className={isHi ? 'font-devanagari' : 'font-mono'}>
                          {chapterIndex === 0
                            ? t('Frontispiece & Contents', 'प्रस्तावना एवं विषय-सूची')
                            : t('Previous Chapter', 'पिछला अध्याय')}
                        </span>
                      </span>
                      <span
                        className={`mt-1 font-bold line-clamp-1 ${
                          isHi ? 'font-devanagari' : 'font-display'
                        }`}
                      >
                        {chapterIndex === 0
                          ? isHi
                            ? book.titleHi
                            : book.title
                          : isHi
                            ? book.chapters[chapterIndex - 1]?.titleHi
                            : book.chapters[chapterIndex - 1]?.title}
                      </span>
                    </button>

                    {chapterIndex < book.chapters.length - 1 ? (
                      <button
                        type="button"
                        onClick={() => {
                          if (!completedChapters[activeChapter.id]) {
                            onToggleChapterComplete(activeChapter.id);
                          }
                          navigateToChapter(chapterIndex + 1, 0);
                        }}
                        className={`flex flex-col items-end rounded-xl border p-4 text-right transition-colors ${themeTokens.buttonSurface}`}
                        style={{borderColor: `${book.accentColor}66`}}
                      >
                        <span
                          className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider"
                          style={{color: book.accentColor}}
                        >
                          <span className={isHi ? 'font-devanagari' : 'font-mono'}>
                            {t('Continue to Next Chapter', 'अगले अध्याय पर जाएँ')}
                          </span>
                          <ChevronRight className="h-3.5 w-3.5" />
                        </span>
                        <span
                          className={`mt-1 font-bold line-clamp-1 ${
                            isHi ? 'font-devanagari' : 'font-display'
                          }`}
                        >
                          {isHi
                            ? book.chapters[chapterIndex + 1]?.titleHi
                            : book.chapters[chapterIndex + 1]?.title}
                        </span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          if (!completedChapters[activeChapter.id]) {
                            onToggleChapterComplete(activeChapter.id);
                          }
                          navigateToChapter(-1, 0);
                        }}
                        className={`flex flex-col items-end rounded-xl border p-4 text-right transition-colors ${themeTokens.buttonSurface}`}
                      >
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-[#10B981]">
                          <RotateCcw className="h-3.5 w-3.5" />
                          <span className={isHi ? 'font-devanagari' : 'font-mono'}>
                            {t('Volume Complete', 'ग्रन्थ अध्ययन पूर्ण')}
                          </span>
                        </span>
                        <span
                          className={`mt-1 font-bold ${
                            isHi ? 'font-devanagari' : 'font-display'
                          }`}
                        >
                          {t('Return to Table of Contents', 'विषय-सूची पर लौटें')}
                        </span>
                      </button>
                    )}
                  </div>
                </footer>
              </article>
            ) : null}
          </div>
      </div>

      {/* Docked Android Bottom Reader Navigation Bar (Mobile < sm) */}
      <nav
        aria-label={t('Reader controls', 'पठन नियंत्रण')}
        className={`fixed inset-x-0 bottom-0 z-40 border-t pb-safe transition-transform duration-200 will-change-transform sm:hidden ${
          isImmersiveMode
            ? 'pointer-events-none translate-y-full opacity-0'
            : 'translate-y-0 opacity-100'
        } ${
          isLightPaper
            ? 'border-[#D8CEBC] bg-[#F6F2E9]/[0.98] text-[#1C1B18] shadow-[0_-4px_16px_rgba(28,27,24,0.12)]'
            : 'border-white/[0.1] bg-[#070A12]/[0.98] text-[#FFF8EC] shadow-[0_-6px_18px_rgba(0,0,0,0.68)]'
        }`}
      >
        <div className="flex h-14 items-center justify-between gap-1.5 px-2">
          <button
            type="button"
            disabled={chapterIndex <= -1}
            onClick={() => navigateToChapter(chapterIndex - 1, 0)}
            aria-label={t('Previous Chapter', 'पिछला अध्याय')}
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors disabled:opacity-30 ${
              isLightPaper ? 'active:bg-black/10' : 'active:bg-white/10'
            }`}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => {
              setTocTab('contents');
              setIsTocDrawerOpen(true);
            }}
            className={`flex h-10 min-w-0 flex-1 items-center justify-center gap-2 rounded-xl border px-3 text-xs font-semibold transition-colors ${themeTokens.buttonSurface}`}
          >
            <List className="h-3.5 w-3.5 shrink-0" style={{color: book.accentColor}} />
            <span className={`truncate ${isHi ? 'font-devanagari' : 'font-mono'}`}>
              {chapterIndex === -1
                ? `${t('Index', 'विषय-सूची')} · ${completedCount}/${book.chapters.length}`
                : isHi
                  ? `अ. ${activeChapter?.numeralHi} · ${scrollPercent}%`
                  : `Ch. ${activeChapter?.numeralRoman} · ${scrollPercent}%`}
            </span>
          </button>

          {isSupported && (
            <button
              type="button"
              onClick={handleListenCurrentView}
              aria-label={isPlaying ? t('Pause Audio', 'ऑडियो रोकें') : t('Listen', 'सुनें')}
              className={`flex h-10 shrink-0 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition-colors ${themeTokens.buttonSurface}`}
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5" style={{color: book.accentColor}} />
              ) : (
                <Volume2 className="h-3.5 w-3.5" style={{color: book.accentColor}} />
              )}
              <span className={isHi ? 'font-devanagari' : ''}>
                {isPlaying ? t('Pause', 'रोकें') : t('Listen', 'सुनें')}
              </span>
            </button>
          )}

          <button
            type="button"
            disabled={chapterIndex >= book.chapters.length - 1}
            onClick={() => navigateToChapter(chapterIndex + 1, 0)}
            aria-label={t('Next Chapter', 'अगला अध्याय')}
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors disabled:opacity-30 ${
              isLightPaper ? 'active:bg-black/10' : 'active:bg-white/10'
            }`}
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </nav>

      {/* Collapsible Floating Table of Contents Overlay Widget Inside the Reading Chamber (Desktop sm:+) */}
      <div className="pointer-events-none hidden sm:block fixed bottom-6 left-6 z-40">
        <div className="pointer-events-auto">
          <AnimatePresence initial={false} mode="wait">
            {isQuickTocCollapsed ? (
              <motion.button
                key="toc-collapsed-pill"
                type="button"
                initial={{opacity: 0, y: 10, scale: 0.96}}
                animate={{opacity: 1, y: 0, scale: 1}}
                exit={{opacity: 0, y: 10, scale: 0.96}}
                transition={{duration: 0.2}}
                onClick={() => setIsQuickTocCollapsed(false)}
                className={
                  isLightPaper
                    ? 'group flex items-center gap-2.5 rounded-2xl border border-[#C9B38C] bg-[#FBF9F4]/95 px-3.5 py-2.5 text-left text-xs text-[#1C1B18] shadow-[0_14px_34px_rgba(28,27,24,0.16)] backdrop-blur-xl transition-all hover:border-[#154734]'
                    : 'group flex items-center gap-2.5 rounded-2xl border border-[#E8BC62]/40 bg-[#080B13]/92 px-3.5 py-2.5 text-left text-xs text-[#F5EFE2] shadow-[0_14px_38px_rgba(0,0,0,0.78)] backdrop-blur-xl transition-all hover:border-[#E8BC62]'
                }
              >
                <span
                  className={
                    isLightPaper
                      ? 'flex h-7 w-7 shrink-0 items-center justify-center rounded-xl border border-[#154734]/25 bg-[#ECF3F0] text-[#154734]'
                      : 'flex h-7 w-7 shrink-0 items-center justify-center rounded-xl border border-[#E8BC62]/35 bg-[#E8BC62]/15'
                  }
                  style={isLightPaper ? undefined : {color: book.accentColor}}
                >
                  <List className="h-3.5 w-3.5" />
                </span>
                <div className="pr-1">
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider ${
                        isLightPaper ? 'text-[#8A6529]' : 'text-[#E8BC62]'
                      } ${isHi ? 'font-devanagari' : 'font-mono'}`}
                    >
                      {t('Table of Contents', 'विषय-सूची')}
                    </span>
                    <span
                      className={`font-mono text-[10px] ${
                        isLightPaper ? 'text-[#6E6659]' : 'text-[#9AA6BC]'
                      }`}
                    >
                      · {completedCount}/{book.chapters.length}
                    </span>
                  </div>
                  <p
                    className={`max-w-[180px] truncate text-xs font-semibold sm:max-w-[230px] ${
                      isLightPaper ? 'text-[#1C1B18]' : 'text-[#FFF8EC]'
                    } ${isHi ? 'font-devanagari' : 'font-display'}`}
                  >
                    {chapterIndex === -1
                      ? t('Frontispiece & Prologue', 'मुखपृष्ठ एवं प्रस्तावना')
                      : isHi
                        ? `अध्याय ${activeChapter?.numeralHi}: ${activeChapter?.titleHi}`
                        : `Ch. ${activeChapter?.numeralRoman}: ${activeChapter?.title}`}
                  </p>
                </div>
                <ChevronUp
                  className={`h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 ${
                    isLightPaper ? 'text-[#154734]' : 'text-[#E8BC62]'
                  }`}
                />
              </motion.button>
            ) : (
              <motion.div
                key="toc-expanded-panel"
                role="region"
                aria-label={t('Collapsible Table of Contents Overlay', 'संक्षिप्त विषय-सूची पटल')}
                initial={{opacity: 0, y: 16, scale: 0.96}}
                animate={{opacity: 1, y: 0, scale: 1}}
                exit={{opacity: 0, y: 16, scale: 0.96}}
                transition={{duration: 0.22, ease: 'easeOut'}}
                className={
                  isLightPaper
                    ? 'flex max-h-[76vh] w-[calc(100vw-1.75rem)] max-w-md flex-col overflow-hidden rounded-2xl border border-[#C9B38C] bg-[#FBF9F4]/98 text-[#1C1B18] shadow-[0_24px_60px_rgba(28,27,24,0.22)] backdrop-blur-2xl'
                    : 'flex max-h-[76vh] w-[calc(100vw-1.75rem)] max-w-md flex-col overflow-hidden rounded-2xl border border-[#E8BC62]/45 bg-[#090D16]/96 text-[#F5EFE2] shadow-[0_24px_70px_rgba(0,0,0,0.9)] backdrop-blur-2xl'
                }
              >
                {/* Collapsible Overlay Header */}
                <div
                  className={`flex items-center justify-between border-b px-4 py-3.5 ${
                    isLightPaper
                      ? 'border-[#E2D9C8] bg-[#F3EDE0]'
                      : 'border-white/10 bg-[#060910]'
                  }`}
                >
                  <div className="min-w-0 pr-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-widest ${
                          isLightPaper ? 'text-[#8A6529]' : 'text-[#E8BC62]'
                        } ${isHi ? 'font-devanagari text-xs' : 'font-mono'}`}
                      >
                        {t('Table of Contents', 'ग्रन्थ की विषय-सूची')}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${
                          isLightPaper
                            ? 'bg-[#154734]/12 text-[#154734]'
                            : 'bg-[#E8BC62]/15 text-[#FFE29E]'
                        }`}
                      >
                        {overallBookProgress}%
                      </span>
                    </div>
                    <h3
                      className={`mt-0.5 truncate text-sm font-bold ${
                        isLightPaper ? 'text-[#1C1B18]' : 'text-[#FFF8EC]'
                      } ${isHi ? 'font-devanagari' : 'font-display'}`}
                    >
                      {isHi ? book.titleHi : book.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setIsQuickTocCollapsed(true)}
                      title={t('Collapse Table of Contents', 'विषय-सूची संक्षिप्त करें')}
                      className={
                        isLightPaper
                          ? 'inline-flex items-center gap-1 rounded-lg border border-[#D8CEBC] bg-[#FBF9F4] px-2.5 py-1 text-[11px] font-medium text-[#4E4940] hover:border-[#154734] hover:text-[#1C1B18]'
                          : 'inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/[0.06] px-2.5 py-1 text-[11px] font-medium text-[#D6DFEE] hover:border-[#E8BC62]/50 hover:text-white'
                      }
                    >
                      <span className={isHi ? 'font-devanagari' : ''}>
                        {t('Collapse', 'संक्षिप्त')}
                      </span>
                      <ChevronDown className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Chapter List Body with Expandable Section Sub-Items */}
                <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
                  {/* Frontispiece & Introduction Entry */}
                  <button
                    type="button"
                    onClick={() => navigateToChapter(-1, 0)}
                    className={
                      isLightPaper
                        ? `flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                            chapterIndex === -1
                              ? 'border-[#154734] bg-[#ECF3F0] text-[#1C1B18]'
                              : 'border-[#E2D9C8] bg-[#F6F2E9] text-[#4E4940] hover:border-[#8A6529]/50 hover:text-[#1C1B18]'
                          }`
                        : `flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                            chapterIndex === -1
                              ? 'border-[#E8BC62]/65 bg-[#E8BC62]/18 text-white'
                              : 'border-white/[0.07] bg-white/[0.02] text-[#C4CEDF] hover:border-white/20 hover:text-white'
                          }`
                    }
                  >
                    <div>
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider ${
                          isLightPaper ? 'text-[#8A6529]' : 'text-[#E8BC62]'
                        } ${isHi ? 'font-devanagari text-xs' : 'font-mono'}`}
                      >
                        {t('Prologue & Overview', 'मुखपृष्ठ एवं प्रस्तावना')}
                      </span>
                      <p
                        className={`text-xs font-semibold ${
                          isHi ? 'font-devanagari' : 'font-display'
                        }`}
                      >
                        {t(
                          'Book Introduction & Complete Index',
                          'ग्रन्थ-प्रवेश एवं संपूर्ण अनुक्रमणिका'
                        )}
                      </p>
                    </div>
                    {chapterIndex === -1 && (
                      <span
                        className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                          isLightPaper
                            ? 'bg-[#154734] text-[#FBF9F4]'
                            : 'bg-[#E8BC62] text-[#090D16]'
                        }`}
                      >
                        {t('Active', 'सक्रिय')}
                      </span>
                    )}
                  </button>

                  {/* All Chapters of Current Book */}
                  {book.chapters.map((ch, idx) => {
                    const isCurrent = chapterIndex === idx;
                    const isDone = Boolean(completedChapters[ch.id]);
                    const isSubExpanded = Boolean(expandedTocChapters[ch.id]);

                    return (
                      <div
                        key={ch.id}
                        className={
                          isLightPaper
                            ? `overflow-hidden rounded-xl border transition-colors ${
                                isCurrent
                                  ? 'border-[#154734] bg-[#ECF3F0]'
                                  : 'border-[#E2D9C8] bg-[#F6F2E9] hover:border-[#8A6529]/50'
                              }`
                            : `overflow-hidden rounded-xl border transition-colors ${
                                isCurrent
                                  ? 'border-[#E8BC62]/65 bg-[#E8BC62]/14'
                                  : 'border-white/[0.08] bg-white/[0.02] hover:border-white/20'
                              }`
                        }
                      >
                        <div className="flex items-start justify-between gap-2 p-3">
                          <button
                            type="button"
                            onClick={() => navigateToChapter(idx, 0)}
                            className="flex-1 text-left"
                          >
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className={`text-[10.5px] font-bold uppercase tracking-wider ${
                                  isLightPaper ? 'text-[#8A6529]' : 'text-[#E8BC62]'
                                } ${isHi ? 'font-devanagari text-xs' : 'font-mono'}`}
                              >
                                {isHi
                                  ? `अध्याय ${ch.numeralHi}`
                                  : `Chapter ${ch.numeralRoman}`}
                              </span>
                              <span
                                className={`font-mono text-[10px] ${
                                  isLightPaper ? 'text-[#6E6659]' : 'text-[#8F9BB3]'
                                }`}
                              >
                                · {isHi ? `${ch.readMinutes} मि.` : `${ch.readMinutes}m`}
                              </span>
                              {isCurrent && (
                                <span
                                  className={`rounded px-1.5 py-0.2 font-mono text-[9px] font-bold ${
                                    isLightPaper
                                      ? 'bg-[#154734] text-[#FBF9F4]'
                                      : 'bg-[#E8BC62] text-[#080B12]'
                                  }`}
                                >
                                  {scrollPercent}%
                                </span>
                              )}
                              {isDone && (
                                <CheckCircle2
                                  className={`h-3.5 w-3.5 ${
                                    isLightPaper ? 'text-[#154734]' : 'text-[#10B981]'
                                  }`}
                                />
                              )}
                            </div>

                            <p
                              className={`mt-1 text-xs font-bold leading-snug sm:text-sm ${
                                isLightPaper ? 'text-[#1C1B18]' : 'text-[#FFF8EC]'
                              } ${isHi ? 'font-devanagari' : 'font-display'}`}
                            >
                              {isHi ? ch.titleHi : ch.title}
                            </p>
                          </button>

                          {/* Expand/Collapse Chapter Sections Button */}
                          <button
                            type="button"
                            onClick={() => toggleTocChapterExpand(ch.id)}
                            title={t('Toggle chapter sections', 'अध्याय के अनुभाग देखें')}
                            className={
                              isLightPaper
                                ? 'mt-0.5 rounded-lg border border-[#D8CEBC] bg-[#FBF9F4] p-1.5 text-[#5C564D] hover:text-[#1C1B18]'
                                : 'mt-0.5 rounded-lg border border-white/10 bg-white/[0.04] p-1.5 text-[#9AA6BC] hover:text-white'
                            }
                          >
                            {isSubExpanded ? (
                              <ChevronUp className="h-3.5 w-3.5" />
                            ) : (
                              <ChevronDown className="h-3.5 w-3.5" />
                            )}
                          </button>
                        </div>

                        {/* Collapsible Subsections List for Quick Intra-Chapter Navigation */}
                        {isSubExpanded && (
                          <div
                            className={`border-t px-3 py-2 space-y-1 ${
                              isLightPaper
                                ? 'border-[#E2D9C8] bg-[#FBF9F4]'
                                : 'border-white/[0.08] bg-[#060910]/90'
                            }`}
                          >
                            {ch.sections.map((sec) => (
                              <button
                                key={sec.id}
                                type="button"
                                onClick={() => navigateToChapterSection(idx, sec.id)}
                                className={
                                  isLightPaper
                                    ? `block w-full rounded-lg px-2.5 py-1.5 text-left text-[11px] text-[#4E4940] transition-colors hover:bg-[#EFE8DA] hover:text-[#154734] ${
                                        isHi ? 'font-devanagari' : ''
                                      }`
                                    : `block w-full rounded-lg px-2.5 py-1.5 text-left text-[11px] text-[#B8C4D9] transition-colors hover:bg-white/[0.06] hover:text-[#FFE29E] ${
                                        isHi ? 'font-devanagari' : ''
                                      }`
                                }
                              >
                                {isHi ? sec.headingHi : sec.heading}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Table of Contents & Bookmarks: Slide-up Bottom Sheet on Mobile, Left Slide-Over Drawer on Desktop */}
      <AnimatePresence>
        {isTocDrawerOpen && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-stretch">
            <motion.div
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              exit={{opacity: 0}}
              onClick={() => setIsTocDrawerOpen(false)}
              className={`fixed inset-0 backdrop-blur-xs ${
                isLightPaper ? 'bg-[#1C1B18]/45' : 'bg-black/70'
              }`}
            />

            <motion.aside
              initial={{y: 48, opacity: 0.9}}
              animate={{y: 0, opacity: 1}}
              exit={{y: 48, opacity: 0.8}}
              transition={{type: 'spring', stiffness: 360, damping: 34}}
              className={
                isLightPaper
                  ? 'relative z-10 flex max-h-[86dvh] w-full flex-col overflow-hidden rounded-t-[28px] border-t border-x border-[#C9B38C] bg-[#FBF9F4] text-[#1C1B18] shadow-2xl sm:h-full sm:max-h-none sm:max-w-md sm:rounded-none sm:border-r sm:border-t-0'
                  : 'relative z-10 flex max-h-[86dvh] w-full flex-col overflow-hidden rounded-t-[28px] border-t border-x border-white/15 bg-[#0A0E17] text-[#F5EFE2] shadow-2xl sm:h-full sm:max-h-none sm:max-w-md sm:rounded-none sm:border-r sm:border-t-0'
              }
            >
              {/* Mobile Drag Handle */}
              <div className="flex shrink-0 justify-center pt-2.5 pb-1 sm:hidden" aria-hidden="true">
                <div className={`h-1 w-10 rounded-full ${isLightPaper ? 'bg-[#C4B497]' : 'bg-white/25'}`} />
              </div>
              {/* Drawer Header */}
              <div
                className={`flex items-center justify-between border-b px-5 py-4 ${
                  isLightPaper ? 'border-[#E2D9C8] bg-[#F3EDE0]' : 'border-white/10'
                }`}
              >
                <div>
                  <p
                    className={`font-mono text-[10px] uppercase tracking-widest ${
                      isLightPaper ? 'text-[#8A6529]' : 'text-[#E8BC62]'
                    }`}
                  >
                    {t('Book Navigation', 'ग्रन्थ नेविगेशन')}
                  </p>
                  <h2
                    className={`mt-0.5 text-base font-bold line-clamp-1 ${
                      isHi ? 'font-devanagari' : 'font-display'
                    }`}
                  >
                    {isHi ? book.titleHi : book.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setIsTocDrawerOpen(false)}
                  className={
                    isLightPaper
                      ? 'rounded-lg p-1.5 text-[#5C564D] hover:bg-[#E5DDD0] hover:text-[#1C1B18]'
                      : 'rounded-lg p-1.5 text-[#9AA6BC] hover:bg-white/10 hover:text-white'
                  }
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Drawer Tabs: Table of Contents vs Bookmarks */}
              <div
                className={`grid grid-cols-2 border-b p-1.5 ${
                  isLightPaper
                    ? 'border-[#E2D9C8] bg-[#EFE8DA]'
                    : 'border-white/10 bg-[#070A11]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setTocTab('contents')}
                  className={
                    isLightPaper
                      ? `rounded-lg py-2 text-xs font-semibold transition-colors ${
                          tocTab === 'contents'
                            ? 'bg-[#154734] text-[#FBF9F4]'
                            : 'text-[#5C564D] hover:text-[#1C1B18]'
                        } ${isHi ? 'font-devanagari' : ''}`
                      : `rounded-lg py-2 text-xs font-semibold transition-colors ${
                          tocTab === 'contents'
                            ? 'bg-[#E8BC62]/20 text-[#FFE29E]'
                            : 'text-[#8F9BB3] hover:text-white'
                        } ${isHi ? 'font-devanagari' : ''}`
                  }
                >
                  {t('Table of Contents', 'विषय-सूची')} ({book.chapters.length})
                </button>
                <button
                  type="button"
                  onClick={() => setTocTab('bookmarks')}
                  className={
                    isLightPaper
                      ? `rounded-lg py-2 text-xs font-semibold transition-colors ${
                          tocTab === 'bookmarks'
                            ? 'bg-[#154734] text-[#FBF9F4]'
                            : 'text-[#5C564D] hover:text-[#1C1B18]'
                        } ${isHi ? 'font-devanagari' : ''}`
                      : `rounded-lg py-2 text-xs font-semibold transition-colors ${
                          tocTab === 'bookmarks'
                            ? 'bg-[#E8BC62]/20 text-[#FFE29E]'
                            : 'text-[#8F9BB3] hover:text-white'
                        } ${isHi ? 'font-devanagari' : ''}`
                  }
                >
                  {t('Saved Bookmarks', 'सुरक्षित बुकमार्क')} ({bookBookmarks.length})
                </button>
              </div>

              {/* Drawer Body */}
              <div className="flex-1 overflow-y-auto p-4 space-y-2">
                {tocTab === 'contents' ? (
                  <>
                    {/* Prologue / Frontispiece Item */}
                    <button
                      type="button"
                      onClick={() => navigateToChapter(-1, 0)}
                      className={
                        isLightPaper
                          ? `w-full rounded-xl border p-3.5 text-left transition-colors ${
                              chapterIndex === -1
                                ? 'border-[#154734] bg-[#ECF3F0] text-[#1C1B18]'
                                : 'border-[#E2D9C8] bg-[#F6F2E9] text-[#4E4940] hover:border-[#8A6529]/55'
                            }`
                          : `w-full rounded-xl border p-3.5 text-left transition-colors ${
                              chapterIndex === -1
                                ? 'border-[#E8BC62]/60 bg-[#E8BC62]/15 text-white'
                                : 'border-white/[0.07] bg-white/[0.02] text-[#C4CEDF] hover:border-white/20'
                            }`
                      }
                    >
                      <span
                        className={`font-mono text-[10px] uppercase tracking-wider ${
                          isLightPaper ? 'text-[#8A6529]' : 'text-[#E8BC62]'
                        }`}
                      >
                        {t('Frontispiece & Prologue', 'मुखपृष्ठ एवं प्रस्तावना')}
                      </span>
                      <p
                        className={`mt-1 text-sm font-semibold ${
                          isHi ? 'font-devanagari' : 'font-display'
                        }`}
                      >
                        {t(
                          'Book Introduction & Table of Contents',
                          'ग्रन्थ-प्रवेश एवं संपूर्ण अनुक्रमणिका'
                        )}
                      </p>
                    </button>

                    {/* Chapters List */}
                    {book.chapters.map((ch, idx) => {
                      const isCurrent = chapterIndex === idx;
                      const isDone = Boolean(completedChapters[ch.id]);
                      return (
                        <button
                          key={ch.id}
                          type="button"
                          onClick={() => navigateToChapter(idx, 0)}
                          className={
                            isLightPaper
                              ? `w-full rounded-xl border p-3.5 text-left transition-colors ${
                                  isCurrent
                                    ? 'border-[#154734] bg-[#ECF3F0] text-[#1C1B18]'
                                    : 'border-[#E2D9C8] bg-[#F6F2E9] text-[#4E4940] hover:border-[#8A6529]/55'
                                }`
                              : `w-full rounded-xl border p-3.5 text-left transition-colors ${
                                  isCurrent
                                    ? 'border-[#E8BC62]/60 bg-[#E8BC62]/15 text-white'
                                    : 'border-white/[0.07] bg-white/[0.02] text-[#C4CEDF] hover:border-white/20'
                                }`
                          }
                        >
                          <div className="flex items-center justify-between">
                            <span
                              className={`text-[11px] font-bold uppercase tracking-wider ${
                                isLightPaper ? 'text-[#8A6529]' : 'text-[#E8BC62]'
                              } ${isHi ? 'font-devanagari' : 'font-mono'}`}
                            >
                              {isHi
                                ? `अध्याय ${ch.numeralHi}`
                                : `Chapter ${ch.numeralRoman}`}
                            </span>
                            <div className="flex items-center gap-2">
                              <span
                                className={`font-mono text-[10px] ${
                                  isLightPaper ? 'text-[#6E6659]' : 'text-[#8F9BB3]'
                                }`}
                              >
                                ~{ch.estimatedWords.toLocaleString()}w
                              </span>
                              {isDone && (
                                <CheckCircle2
                                  className={`h-3.5 w-3.5 ${
                                    isLightPaper ? 'text-[#154734]' : 'text-[#10B981]'
                                  }`}
                                />
                              )}
                            </div>
                          </div>
                          <p
                            className={`mt-1 text-sm font-semibold leading-snug ${
                              isHi ? 'font-devanagari' : 'font-display'
                            }`}
                          >
                            {isHi ? ch.titleHi : ch.title}
                          </p>
                        </button>
                      );
                    })}
                  </>
                ) : bookBookmarks.length === 0 ? (
                  <div
                    className={`py-12 text-center text-xs ${
                      isLightPaper ? 'text-[#6E6659]' : 'text-[#8E9BB3]'
                    }`}
                  >
                    <Bookmark className="mx-auto mb-2 h-6 w-6 opacity-50" />
                    <p className={isHi ? 'font-devanagari text-sm' : ''}>
                      {t(
                        'No bookmarks saved in this volume yet.',
                        'इस पुस्तक में अभी कोई बुकमार्क सुरक्षित नहीं है।'
                      )}
                    </p>
                    <p className={`mt-1 opacity-75 ${isHi ? 'font-devanagari' : ''}`}>
                      {t(
                        'Tap the bookmark icon in the top bar or beside any section heading while reading.',
                        'पढ़ते समय शीर्ष पट्टी या किसी अनुभाग के पास बने बुकमार्क चिह्न को दबाएँ।'
                      )}
                    </p>
                  </div>
                ) : (
                  bookBookmarks.map((bm) => (
                    <div
                      key={bm.id}
                      className={`rounded-xl border p-3.5 ${
                        isLightPaper
                          ? 'border-[#E2D9C8] bg-[#F6F2E9]'
                          : 'border-white/10 bg-white/[0.03]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            navigateToChapter(bm.chapterIndex, bm.scrollPercent)
                          }
                          className={`text-left text-xs font-bold hover:underline ${
                            isLightPaper ? 'text-[#154734]' : 'text-[#E8BC62]'
                          }`}
                        >
                          {isHi ? bm.sectionHeadingHi : bm.sectionHeading}
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemovePassageBookmark(bm.id)}
                          aria-label="Remove bookmark"
                          className={
                            isLightPaper
                              ? 'text-[#6E6659] hover:text-[#1C1B18]'
                              : 'text-[#8E9BB3] hover:text-white'
                          }
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <p
                        onClick={() =>
                          navigateToChapter(bm.chapterIndex, bm.scrollPercent)
                        }
                        className={`mt-1.5 cursor-pointer line-clamp-2 text-xs ${
                          isLightPaper ? 'text-[#4E4940]' : 'text-[#CBD5E6]'
                        } ${isHi ? 'font-devanagari' : 'font-pothi-en italic'}`}
                      >
                        “{isHi ? bm.excerptHi : bm.excerpt}”
                      </p>
                    </div>
                  ))
                )}
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile Reader Appearance, Typography, Language & Audio Bottom Sheet */}
      <MobileBottomSheet
        isOpen={isAppearanceSheetOpen}
        onClose={() => setIsAppearanceSheetOpen(false)}
        title={t('Reader Display & Controls', 'पठन प्रारूप एवं सेटिंग्स')}
        subtitle={isHi ? book.titleHi : book.title}
        tone="gold"
      >
        <div className="space-y-5">
          {/* Paper Theme Switcher */}
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#9BA8BE]">
              {t('Page Paper Theme', 'पृष्ठ का रंग-प्रारूप')}
            </p>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleSetTheme('obsidian')}
                className={`flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-2xl border p-2 text-xs font-semibold ${
                  paperTheme === 'obsidian'
                    ? 'border-[#F2B84B] bg-[#0B0F1A] text-[#FFF8EC]'
                    : 'border-white/15 bg-[#0B0F1A]/80 text-[#A8B4C8]'
                }`}
              >
                <Moon className="h-4 w-4 text-[#F2B84B]" />
                <span>{t('Obsidian', 'रात्रि')}</span>
              </button>
              <button
                type="button"
                onClick={() => handleSetTheme('vellum')}
                className={`flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-2xl border p-2 text-xs font-semibold ${
                  paperTheme === 'vellum'
                    ? 'border-[#8C5615] ring-2 ring-[#8C5615] bg-[#F5EBD6] text-[#2B2116]'
                    : 'border-[#C9B38C]/50 bg-[#F5EBD6] text-[#5E3A0E]'
                }`}
              >
                <span className="font-serif text-sm font-bold">Aa</span>
                <span>{t('Sepia', 'भोजपत्र')}</span>
              </button>
              <button
                type="button"
                onClick={() => handleSetTheme('ivory')}
                className={`flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-2xl border p-2 text-xs font-semibold ${
                  paperTheme === 'ivory'
                    ? 'border-[#154734] ring-2 ring-[#154734] bg-[#FBF9F4] text-[#1C1B18]'
                    : 'border-[#D8CEBC] bg-[#FBF9F4] text-[#4E4940]'
                }`}
              >
                <Sun className="h-4 w-4 text-[#154734]" />
                <span>{t('Ivory', 'श्वेत')}</span>
              </button>
            </div>
          </div>

          {/* Font Scale */}
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#9BA8BE]">
              {t('Typography Size', 'अक्षर आकार')}
            </p>
            <div className="grid grid-cols-3 gap-2">
              {(['compact', 'comfortable', 'expansive'] as const).map((scale) => (
                <button
                  key={scale}
                  type="button"
                  onClick={() => {
                    setFontScale(scale);
                    try {
                      localStorage.setItem(FONT_SCALE_STORAGE_KEY, scale);
                    } catch {
                      // ignore
                    }
                  }}
                  className={`min-h-[44px] rounded-2xl border px-3 py-2 text-xs font-semibold transition-colors ${
                    fontScale === scale
                      ? isVedicModern
                        ? 'border-[#154734] bg-[#154734] text-[#FBF9F4]'
                        : 'border-[#F2B84B] bg-[#F2B84B] text-[#05070D]'
                      : isVedicModern
                        ? 'border-[#D8CEBC] bg-[#F3EDE0] text-[#1C1B18]'
                        : 'border-white/12 bg-white/[0.04] text-[#CBD5E1]'
                  }`}
                >
                  {scale === 'compact'
                    ? t('A- Compact', 'छोटा A-')
                    : scale === 'comfortable'
                      ? t('A Standard', 'मानक A')
                      : t('A+ Large', 'बड़ा A+')}
                </button>
              ))}
            </div>
          </div>

          {/* Language Switcher */}
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#9BA8BE]">
              {t('Reading Language', 'पठन भाषा')}
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  stop();
                  setLanguage('en');
                }}
                className={`min-h-[44px] rounded-2xl border px-4 py-2 text-sm font-semibold ${
                  language === 'en'
                    ? isVedicModern
                      ? 'border-[#8A6529] bg-[#8A6529] text-[#FBF9F4]'
                      : 'border-[#F2B84B] bg-[#F2B84B] text-[#05070D]'
                    : isVedicModern
                      ? 'border-[#D8CEBC] bg-[#F3EDE0] text-[#1C1B18]'
                      : 'border-white/12 bg-white/[0.04] text-[#CBD5E1]'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => {
                  stop();
                  setLanguage('hi');
                }}
                className={`min-h-[44px] rounded-2xl border px-4 py-2 font-devanagari text-sm font-semibold ${
                  language === 'hi'
                    ? isVedicModern
                      ? 'border-[#8A6529] bg-[#8A6529] text-[#FBF9F4]'
                      : 'border-[#F2B84B] bg-[#F2B84B] text-[#05070D]'
                    : isVedicModern
                      ? 'border-[#D8CEBC] bg-[#F3EDE0] text-[#1C1B18]'
                      : 'border-white/12 bg-white/[0.04] text-[#CBD5E1]'
                }`}
              >
                हिन्दी (Devanagari)
              </button>
            </div>
          </div>

          {/* Quick Actions: Audio + Chapter AI Plate */}
          <div className="grid grid-cols-1 gap-2 pt-1">
            {isSupported && (
              <button
                type="button"
                onClick={() => {
                  handleListenCurrentView();
                  setIsAppearanceSheetOpen(false);
                }}
                className={`flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl border px-4 py-2.5 text-sm font-semibold ${
                  isVedicModern
                    ? 'border-[#154734] bg-[#154734] text-[#FBF9F4]'
                    : 'border-[#F2B84B]/45 bg-[#F2B84B]/18 text-[#FFE29E]'
                }`}
              >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                <span>
                  {isPlaying
                    ? t('Pause Book Narration', 'वाचन रोकें')
                    : t('Listen to Current Section', 'इस भाग का सस्वर पाठ सुनें')}
                </span>
              </button>
            )}

            {activeChapter && (
              <button
                type="button"
                disabled={isSynthesizingPlate}
                onClick={() => {
                  handleSynthesizeChapterPlate();
                  setIsAppearanceSheetOpen(false);
                }}
                className={`flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl border px-4 py-2.5 text-sm font-semibold disabled:opacity-50 ${
                  isVedicModern
                    ? 'border-[#C9B38C] bg-[#F3EDE0] text-[#8A6529]'
                    : 'border-[#38D4FF]/35 bg-[#38D4FF]/12 text-[#C8F3FF]'
                }`}
              >
                <Wand2 className="h-4 w-4" />
                <span>
                  {isSynthesizingPlate
                    ? t('Generating AI Header...', 'AI चित्रण बन रहा है...')
                    : t('Regenerate Chapter AI Visual', 'अध्याय का नया AI चित्र बनाएँ')}
                </span>
              </button>
            )}
          </div>
        </div>
      </MobileBottomSheet>
    </motion.div>
  );
});
