import {useEffect, useMemo, useRef, useState} from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Columns2,
  Hand,
  Loader2,
  Pause,
  Play,
  RectangleVertical,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import {motion} from 'motion/react';
import {useLanguage} from '../context/LanguageContext';
import {useSacredTts, type TtsSpeed} from '../hooks/useSacredTts';
import type {ArchiveEntry, BookPageTheme, SacredVerse} from '../types/universe';
import {MantraDualReferenceMeta} from './MantraDualReferenceMeta';
import {MobileBottomSheet} from './MobileBottomSheet';
import {getResponsiveImageProps} from '../utils/responsiveImage';

interface SacredFolioReaderProps {
  entry: ArchiveEntry;
  onExitBookMode: () => void;
}

interface ThemeConfig {
  id: BookPageTheme;
  nameEn: string;
  nameHi: string;
  materialDescEn: string;
  materialDescHi: string;
  ambientBg: string;
  surfaceClass: string;
  stackClass: string;
  inkClass: string;
  mutedInkClass: string;
  accentClass: string;
  borderClass: string;
  innerBoxBg: string;
  titleFontClass: string;
  sanskritFontClass: string;
  latinFontClass: string;
  inkReliefClass: string;
  ribbonColor: string;
}

const THEMES: ThemeConfig[] = [
  {
    id: 'bhojpatra',
    nameEn: 'Bhojpatra (Birch Bark)',
    nameHi: 'भोजपत्र',
    materialDescEn: 'Himalayan Betula bark · Reed-pen Tiro Sanskrit script',
    materialDescHi: 'हिमालयी भोजवृक्ष छाल · सरकण्डे की कलम व सिन्दूरी हाशिया',
    ambientBg: 'bg-[#140D07]',
    surfaceClass: 'surface-bhojpatra',
    stackClass: 'book-codex-stack-light',
    inkClass: 'text-[#221307]',
    mutedInkClass: 'text-[#4A2E16]',
    accentClass: 'text-[#9B2219]',
    borderClass: 'border-[#8F281E]/40',
    innerBoxBg: 'bg-[#5A3212]/[0.065]',
    titleFontClass: 'font-bhojpatra-title',
    sanskritFontClass: 'font-bhojpatra-sa',
    latinFontClass: 'font-bhojpatra-en',
    inkReliefClass: '',
    ribbonColor: 'from-[#9B2219] to-[#68120B]',
  },
  {
    id: 'tamarapatra',
    nameEn: 'Tāmrapatra (Copper)',
    nameHi: 'ताम्रपत्र',
    materialDescEn: 'Hammered royal copper plate · Chiseled engraved Gotu & Cinzel',
    materialDescHi: 'ठोककर ढाला गया राजकीय ताम्रपत्र · छेनी से उत्कीर्ण अक्षर',
    ambientBg: 'bg-[#110A06]',
    surfaceClass: 'surface-tamarapatra',
    stackClass: 'book-codex-stack-copper',
    inkClass: 'text-[#1F0B02]',
    mutedInkClass: 'text-[#3A1706]',
    accentClass: 'text-[#4D1206]',
    borderClass: 'border-[#54220B]/45',
    innerBoxBg: 'bg-[#3D1605]/[0.08]',
    titleFontClass: 'font-tamrapatra-title',
    sanskritFontClass: 'font-tamrapatra-sa',
    latinFontClass: 'font-tamrapatra-en',
    inkReliefClass: 'ink-engraved-copper',
    ribbonColor: 'from-[#2A6F5A] to-[#174637]',
  },
  {
    id: 'pothi',
    nameEn: 'Maṭha Pothī',
    nameHi: 'मठ पोथी',
    materialDescEn: 'Turmeric rag-paper with scribe ruling lines · Hand-brushed Yatra script',
    materialDescHi: 'हल्दी-लेपित कागज़ व लाल रुली रेखाएँ · मठ पोथी हस्तलिपि',
    ambientBg: 'bg-[#190D08]',
    surfaceClass: 'surface-pothi',
    stackClass: 'book-codex-stack-light',
    inkClass: 'text-[#1B1209]',
    mutedInkClass: 'text-[#46301B]',
    accentClass: 'text-[#B82914]',
    borderClass: 'border-[#B82914]/45',
    innerBoxBg: 'bg-[#B82914]/[0.045]',
    titleFontClass: 'font-pothi-title',
    sanskritFontClass: 'font-pothi-sa',
    latinFontClass: 'font-pothi-en',
    inkReliefClass: '',
    ribbonColor: 'from-[#D94814] to-[#9A220A]',
  },
  {
    id: 'ashma',
    nameEn: 'Aśma Phalaka',
    nameHi: 'अश्म फलक',
    materialDescEn: 'Carved black granite sanctum slab · Molten gold-leaf inlaid script',
    materialDescHi: 'कृष्ण-पाषाण शिलाफलक · स्वर्णाक्षरों में उत्कीर्ण वैदिक मन्त्र',
    ambientBg: 'bg-[#04060B]',
    surfaceClass: 'surface-ashma',
    stackClass: 'book-codex-stack-dark',
    inkClass: 'text-[#F6EFE0]',
    mutedInkClass: 'text-[#C8BFA8]',
    accentClass: 'text-[#F2B84B]',
    borderClass: 'border-[#F2B84B]/38',
    innerBoxBg: 'bg-[#F2B84B]/[0.055]',
    titleFontClass: 'font-ashma-title',
    sanskritFontClass: 'font-ashma-sa',
    latinFontClass: 'font-ashma-en',
    inkReliefClass: 'ink-inlaid-gold',
    ribbonColor: 'from-[#F2B84B] to-[#B07A1A]',
  },
];

type A4PageSheet =
  | {
      id: string;
      pageNumber: number;
      shortLabel: string;
      kind: 'complete-verse';
      verse: SacredVerse;
      verseIndex: number;
    }
  | {
      id: string;
      pageNumber: number;
      shortLabel: string;
      kind: 'synthesis';
    }
  | {
      id: string;
      pageNumber: number;
      shortLabel: string;
      kind: 'dhyana';
    }
  | {
      id: string;
      pageNumber: number;
      shortLabel: string;
      kind: 'science-overview';
    }
  | {
      id: string;
      pageNumber: number;
      shortLabel: string;
      kind: 'science-essay';
      paragraphSlice?: [number, number];
    }
  | {
      id: string;
      pageNumber: number;
      shortLabel: string;
      kind: 'science-anchors';
    };

type TurningLeafState = {
  id: number;
  direction: 1 | -1;
  underLeftIndex: number;
  underRightIndex: number | null;
  leafFrontIndex: number;
  leafBackIndex: number | null;
  fromAngle: number;
  toAngle: number;
  isDual: boolean;
};

export function SacredFolioReader({
  entry,
  onExitBookMode,
}: SacredFolioReaderProps) {
  const {language, setLanguage, t} = useLanguage();
  const [selectedTheme, setSelectedTheme] = useState<BookPageTheme>(() =>
    entry.realm === 'science' ? 'ashma' : 'bhojpatra',
  );
  const [currentPageIndex, setCurrentPageIndex] = useState<number>(0);
  const [turningLeaf, setTurningLeaf] = useState<TurningLeafState | null>(null);
  const turnSeqRef = useRef<number>(0);
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'xlarge'>('normal');
  const [showPadapatha, setShowPadapatha] = useState(false);
  // Default to single true A4 portrait page so on both mobile and desktop it behaves like an A4 sheet; desktop users can optionally toggle 2-page A4 spread
  const [spreadMode, setSpreadMode] = useState<'single' | 'dual'>('single');
  const [swipeDeltaX, setSwipeDeltaX] = useState<number>(0);
  const [isSwiping, setIsSwiping] = useState<boolean>(false);
  const swipeRafRef = useRef<number>(0);
  const pendingSwipeDxRef = useRef<number>(0);
  const [isMobileFolioSheetOpen, setIsMobileFolioSheetOpen] = useState<boolean>(false);

  const touchStartRef = useRef<{
    x: number;
    y: number;
    time: number;
    lockedAxis: 'x' | 'y' | null;
  } | null>(null);

  const {
    isLoading,
    isPlaying,
    isPaused,
    activeSegment,
    voiceError,
    canRetryWithDevice,
    speed,
    setSpeed,
    speak,
    playWithDeviceVoice,
    pause,
    resume,
    stop,
  } = useSacredTts();

  const isVanmaya = entry.realm === 'vanmaya';
  const hasPadapatha = useMemo(
    () =>
      isVanmaya &&
      Boolean(entry.verses?.some((v) => Boolean((v.padapatha || v.anvayaHi)?.trim()))),
    [isVanmaya, entry]
  );
  const theme = THEMES.find((th) => th.id === selectedTheme) || THEMES[0];

  useEffect(() => {
    setCurrentPageIndex(0);
    setTurningLeaf(null);
    stop();
  }, [entry.id, stop]);

  // Build bite-sized A4 sheets strictly pure to the entry's realm (1 complete mantra per single page)
  const a4Pages: A4PageSheet[] = useMemo(() => {
    const sheets: A4PageSheet[] = [];
    if (isVanmaya) {
      if (entry.verses && entry.verses.length > 0) {
        entry.verses.forEach((v, idx) => {
          const isSamaveda = Boolean(v.samavedaRef || v.rigvedaSourceRef);
          const refLabel = isSamaveda
            ? language === 'hi'
              ? v.verseNumber
              : `SV ${idx + 1}`
            : v.verseNumber;
          sheets.push({
            id: `${v.id}-complete`,
            pageNumber: sheets.length + 1,
            shortLabel:
              language === 'hi'
                ? `पृष्ठ ${sheets.length + 1} · ${refLabel}`
                : `Page ${sheets.length + 1} · ${refLabel}`,
            kind: 'complete-verse',
            verse: v,
            verseIndex: idx,
          });
        });
      } else if ('sanskritDevanagari' in entry) {
        const fallbackVerse: SacredVerse = {
          id: `${entry.id}-v1`,
          verseNumber: 'मूल मन्त्र १',
          sanskritDevanagari: entry.sanskritDevanagari,
          sanskritTransliteration: entry.sanskritTransliteration,
          translation: entry.translation,
          translationHi: entry.translationHi,
        };
        sheets.push({
          id: 'fallback-complete',
          pageNumber: 1,
          shortLabel:
            language === 'hi' ? 'पृष्ठ १ · मूल मन्त्र' : 'Page 1 · Mūla Mantra',
          kind: 'complete-verse',
          verse: fallbackVerse,
          verseIndex: 0,
        });
      }

      sheets.push({
        id: `${entry.id}-synthesis`,
        pageNumber: sheets.length + 1,
        shortLabel:
          language === 'hi'
            ? `पृष्ठ ${sheets.length + 1} · तत्त्व मीमांसा`
            : `Page ${sheets.length + 1} · Exposition`,
        kind: 'synthesis',
      });

      sheets.push({
        id: `${entry.id}-dhyana`,
        pageNumber: sheets.length + 1,
        shortLabel:
          language === 'hi'
            ? `पृष्ठ ${sheets.length + 1} · ध्यान व उपसंहार`
            : `Page ${sheets.length + 1} · Contemplation`,
        kind: 'dhyana',
      });
    } else {
      sheets.push({
        id: `${entry.id}-overview`,
        pageNumber: 1,
        shortLabel:
          language === 'hi'
            ? 'पृष्ठ 1 · सिद्धान्त व अवलोकन'
            : 'Page 1 · Principle & Observation',
        kind: 'science-overview',
      });

      const allEssayParas =
        language === 'hi' && entry.essayHi && entry.essayHi.length > 0
          ? entry.essayHi
          : entry.essay;

      // Group into sheets of 2 paragraphs each for comfortable A4 reading
      const parasPerSheet = 2;
      const totalEssaySheets = Math.max(1, Math.ceil(allEssayParas.length / parasPerSheet));

      for (let sIdx = 0; sIdx < totalEssaySheets; sIdx++) {
        const startP = sIdx * parasPerSheet;
        const endP = Math.min(allEssayParas.length, startP + parasPerSheet);
        const pNum = sheets.length + 1;
        sheets.push({
          id: `${entry.id}-essay-${sIdx + 1}`,
          pageNumber: pNum,
          shortLabel:
            language === 'hi'
              ? `पृष्ठ ${pNum} · विवेचन भाग ${sIdx + 1}`
              : `Page ${pNum} · Analysis Part ${sIdx + 1}`,
          kind: 'science-essay',
          paragraphSlice: [startP, endP],
        });
      }

      sheets.push({
        id: `${entry.id}-anchors`,
        pageNumber: sheets.length + 1,
        shortLabel:
          language === 'hi'
            ? `पृष्ठ ${sheets.length + 1} · प्रायोगिक आधार व सीमा`
            : `Page ${sheets.length + 1} · Anchors & Frontier`,
        kind: 'science-anchors',
      });
    }

    return sheets;
  }, [entry, isVanmaya, language]);

  const totalPages = a4Pages.length;
  const stepSize = spreadMode === 'dual' ? 2 : 1;
  const activeSheet = a4Pages[currentPageIndex] || a4Pages[0];

  // Compact Sūkta / Section jump entries for massive texts (e.g. Ṛgveda Maṇḍala 1 · 4,014 pages)
  const sectionJumpTargets = useMemo(() => {
    if (totalPages <= 400) return [];
    const seen = new Set<string>();
    const targets: {pageIndex: number; label: string}[] = [];
    a4Pages.forEach((sheet, idx) => {
      if (sheet.kind === 'complete-verse') {
        const secKey = sheet.verse.section || 'मुख्य पाठ';
        if (!seen.has(secKey)) {
          seen.add(secKey);
          targets.push({
            pageIndex: idx,
            label:
              language === 'hi'
                ? `${sheet.verse.section || secKey} (पृष्ठ ${sheet.pageNumber})`
                : `${sheet.verse.sectionEn || secKey} (p. ${sheet.pageNumber})`,
          });
        }
      } else if (sheet.kind === 'synthesis' || sheet.kind === 'dhyana') {
        targets.push({pageIndex: idx, label: sheet.shortLabel});
      }
    });
    return targets;
  }, [a4Pages, totalPages, language]);

  const activeSectionJumpValue = useMemo(() => {
    if (sectionJumpTargets.length === 0) return 0;
    let best = sectionJumpTargets[0].pageIndex;
    for (const target of sectionJumpTargets) {
      if (target.pageIndex <= currentPageIndex) {
        best = target.pageIndex;
      } else {
        break;
      }
    }
    return best;
  }, [sectionJumpTargets, currentPageIndex]);

  // Find current verse for TTS playback
  const activeVerseForTts: SacredVerse | null =
    activeSheet.kind === 'complete-verse'
      ? activeSheet.verse
      : isVanmaya && entry.verses && entry.verses.length > 0
        ? entry.verses[0]
        : null;

  const navigateToPage = (targetIndex: number, startAngleOverride?: number) => {
    const rawClamped = Math.max(0, Math.min(totalPages - 1, targetIndex));
    const clamped =
      spreadMode === 'dual' ? rawClamped - (rawClamped % 2) : rawClamped;
    if (clamped === currentPageIndex) return;

    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      try {
        navigator.vibrate(14);
      } catch {
        // Ignore vibration permission errors
      }
    }

    const dir: 1 | -1 = clamped > currentPageIndex ? 1 : -1;
    const prevIdx = currentPageIndex;
    const seq = ++turnSeqRef.current;

    if (spreadMode === 'dual') {
      if (dir === 1) {
        setTurningLeaf({
          id: seq,
          direction: 1,
          underLeftIndex: prevIdx,
          underRightIndex: clamped + 1 < totalPages ? clamped + 1 : null,
          leafFrontIndex: prevIdx + 1 < totalPages ? prevIdx + 1 : prevIdx,
          leafBackIndex: clamped,
          fromAngle: startAngleOverride ?? 0,
          toAngle: -180,
          isDual: true,
        });
      } else {
        setTurningLeaf({
          id: seq,
          direction: -1,
          underLeftIndex: clamped,
          underRightIndex: prevIdx + 1 < totalPages ? prevIdx + 1 : null,
          leafFrontIndex: prevIdx,
          leafBackIndex: clamped + 1 < totalPages ? clamped + 1 : null,
          fromAngle: startAngleOverride ?? 0,
          toAngle: 180,
          isDual: true,
        });
      }
    } else {
      if (dir === 1) {
        setTurningLeaf({
          id: seq,
          direction: 1,
          underLeftIndex: clamped,
          underRightIndex: null,
          leafFrontIndex: prevIdx,
          leafBackIndex: null,
          fromAngle: startAngleOverride ?? 0,
          toAngle: -124,
          isDual: false,
        });
      } else {
        setTurningLeaf({
          id: seq,
          direction: -1,
          underLeftIndex: prevIdx,
          underRightIndex: null,
          leafFrontIndex: clamped,
          leafBackIndex: null,
          fromAngle: startAngleOverride ?? -118,
          toAngle: 0,
          isDual: false,
        });
      }
    }

    setCurrentPageIndex(clamped);
  };

  // Mobile Touch Swipe Sensor Handlers (rAF-coalesced for 120/240Hz touch sampling)
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    if (swipeRafRef.current) {
      window.cancelAnimationFrame(swipeRafRef.current);
      swipeRafRef.current = 0;
    }
    const touch = e.touches[0];
    touchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
      time: performance.now(),
      lockedAxis: null,
    };
    pendingSwipeDxRef.current = 0;
    setSwipeDeltaX(0);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current || e.touches.length !== 1) return;
    const touch = e.touches[0];
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;

    if (!touchStartRef.current.lockedAxis) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      touchStartRef.current.lockedAxis =
        Math.abs(dx) >= Math.abs(dy) * 0.95 ? 'x' : 'y';
    }

    if (touchStartRef.current.lockedAxis === 'x') {
      const atFirstAndPullingRight = currentPageIndex === 0 && dx > 0;
      const atLastAndPullingLeft =
        currentPageIndex >= totalPages - stepSize && dx < 0;
      const damping = atFirstAndPullingRight || atLastAndPullingLeft ? 0.22 : 0.85;
      pendingSwipeDxRef.current = Math.max(-185, Math.min(185, dx * damping));
      if (!swipeRafRef.current) {
        swipeRafRef.current = window.requestAnimationFrame(() => {
          swipeRafRef.current = 0;
          setIsSwiping(true);
          setSwipeDeltaX(pendingSwipeDxRef.current);
        });
      }
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (swipeRafRef.current) {
      window.cancelAnimationFrame(swipeRafRef.current);
      swipeRafRef.current = 0;
    }
    if (!touchStartRef.current) return;
    const start = touchStartRef.current;
    const touch = e.changedTouches[0];
    const latestSwipeDx = pendingSwipeDxRef.current || swipeDeltaX;
    const dx = touch ? touch.clientX - start.x : latestSwipeDx;
    const dy = touch ? touch.clientY - start.y : 0;
    const elapsed = Math.max(1, performance.now() - start.time);
    const velocityX = dx / elapsed;

    const isHorizontalGesture =
      start.lockedAxis === 'x' || Math.abs(dx) > Math.abs(dy);

    const dragProgress = Math.min(1, Math.abs(latestSwipeDx) / 180);

    if (isHorizontalGesture) {
      if (
        (dx < -36 || velocityX < -0.25) &&
        currentPageIndex < totalPages - stepSize
      ) {
        const resumeAngle =
          spreadMode === 'dual' ? -dragProgress * 135 : -dragProgress * 105;
        navigateToPage(currentPageIndex + stepSize, resumeAngle);
      } else if ((dx > 36 || velocityX > 0.25) && currentPageIndex > 0) {
        const resumeAngle =
          spreadMode === 'dual' ? dragProgress * 135 : -112 + dragProgress * 112;
        navigateToPage(currentPageIndex - stepSize, resumeAngle);
      } else if (Math.abs(latestSwipeDx) > 10) {
        // Gentle spring-back animation if drag didn't pass threshold
        const seq = ++turnSeqRef.current;
        if (latestSwipeDx < 0 && currentPageIndex < totalPages - stepSize) {
          setTurningLeaf({
            id: seq,
            direction: -1,
            underLeftIndex:
              spreadMode === 'dual' ? currentPageIndex : currentPageIndex + 1,
            underRightIndex:
              spreadMode === 'dual' && currentPageIndex + 1 < totalPages
                ? currentPageIndex + 1
                : null,
            leafFrontIndex:
              spreadMode === 'dual'
                ? Math.min(totalPages - 1, currentPageIndex + 1)
                : currentPageIndex,
            leafBackIndex: null,
            fromAngle:
              spreadMode === 'dual' ? -dragProgress * 135 : -dragProgress * 105,
            toAngle: 0,
            isDual: spreadMode === 'dual',
          });
        } else if (latestSwipeDx > 0 && currentPageIndex > 0) {
          setTurningLeaf({
            id: seq,
            direction: 1,
            underLeftIndex: currentPageIndex,
            underRightIndex:
              spreadMode === 'dual' && currentPageIndex + 1 < totalPages
                ? currentPageIndex + 1
                : null,
            leafFrontIndex:
              spreadMode === 'dual'
                ? currentPageIndex
                : currentPageIndex - 1,
            leafBackIndex: null,
            fromAngle:
              spreadMode === 'dual'
                ? dragProgress * 135
                : -112 + dragProgress * 112,
            toAngle: spreadMode === 'dual' ? 0 : -118,
            isDual: spreadMode === 'dual',
          });
        }
      }
    }

    touchStartRef.current = null;
    pendingSwipeDxRef.current = 0;
    setIsSwiping(false);
    setSwipeDeltaX(0);
  };

  useEffect(() => {
    return () => {
      if (swipeRafRef.current) {
        window.cancelAnimationFrame(swipeRafRef.current);
        swipeRafRef.current = 0;
      }
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        navigateToPage(currentPageIndex + stepSize);
      } else if (e.key === 'ArrowLeft') {
        navigateToPage(currentPageIndex - stepSize);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentPageIndex, totalPages, stepSize]);

  // A4-Fitted Fluid Typography Scale so content fits cleanly inside the A4 sheet without overflowing
  const fontScaleClasses = {
    normal: {
      devanagari:
        'text-[15px] xs:text-[17px] sm:text-[21px] leading-[1.68] sm:leading-[1.78]',
      translit: 'text-[11.5px] xs:text-xs sm:text-sm leading-[1.55]',
      prose: 'text-[12.5px] xs:text-[13.5px] sm:text-[15px] leading-[1.65]',
    },
    large: {
      devanagari:
        'text-[17px] xs:text-[19px] sm:text-[24px] leading-[1.72] sm:leading-[1.82]',
      translit: 'text-xs xs:text-[13px] sm:text-base leading-[1.6]',
      prose: 'text-[13.5px] xs:text-[14.5px] sm:text-[16.5px] leading-[1.7]',
    },
    xlarge: {
      devanagari:
        'text-[19px] xs:text-[21px] sm:text-[28px] leading-[1.75] sm:leading-[1.85]',
      translit: 'text-[13px] xs:text-sm sm:text-lg leading-[1.65]',
      prose: 'text-[14.5px] xs:text-[16px] sm:text-[18.5px] leading-[1.75]',
    },
  }[fontSize];

  const handlePlaySanskrit = () => {
    if (activeVerseForTts) {
      speak(activeVerseForTts.sanskritDevanagari, 'sa', 'sanskrit');
    } else if (isVanmaya && 'sanskritDevanagari' in entry) {
      speak(entry.sanskritDevanagari, 'sa', 'sanskrit');
    }
  };

  const handlePlayHindi = () => {
    if (isVanmaya) {
      if (activeVerseForTts) {
        if (activeVerseForTts.hindiStatus === 'unresolved' || !activeVerseForTts.translationHi) {
          speak(
            'इस मन्त्र का प्रामाणिक हिन्दी अर्थ सत्यापनाधीन है।',
            'hi',
            'hindi'
          );
          return;
        }
        speak(
          `${activeVerseForTts.translationHi}। ${activeVerseForTts.commentaryHi || ''}`,
          'hi',
          'hindi'
        );
      } else if ('translationHi' in entry) {
        speak(entry.translationHi, 'hi', 'hindi');
      }
      return;
    }

    if (entry.realm === 'science') {
      if (activeSheet.kind === 'science-essay') {
        const allParagraphs =
          entry.essayHi && entry.essayHi.length > 0 ? entry.essayHi : entry.essay;
        const paragraphs = activeSheet.paragraphSlice
          ? allParagraphs.slice(activeSheet.paragraphSlice[0], activeSheet.paragraphSlice[1])
          : allParagraphs;
        speak(paragraphs.join('। '), 'hi', 'hindi');
      } else if (activeSheet.kind === 'science-anchors') {
        const anchorsList =
          entry.anchorsHi && entry.anchorsHi.length > 0
            ? entry.anchorsHi
            : entry.anchors;
        const anchorText = anchorsList
          .map((a) => `${a.label}: ${a.value}। ${a.note}`)
          .join('। ');
        const frontier = entry.researchHorizonHi || entry.researchHorizon;
        speak(`${anchorText}। सक्रिय अनुसंधान सीमा: ${frontier}`, 'hi', 'hindi');
      } else {
        const title = entry.titleHi || entry.title;
        const principle = entry.primaryPrincipleHi || entry.primaryPrinciple;
        const obs = entry.keyObservationHi || entry.keyObservation;
        speak(`${title}। ${principle}। ${obs}`, 'hi', 'hindi');
      }
    }
  };

  const handlePlayEnglish = () => {
    if (isVanmaya) {
      if (activeVerseForTts) {
        speak(activeVerseForTts.translation, 'en', 'english');
      } else if ('translation' in entry) {
        speak(entry.translation, 'en', 'english');
      }
      return;
    }

    if (entry.realm === 'science') {
      if (activeSheet.kind === 'science-essay') {
        const paragraphs = activeSheet.paragraphSlice
          ? entry.essay.slice(activeSheet.paragraphSlice[0], activeSheet.paragraphSlice[1])
          : entry.essay;
        speak(paragraphs.join(' '), 'en', 'english');
      } else if (activeSheet.kind === 'science-anchors') {
        const anchorText = entry.anchors
          .map((a) => `${a.label}: ${a.value}. ${a.note}`)
          .join(' ');
        speak(
          `${anchorText} Active research frontier: ${entry.researchHorizon}`,
          'en',
          'english'
        );
      } else {
        speak(
          `${entry.title}. ${entry.primaryPrinciple}. ${entry.keyObservation}`,
          'en',
          'english'
        );
      }
    }
  };

  const handlePlayFullParayana = () => {
    if (isVanmaya) {
      if (entry.verses && entry.verses.length > 0) {
        // For huge collections like Ṛgveda Maṇḍala 1 (2,006 mantras), recite the active Sūkta cleanly
        const targetList =
          entry.verses.length > 50 && activeVerseForTts?.section
            ? entry.verses.filter((v) => v.section === activeVerseForTts.section)
            : entry.verses;
        const fullText = targetList
          .map((v) =>
            v.hindiStatus === 'unresolved' || !v.translationHi
              ? `${v.verseNumber}। ${v.sanskritDevanagari}।`
              : `${v.verseNumber}। ${v.sanskritDevanagari}। हिन्दी भावार्थ: ${v.translationHi}।`
          )
          .join(' ');
        speak(fullText, 'hi', 'sanskrit');
      } else {
        handlePlaySanskrit();
      }
      return;
    }

    if (entry.realm === 'science') {
      if (language === 'hi') {
        const title = entry.titleHi || entry.title;
        const principle = entry.primaryPrincipleHi || entry.primaryPrinciple;
        const obs = entry.keyObservationHi || entry.keyObservation;
        const essayText = (
          entry.essayHi && entry.essayHi.length > 0 ? entry.essayHi : entry.essay
        ).join('। ');
        const frontier = entry.researchHorizonHi || entry.researchHorizon;
        speak(
          `${title}। ${principle}। ${obs}। ${essayText}। ${frontier}`,
          'hi',
          'hindi'
        );
      } else {
        speak(
          `${entry.title}. ${entry.primaryPrinciple}. ${entry.keyObservation} ${entry.essay.join(' ')} ${entry.researchHorizon}`,
          'en',
          'english'
        );
      }
    }
  };

  const speeds: TtsSpeed[] = [0.8, 1.0, 1.2];

  // Helper to render a single A4 Page Sheet content
  const renderA4SheetBody = (sheet: A4PageSheet) => {
    if (sheet.kind === 'complete-verse') {
      const {verse} = sheet;
      return (
        <div className="flex h-full flex-col justify-between text-xs sm:text-sm">
          {/* Top Colophon */}
          <div className={`border-b ${theme.borderClass} pb-1.5 text-[10px] sm:pb-2 sm:text-[11px]`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              {verse.samavedaRef || verse.rigvedaSourceRef ? (
                <span className={`font-devanagari font-semibold tracking-wide ${theme.mutedInkClass}`}>
                  <span className={`mr-1.5 font-mono font-bold tabular-nums ${theme.accentClass}`}>
                    {sheet.verseIndex + 1}.
                  </span>
                  {language === 'hi'
                    ? verse.section || verse.verseNumber
                    : verse.sectionEn || verse.section || verse.verseNumber}
                </span>
              ) : (
                <span className={`font-devanagari font-bold tracking-wide ${theme.accentClass}`}>
                  ॥ {verse.verseNumber} ॥
                </span>
              )}
              <span className={`font-mono tabular-nums font-semibold ${theme.mutedInkClass}`}>
                {t(`Page ${sheet.pageNumber}`, `पृष्ठ ${sheet.pageNumber}`)}
              </span>
            </div>
            <MantraDualReferenceMeta
              verse={verse}
              language={language}
              variant="folio"
              folioTheme={theme}
            />
          </div>

          {/* Center Content Block - Clean Manuscript Folio Layout without Nested Boxes */}
          <div className="mx-auto my-auto flex w-full max-w-[56ch] flex-col justify-center space-y-3 py-2 sm:space-y-4">
            {/* Sanskrit Mūla Mantra */}
            <div className="text-center">
              <p
                className={`font-bold whitespace-pre-line tracking-wide ${theme.sanskritFontClass} ${fontScaleClasses.devanagari} ${theme.inkClass} ${theme.inkReliefClass}`}
              >
                {verse.sanskritDevanagari}
              </p>
              {verse.sanskritTransliteration && (
                <p
                  className={`mt-2.5 whitespace-pre-line italic ${theme.latinFontClass} ${fontScaleClasses.translit} ${theme.mutedInkClass}`}
                >
                  {verse.sanskritTransliteration}
                </p>
              )}
            </div>

            {/* Toggleable Padapāṭha (Word-by-Word Analysis) */}
            {showPadapatha && (verse.padapatha || verse.anvayaHi || verse.padapathaStatus === 'unresolved') && (
              <section
                aria-label={t('Padapāṭha word-by-word text', 'पदपाठ')}
                className={`border-t ${theme.borderClass} pt-2.5 sm:pt-3 text-left`}
              >
                <p
                  className={`font-devanagari text-[10.5px] font-semibold tracking-wide sm:text-xs ${theme.accentClass}`}
                >
                  {language === 'hi' ? 'पदपाठ' : 'Padapāṭha'}
                </p>
                {verse.padapathaStatus === 'unresolved' ? (
                  <p className={`mt-1 font-devanagari text-xs italic ${theme.mutedInkClass}`}>
                    {language === 'hi'
                      ? 'असत्यापित / सत्यापनाधीन (Unresolved — अनुमानित पाठ नहीं जोड़ा गया है।)'
                      : 'Unresolved — pending verified source confirmation (no guessed text inserted).'}
                  </p>
                ) : (
                  <p
                    className={`mt-1 whitespace-pre-line ${theme.sanskritFontClass} ${fontScaleClasses.prose} ${theme.inkClass} ${theme.inkReliefClass}`}
                  >
                    {verse.padapatha || verse.anvayaHi}
                  </p>
                )}
              </section>
            )}

            {/* Clean Hairline Divider + Authentic Arth */}
            <div className={`border-t ${theme.borderClass} pt-3 sm:pt-4 text-left`}>
              <p
                className={`font-devanagari text-[10.5px] font-semibold tracking-wide sm:text-xs ${theme.accentClass}`}
              >
                {language === 'hi' ? 'भावार्थ' : 'Meaning'}
              </p>
              {verse.hindiStatus === 'unresolved' ? (
                <div className="mt-1.5 space-y-2">
                  <p className={`font-devanagari text-xs sm:text-sm italic ${theme.mutedInkClass}`}>
                    {language === 'hi'
                      ? 'हिन्दी अर्थ: असत्यापित / सत्यापनाधीन (Unresolved) — इस मन्त्र का प्रामाणिक मुद्रित हिन्दी पाठ स्पष्ट रूप से सत्यापित नहीं हो सका; अनुमानित अर्थ नहीं जोड़ा गया है।'
                      : 'Hindi meaning: Unresolved — verified primary printed Hindi text could not be confirmed without ambiguity for this mantra (no guessed translation inserted).'}
                  </p>
                  {verse.translation && (
                    <p className={`${theme.latinFontClass} text-xs sm:text-sm leading-relaxed ${theme.inkClass}`}>
                      <span className={`mr-1 font-sans text-[10px] font-semibold uppercase tracking-wide ${theme.accentClass}`}>
                        {language === 'hi' ? 'अंग्रेज़ी संदर्भ:' : 'English Reference:'}
                      </span>
                      {verse.translation}
                    </p>
                  )}
                </div>
              ) : (
                <>
                  <p
                    className={`mt-1.5 ${
                      language === 'hi' ? theme.sanskritFontClass : theme.latinFontClass
                    } ${fontScaleClasses.prose} ${theme.inkClass} ${theme.inkReliefClass}`}
                  >
                    {language === 'hi'
                      ? verse.translationHi || verse.translation
                      : verse.translation || verse.translationHi}
                  </p>
                  {verse.hindiSource && (
                    <p className={`mt-1.5 font-devanagari text-[10px] sm:text-[11px] ${theme.mutedInkClass}`}>
                      {language === 'hi' ? 'स्रोत: ' : 'Source: '}
                      {verse.hindiSource}
                    </p>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Bottom Colophon */}
          <div
            className={`flex items-center justify-between border-t ${theme.borderClass} pt-1.5 text-[10px] sm:pt-2 sm:text-[11px] ${theme.mutedInkClass}`}
          >
            <span className="max-w-[60%] truncate font-devanagari">
              {isVanmaya ? (language === 'hi' ? entry.granthHi : entry.granth) : ''}
            </span>
            <span className={`font-devanagari font-semibold ${theme.accentClass}`}>
              {t('Swipe for Next →', 'अग्रिम पृष्ठ →')}
            </span>
          </div>
        </div>
      );
    }

    if (sheet.kind === 'synthesis') {
      return (
        <div className="flex h-full flex-col justify-between">
          <div
            className={`flex items-center justify-between border-b ${theme.borderClass} pb-1.5 text-[10px] sm:pb-2 sm:text-xs`}
          >
            <span className={`font-devanagari font-bold tracking-wider ${theme.accentClass}`}>
              ॥ दार्शनिक तत्त्व-मीमांसा ॥
            </span>
            <span className={`font-mono font-semibold ${theme.mutedInkClass}`}>
              {t(`A4 Page ${sheet.pageNumber}`, `पृष्ठ ${sheet.pageNumber}`)}
            </span>
          </div>

          <div className="my-auto space-y-2.5 py-1 sm:space-y-4">
            <h2
              className={`text-center text-lg font-bold sm:text-2xl ${theme.titleFontClass} ${theme.inkClass} ${theme.inkReliefClass}`}
            >
              {t('Core Principle & Philosophical Exposition', 'मूल सिद्धान्त एवं शास्त्रीय विवेचन')}
            </h2>

            {isVanmaya && (
              <div
                className={`rounded-xl border-2 ${theme.borderClass} ${theme.innerBoxBg} px-3.5 py-2.5 sm:px-5 sm:py-3.5`}
              >
                <p className={`text-[10px] font-bold uppercase tracking-wider ${theme.accentClass}`}>
                  {t('Foundational Principle', 'केन्द्रीय दार्शनिक सूत्र')}
                </p>
                <p
                  className={`mt-0.5 text-base font-bold sm:text-xl ${theme.titleFontClass} ${theme.inkClass}`}
                >
                  {language === 'hi' && entry.keyTermHi ? entry.keyTermHi : entry.keyTerm}
                </p>
                <p
                  className={`mt-1 ${theme.sanskritFontClass} ${fontScaleClasses.prose} ${theme.inkClass}`}
                >
                  {language === 'hi' ? entry.keyTermMeaningHi : entry.keyTermMeaning}
                </p>
              </div>
            )}

            <div
              className={`space-y-2 ${theme.sanskritFontClass} ${fontScaleClasses.prose} ${theme.inkClass}`}
            >
              {(language === 'hi' && entry.essayHi ? entry.essayHi : entry.essay).map(
                (paragraph, idx) => (
                  <p key={idx} className="line-clamp-5 sm:line-clamp-none">
                    {paragraph}
                  </p>
                )
              )}
            </div>
          </div>

          <div
            className={`flex items-center justify-between border-t ${theme.borderClass} pt-1.5 text-[10px] sm:pt-2 sm:text-[11px] ${theme.mutedInkClass}`}
          >
            <span className="font-devanagari">॥ तत्त्व-विवेक प्रकरणम् ॥</span>
            <span className="font-mono">
              {sheet.pageNumber} / {totalPages}
            </span>
          </div>
        </div>
      );
    }

    if (sheet.kind === 'science-overview' && entry.realm === 'science') {
      const disciplineText =
        language === 'hi' && entry.disciplineHi
          ? entry.disciplineHi
          : entry.discipline;
      const titleText =
        language === 'hi' && entry.titleHi ? entry.titleHi : entry.title;
      const principleText =
        language === 'hi' && entry.primaryPrincipleHi
          ? entry.primaryPrincipleHi
          : entry.primaryPrinciple;
      const metricLabelText =
        language === 'hi' && entry.metricLabelHi
          ? entry.metricLabelHi
          : entry.metricLabel;
      const observationText =
        language === 'hi' && entry.keyObservationHi
          ? entry.keyObservationHi
          : entry.keyObservation;

      return (
        <div className="flex h-full flex-col justify-between">
          <div
            className={`flex items-center justify-between border-b ${theme.borderClass} pb-1.5 text-[10px] sm:pb-2 sm:text-xs`}
          >
            <span className={`font-mono font-bold tracking-wider uppercase ${theme.accentClass}`}>
              {t('Empirical Study Folio', 'वैज्ञानिक अध्ययन पृष्ठ')} · {entry.indexLabel}
            </span>
            <span className={`font-mono font-semibold ${theme.mutedInkClass}`}>
              {t(`A4 Page ${sheet.pageNumber}`, `पृष्ठ ${sheet.pageNumber}`)}
            </span>
          </div>

          <div className="my-auto flex flex-col justify-center space-y-3 py-1 sm:space-y-4">
            <div className="text-center">
              <p
                className={`font-mono text-[10px] uppercase tracking-[0.16em] sm:text-xs ${theme.mutedInkClass}`}
              >
                {disciplineText}
              </p>
              <h1
                className={`mt-1 text-lg font-bold xs:text-xl sm:text-2xl ${theme.titleFontClass} ${theme.inkClass} ${theme.inkReliefClass}`}
              >
                {titleText}
              </h1>
              <p
                className={`mt-1.5 inline-block border-y ${theme.borderClass} px-3 py-0.5 text-[11px] font-bold sm:text-xs ${theme.accentClass}`}
              >
                {principleText}
              </p>
            </div>

            <div
              className={`rounded-xl border-2 ${theme.borderClass} ${theme.innerBoxBg} px-3.5 py-3 sm:rounded-2xl sm:px-5 sm:py-4`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span
                  className={`text-[10.5px] font-bold uppercase tracking-wider sm:text-xs ${theme.accentClass}`}
                >
                  {metricLabelText}
                </span>
                <span
                  className={`font-mono text-lg font-bold tabular-nums sm:text-2xl ${theme.inkClass}`}
                >
                  {entry.metricValue}
                </span>
              </div>
              <p
                className={`mt-2.5 border-t ${theme.borderClass} pt-2.5 ${
                  language === 'hi' ? theme.sanskritFontClass : theme.latinFontClass
                } ${fontScaleClasses.prose} ${theme.inkClass}`}
              >
                {observationText}
              </p>

              {entry.verifiedSource && (
                <p className={`mt-2 border-t ${theme.borderClass} pt-1.5 text-[9.5px] leading-tight sm:text-[10px] ${theme.mutedInkClass}`}>
                  <strong className={theme.accentClass}>
                    {t('Verified Academic Sources: ', 'प्रमाणित वैज्ञानिक शोध: ')}
                  </strong>
                  {language === 'hi' && entry.verifiedSourceHi
                    ? entry.verifiedSourceHi
                    : entry.verifiedSource}
                </p>
              )}
            </div>
          </div>

          <div
            className={`flex items-center justify-between border-t ${theme.borderClass} pt-1.5 text-[10px] sm:pt-2 sm:text-[11px] ${theme.mutedInkClass}`}
          >
            <span className="truncate max-w-[65%] font-mono">
              {language === 'hi' && entry.categoryLabelHi
                ? entry.categoryLabelHi
                : entry.categoryLabel}
            </span>
            <span className={`font-semibold ${theme.accentClass}`}>
              {t('Swipe Left for Analysis →', 'विवेचन हेतु बाएँ स्वाइप करें →')}
            </span>
          </div>
        </div>
      );
    }

    if (sheet.kind === 'science-essay' && entry.realm === 'science') {
      const allParagraphs =
        language === 'hi' && entry.essayHi && entry.essayHi.length > 0
          ? entry.essayHi
          : entry.essay;
      const paragraphs = sheet.paragraphSlice
        ? allParagraphs.slice(sheet.paragraphSlice[0], sheet.paragraphSlice[1])
        : allParagraphs;

      return (
        <div className="flex h-full flex-col justify-between">
          <div
            className={`flex items-center justify-between border-b ${theme.borderClass} pb-1.5 text-[10px] sm:pb-2 sm:text-xs`}
          >
            <span className={`font-mono font-bold tracking-wider uppercase ${theme.accentClass}`}>
              {t('Empirical Analysis', 'वैज्ञानिक विवेचन')}
            </span>
            <span className={`font-mono font-semibold ${theme.mutedInkClass}`}>
              {t(`A4 Page ${sheet.pageNumber}`, `पृष्ठ ${sheet.pageNumber}`)}
            </span>
          </div>

          <div className="my-auto space-y-3 py-1 sm:space-y-4">
            <h2
              className={`text-center text-sm font-bold xs:text-base sm:text-lg ${theme.titleFontClass} ${theme.inkClass} ${theme.inkReliefClass}`}
            >
              {language === 'hi' && entry.titleHi ? entry.titleHi : entry.title}
            </h2>

            <div
              className={`space-y-3 leading-relaxed text-justify ${
                language === 'hi' ? theme.sanskritFontClass : theme.latinFontClass
              } ${fontScaleClasses.prose} ${theme.inkClass}`}
            >
              {paragraphs.map((paragraph, idx) => (
                <p key={idx} className="leading-relaxed indent-3 sm:indent-4">{paragraph}</p>
              ))}
            </div>
          </div>

          <div
            className={`flex items-center justify-between border-t ${theme.borderClass} pt-1.5 text-[10px] sm:pt-2 sm:text-[11px] ${theme.mutedInkClass}`}
          >
            <span className="truncate max-w-[65%] font-mono">
              {language === 'hi' && entry.disciplineHi
                ? entry.disciplineHi
                : entry.discipline}
            </span>
            <span className="font-mono">
              {sheet.pageNumber} / {totalPages}
            </span>
          </div>
        </div>
      );
    }

    if (sheet.kind === 'science-anchors' && entry.realm === 'science') {
      const anchorsList =
        language === 'hi' && entry.anchorsHi && entry.anchorsHi.length > 0
          ? entry.anchorsHi
          : entry.anchors;
      const frontierText =
        language === 'hi' && entry.researchHorizonHi
          ? entry.researchHorizonHi
          : entry.researchHorizon;

      return (
        <div className="flex h-full flex-col justify-between">
          <div
            className={`flex items-center justify-between border-b ${theme.borderClass} pb-1.5 text-[10px] sm:pb-2 sm:text-xs`}
          >
            <span className={`font-mono font-bold tracking-wider uppercase ${theme.accentClass}`}>
              {t('Experimental Anchors & Frontier', 'प्रायोगिक आधार एवं शोध सीमा')}
            </span>
            <span className={`font-mono font-semibold ${theme.mutedInkClass}`}>
              {t(`A4 Page ${sheet.pageNumber}`, `पृष्ठ ${sheet.pageNumber}`)}
            </span>
          </div>

          <div className="my-auto space-y-2.5 py-1 sm:space-y-3.5">
            <div className="space-y-2">
              {anchorsList.map((anchor) => (
                <div
                  key={anchor.label}
                  className={`rounded-xl border ${theme.borderClass} ${theme.innerBoxBg} px-3 py-2 sm:px-4 sm:py-2.5`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className={`text-[10.5px] font-bold sm:text-xs ${theme.accentClass}`}>
                      {anchor.label}
                    </span>
                    <span className={`font-mono text-xs font-bold tabular-nums sm:text-sm ${theme.inkClass}`}>
                      {anchor.value}
                    </span>
                  </div>
                  <p
                    className={`mt-1 ${
                      language === 'hi' ? theme.sanskritFontClass : theme.latinFontClass
                    } text-xs leading-relaxed sm:text-[13.5px] ${theme.mutedInkClass}`}
                  >
                    {anchor.note}
                  </p>
                </div>
              ))}
            </div>

            <div
              className={`rounded-xl border-2 ${theme.borderClass} ${theme.innerBoxBg} px-3.5 py-2.5 sm:px-4 sm:py-3.5`}
            >
              <p className={`text-[10.5px] font-bold uppercase tracking-wider sm:text-xs ${theme.accentClass}`}>
                {t('Active Research Frontier', 'सक्रिय अनुसंधान सीमा')}
              </p>
              <p
                className={`mt-1 ${
                  language === 'hi' ? theme.sanskritFontClass : theme.latinFontClass
                } ${fontScaleClasses.prose} ${theme.inkClass}`}
              >
                {frontierText}
              </p>
            </div>
          </div>

          <div
            className={`flex items-center justify-between border-t ${theme.borderClass} pt-1.5 text-[10px] sm:pt-2 sm:text-[11px] ${theme.mutedInkClass}`}
          >
            <span className="font-mono">
              {t('Empirical Science Archive', 'शुद्ध विज्ञान संग्रह')}
            </span>
            <span className="font-mono">
              {sheet.pageNumber} / {totalPages}
            </span>
          </div>
        </div>
      );
    }

    // sheet.kind === 'dhyana' (Vāṇmaya only)
    return (
      <div className="flex h-full flex-col justify-between">
        <div
          className={`flex items-center justify-between border-b ${theme.borderClass} pb-1.5 text-[10px] sm:pb-2 sm:text-xs`}
        >
          <span className={`font-devanagari font-bold tracking-wider ${theme.accentClass}`}>
            ॥ ध्यान-निर्देश एवं उपसंहार ॥
          </span>
          <span className={`font-mono font-semibold ${theme.mutedInkClass}`}>
            {t(`A4 Page ${sheet.pageNumber}`, `पृष्ठ ${sheet.pageNumber}`)}
          </span>
        </div>

        <div className="my-auto space-y-3 py-1 sm:space-y-5">
          {isVanmaya && (
            <div
              className={`rounded-2xl border-2 ${theme.borderClass} ${theme.innerBoxBg} p-4 text-center sm:p-6`}
            >
              <p
                className={`font-devanagari text-[11px] font-bold uppercase tracking-widest sm:text-xs ${theme.accentClass}`}
              >
                ॥ प्रत्यक्ष ध्यान विधि · Direct Contemplative Practice ॥
              </p>
              <p
                className={`mt-2.5 ${theme.sanskritFontClass} text-base italic leading-relaxed sm:text-xl ${theme.inkClass} ${theme.inkReliefClass}`}
              >
                “{language === 'hi' ? entry.contemplationHi : entry.contemplation}”
              </p>
            </div>
          )}

          {isVanmaya && (
            <div
              className={`rounded-xl border ${theme.borderClass} ${theme.innerBoxBg} p-3.5 sm:p-4`}
            >
              <p
                className={`font-devanagari text-[10.5px] font-bold tracking-wider sm:text-xs ${theme.accentClass}`}
              >
                ॥ प्रमुख दार्शनिक सूत्र (Key Philosophical Threads) ॥
              </p>
              <div className="mt-2 space-y-1.5">
                {(language === 'hi' && entry.conceptsHi ? entry.conceptsHi : entry.concepts)
                  .slice(0, 3)
                  .map((c) => (
                    <div key={c.name} className="text-xs sm:text-sm">
                      <span className={`font-bold ${theme.inkClass}`}>{c.name}: </span>
                      <span className={theme.mutedInkClass}>{c.gloss}</span>
                    </div>
                  ))}
              </div>
            </div>
          )}

          <div className="text-center">
            <p className={`font-devanagari text-xs font-bold tracking-widest sm:text-sm ${theme.accentClass}`}>
              ॥ इति श्री {language === 'hi' && isVanmaya ? entry.titleHi : entry.title} सम्पूर्णम् ॥
            </p>
          </div>
        </div>

        <div
          className={`flex items-center justify-between border-t ${theme.borderClass} pt-1.5 text-[10px] sm:pt-2 sm:text-[11px] ${theme.mutedInkClass}`}
        >
          <span className="font-devanagari">॥ ॐ शान्तिः शान्तिः शान्तिः ॥</span>
          <span className="font-mono">
            {sheet.pageNumber} / {totalPages}
          </span>
        </div>
      </div>
    );
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex h-[100dvh] w-full flex-col overflow-hidden ${theme.ambientBg} transition-colors duration-700`}
    >
      {/* Ambient Drifting Topic AI Artwork behind Book Mode Folio */}
      {entry.imageUrl ? (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <motion.div
            key={entry.imageUrl}
            initial={{opacity: 0}}
            animate={{opacity: 0.36}}
            transition={{duration: 0.75, ease: 'easeOut'}}
            className="absolute inset-0"
          >
            <img
              {...getResponsiveImageProps(entry.imageUrl, '100vw')}
              alt=""
              decoding="async"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover animate-camera-drift"
            />
          </motion.div>
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at 50% 50%, rgba(5, 7, 13, 0.36) 0%, rgba(5, 7, 13, 0.78) 100%)',
            }}
          />
        </div>
      ) : null}

      {/* Mobile Material 3 Top Sanctum Bar (< sm) */}
      <header className="relative z-40 flex min-h-[calc(3.5rem+var(--safe-top))] shrink-0 items-center justify-between gap-2 border-b border-white/[0.12] bg-[#070910]/[0.97] px-2 pt-[var(--safe-top)] sm:hidden">
        <button
          type="button"
          onClick={onExitBookMode}
          aria-label={t('Exit Book Mode', 'पुस्तक मोड बन्द करें')}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#FFF8EC] transition-colors active:bg-white/10"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>

        <div className="min-w-0 flex-1 text-left">
          <p className="truncate font-display text-sm font-bold text-[#FFF8EC]">
            {language === 'hi' && entry.titleHi ? entry.titleHi : entry.title}
          </p>
          <p className="truncate text-[11px] text-[#F2B84B]">
            {language === 'hi' ? theme.nameHi : theme.nameEn}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={() => {
              if (isLoading) stop();
              else if (isPlaying) pause();
              else if (isPaused) resume();
              else if (isVanmaya) handlePlaySanskrit();
              else handlePlayEnglish();
            }}
            aria-label={isPlaying ? t('Pause narration', 'वाचन रोकें') : t('Listen', 'सुनें')}
            className={`flex h-10 items-center gap-1.5 rounded-full border px-3 text-xs font-semibold ${
              isPlaying || isLoading
                ? 'border-[#F2B84B] bg-[#F2B84B] text-[#110D05]'
                : 'border-[#F2B84B]/40 bg-[#F2B84B]/14 text-[#FFE39F]'
            }`}
          >
            {isLoading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : isPlaying ? (
              <Pause className="h-3.5 w-3.5" />
            ) : (
              <Volume2 className="h-3.5 w-3.5" />
            )}
            <span>{isPlaying ? t('Pause', 'रोकें') : t('Listen', 'सुनें')}</span>
          </button>

          <button
            type="button"
            onClick={() => setIsMobileFolioSheetOpen(true)}
            aria-label={t('Folio Settings', 'पाण्डुलिपि सेटिंग्स')}
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#E2E8F0] transition-colors active:bg-white/10"
          >
            <SlidersHorizontal className="h-[18px] w-[18px]" />
          </button>
        </div>
      </header>

      {/* Compact Top Sanctum Deck (Desktop sm:+) */}
      <header className="relative z-40 hidden sm:flex shrink-0 flex-wrap items-center justify-between gap-1.5 border-b border-white/[0.12] bg-[#070910]/88 px-5 pt-[calc(0.5rem+var(--safe-top))] pb-2 backdrop-blur-xl">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onExitBookMode}
            className="inline-flex min-h-[34px] items-center gap-1 rounded-xl border border-white/[0.18] bg-white/[0.06] px-2.5 py-1 text-xs font-semibold text-[#FFF8EC] transition-colors hover:bg-white/[0.14]"
          >
            <X className="h-3.5 w-3.5" />
            <span>{t('Exit', 'बन्द करें')}</span>
          </button>

          {/* 4 Physical Substrate Theme Selector */}
          <div className="flex items-center gap-0.5 rounded-xl border border-white/[0.14] bg-white/[0.04] p-0.5">
            {THEMES.map((th) => (
              <button
                key={th.id}
                type="button"
                onClick={() => setSelectedTheme(th.id)}
                title={
                  language === 'hi'
                    ? `${th.nameHi} — ${th.materialDescHi}`
                    : `${th.nameEn} — ${th.materialDescEn}`
                }
                className={`min-h-[28px] rounded-lg px-2 py-0.5 text-[11px] font-semibold transition-all sm:px-2.5 sm:text-xs ${
                  selectedTheme === th.id
                    ? 'bg-[#F2B84B] text-[#110D05] shadow-[0_0_12px_rgba(242,184,75,0.45)]'
                    : 'text-[#A8B5C9] hover:text-[#FFF8EC]'
                }`}
              >
                {language === 'hi' ? th.nameHi : th.nameEn.split(' ')[0]}
              </button>
            ))}
          </div>

          {/* Chamber Folio Hindi / English Language Selector */}
          <div className="flex items-center gap-0.5 rounded-xl border border-[#F2B84B]/35 bg-[#120D07]/90 p-0.5 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setLanguage('hi')}
              className={`min-h-[28px] rounded-lg px-2 sm:px-2.5 py-0.5 font-devanagari text-[11px] font-semibold transition-all ${
                language === 'hi'
                  ? 'bg-[#F2B84B] text-[#110D05] shadow-[0_0_10px_rgba(242,184,75,0.4)]'
                  : 'text-[#D5C088] hover:text-[#FFF8EC]'
              }`}
            >
              हिन्दी
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`min-h-[28px] rounded-lg px-2 sm:px-2.5 py-0.5 font-sans text-[11px] font-semibold transition-all ${
                language === 'en'
                  ? 'bg-[#F2B84B] text-[#110D05] shadow-[0_0_10px_rgba(242,184,75,0.4)]'
                  : 'text-[#D5C088] hover:text-[#FFF8EC]'
              }`}
            >
              EN
            </button>
          </div>
        </div>

        {/* Right Controls: TTS Audio Triggers, A4 Spread Toggle & Font Scale */}
        <div className="flex items-center gap-1.5">
          {/* Compact Natural TTS Controls */}
          <div className="flex items-center gap-1 rounded-xl border border-[#F2B84B]/35 bg-[#0E1320]/90 p-0.5">
            {isVanmaya ? (
              <>
                <button
                  type="button"
                  onClick={handlePlaySanskrit}
                  className={`inline-flex min-h-[28px] items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-semibold transition-all ${
                    activeSegment === 'sanskrit' && isPlaying
                      ? 'bg-[#F2B84B] text-[#120D04]'
                      : 'text-[#FFE099] hover:bg-[#F2B84B]/20'
                  }`}
                  title={t('Recite Sanskrit Mantra', 'मूल संस्कृत पाठ सुनें')}
                >
                  <Volume2 className="h-3 w-3" />
                  <span>{t('Mantra', 'मन्त्र')}</span>
                </button>

                <button
                  type="button"
                  onClick={handlePlayHindi}
                  className={`inline-flex min-h-[28px] items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-semibold transition-all ${
                    activeSegment === 'hindi' && isPlaying
                      ? 'bg-[#F2B84B] text-[#120D04]'
                      : 'text-[#F3EDDF] hover:bg-white/10'
                  }`}
                  title={t('Listen to Hindi Meaning', 'हिन्दी भावार्थ सुनें')}
                >
                  <Play className="h-2.5 w-2.5" />
                  <span>{t('Hindi', 'अर्थ')}</span>
                </button>

                <button
                  type="button"
                  onClick={handlePlayFullParayana}
                  className="hidden sm:inline-flex min-h-[28px] items-center gap-1 rounded-lg bg-[#F2B84B]/18 px-2 py-0.5 text-[11px] font-bold text-[#FFE39F] hover:bg-[#F2B84B]/30"
                  title={t('Continuous Full Granth Recitation', 'सम्पूर्ण ग्रन्थ का अखण्ड पारायण')}
                >
                  <Sparkles className="h-2.5 w-2.5" />
                  <span>{t('Pārāyaṇa', 'अखण्ड पाठ')}</span>
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handlePlayEnglish}
                  className={`inline-flex min-h-[28px] items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-semibold transition-all ${
                    activeSegment === 'english' && isPlaying
                      ? 'bg-[#38D4FF] text-[#05121F]'
                      : 'text-[#C8F2FF] hover:bg-[#38D4FF]/20'
                  }`}
                  title={t('Listen in English', 'अंग्रेज़ी में सुनें')}
                >
                  <Volume2 className="h-3 w-3" />
                  <span>EN</span>
                </button>

                <button
                  type="button"
                  onClick={handlePlayHindi}
                  className={`inline-flex min-h-[28px] items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-semibold transition-all ${
                    activeSegment === 'hindi' && isPlaying
                      ? 'bg-[#38D4FF] text-[#05121F]'
                      : 'text-[#F3EDDF] hover:bg-white/10'
                  }`}
                  title={t('Listen in Hindi', 'हिन्दी में सुनें')}
                >
                  <Play className="h-2.5 w-2.5" />
                  <span>{t('Hindi', 'हिन्दी')}</span>
                </button>

                <button
                  type="button"
                  onClick={handlePlayFullParayana}
                  className="hidden sm:inline-flex min-h-[28px] items-center gap-1 rounded-lg bg-[#38D4FF]/18 px-2 py-0.5 text-[11px] font-bold text-[#C8F2FF] hover:bg-[#38D4FF]/30"
                  title={t('Listen to Full Study', 'सम्पूर्ण अध्ययन सुनें')}
                >
                  <Sparkles className="h-2.5 w-2.5" />
                  <span>{t('Full Brief', 'सम्पूर्ण पाठ')}</span>
                </button>
              </>
            )}

            {isLoading && (
              <span className="inline-flex items-center gap-1 px-1.5 text-[10px] font-semibold text-[#FFE099]">
                <Loader2 className="h-3 w-3 animate-spin" />
              </span>
            )}

            {(isLoading || isPlaying || isPaused) && (
              <>
                {!isLoading && (
                  <button
                    type="button"
                    onClick={isPaused ? resume : pause}
                    aria-label={
                      isPaused ? t('Resume audio', 'वाचन जारी रखें') : t('Pause audio', 'वाचन रोकें')
                    }
                    className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/15 text-[#FFF8EC]"
                  >
                    {isPaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
                  </button>
                )}
                <button
                  type="button"
                  onClick={stop}
                  aria-label={t('Stop audio', 'वाचन बन्द करें')}
                  title={t('Stop audio', 'वाचन बन्द करें')}
                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-red-400/30 text-red-300 hover:bg-red-500/15"
                >
                  <RotateCcw className="h-3 w-3" />
                </button>
              </>
            )}

            {/* Speed cycle button */}
            <button
              type="button"
              onClick={() => {
                const nextIdx = (speeds.indexOf(speed) + 1) % speeds.length;
                setSpeed(speeds[nextIdx]);
              }}
              className="rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#F2B84B] hover:bg-white/10"
              title={t('Change recitation speed', 'वाचन गति बदलें')}
            >
              {speed}x
            </button>
          </div>

          {/* Single A4 Sheet vs 2-Page A4 Spread Toggle (Desktop) */}
          <div className="hidden items-center gap-0.5 rounded-xl border border-white/[0.14] bg-white/[0.04] p-0.5 lg:flex">
            <button
              type="button"
              onClick={() => setSpreadMode('single')}
              className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold ${
                spreadMode === 'single'
                  ? 'bg-white/20 text-white'
                  : 'text-[#9AA8BE] hover:text-white'
              }`}
              title="Single A4 Portrait Sheet"
            >
              <RectangleVertical className="h-3 w-3" />
              <span>A4</span>
            </button>
            <button
              type="button"
              onClick={() => {
                // Align to even index for 2-page spread
                if (currentPageIndex % 2 === 1) {
                  setCurrentPageIndex(currentPageIndex - 1);
                }
                setSpreadMode('dual');
              }}
              className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold ${
                spreadMode === 'dual'
                  ? 'bg-white/20 text-white'
                  : 'text-[#9AA8BE] hover:text-white'
              }`}
              title="Dual A4 Open Book Spread"
            >
              <Columns2 className="h-3 w-3" />
              <span>2×A4</span>
            </button>
          </div>

          {/* Padapāṭha Toggle (for texts containing anvayaHi) */}
          {hasPadapatha && (
            <button
              type="button"
              onClick={() => setShowPadapatha((prev) => !prev)}
              aria-pressed={showPadapatha}
              aria-label={t(
                'Toggle Padapāṭha (word-by-word Vedic text)',
                'पदपाठ (पद-विभाग) दिखाएँ / छुपाएँ'
              )}
              title={t(
                'Toggle Padapāṭha (word-by-word Vedic text)',
                'पदपाठ (पद-विभाग) दिखाएँ / छुपाएँ'
              )}
              className={`min-h-[30px] whitespace-nowrap rounded-xl border px-2 py-0.5 text-[11px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#F2B84B] ${
                showPadapatha
                  ? 'border-[#F2B84B]/55 bg-[#F2B84B]/20 text-[#FFE39F]'
                  : 'border-white/[0.14] bg-white/[0.04] text-[#CBD5E1] hover:text-white'
              }`}
            >
              {t('Padapāṭha', 'पदपाठ')}
            </button>
          )}

          {/* Font Scale Selector */}
          <div className="flex items-center gap-0.5 rounded-xl border border-white/[0.14] bg-white/[0.04] p-0.5 text-[11px] font-semibold text-[#CBD5E1]">
            {(['normal', 'large', 'xlarge'] as const).map((sz, i) => (
              <button
                key={sz}
                type="button"
                onClick={() => setFontSize(sz)}
                className={`min-h-[28px] rounded-lg px-1.5 py-0.5 ${
                  fontSize === sz ? 'bg-white/20 font-bold text-white' : 'hover:text-white'
                }`}
              >
                {i === 0 ? 'A' : i === 1 ? 'A+' : 'A++'}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Compact Top Sanctum Deck (Never pushes A4 page off screen) */}
      {voiceError && (
        <div className="relative z-30 flex flex-wrap items-center justify-between gap-2 border-b border-amber-400/25 bg-amber-950/75 px-3 py-1.5 text-[11px] text-amber-100 sm:px-5">
          <span className="min-w-0 flex-1">{voiceError}</span>
          {canRetryWithDevice && (
            <button
              type="button"
              onClick={playWithDeviceVoice}
              className="shrink-0 rounded-lg border border-amber-300/35 bg-amber-400/20 px-2.5 py-0.5 font-semibold text-amber-50 hover:bg-amber-400/30"
            >
              {t('Use Device Voice', 'डिवाइस वाणी चलाएँ')}
            </button>
          )}
        </div>
      )}

      {/* ====================================================================
          VIEWPORT-FITTED A4 BOOK STAGE (NO VERTICAL PAGE SCROLLING)
          ==================================================================== */}
      <main
        style={{perspective: '2000px', touchAction: 'none'}}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        className="relative z-10 flex min-h-0 flex-1 flex-col items-center justify-center overflow-hidden px-3 py-2 select-none sm:px-6 sm:py-4"
      >
        {/* Subtle Top Swipe Gesture Status Line */}
        <div className="mb-1.5 flex w-full max-w-[480px] shrink-0 items-center justify-between px-1 text-[10.5px] text-[#C8D4E6] lg:max-w-[920px]">
          <span className="inline-flex items-center gap-1.5 font-devanagari">
            <Hand className="h-3 w-3 text-[#F2B84B]" />
            {isSwiping
              ? swipeDeltaX < -15
                ? t('Release for Next A4 Page →', 'अगला A4 पृष्ठ पलटने हेतु छोड़ें →')
                : swipeDeltaX > 15
                  ? t('← Release for Previous A4 Page', '← पिछला A4 पृष्ठ पलटने हेतु छोड़ें')
                  : t('Turning A4 page...', 'A4 पृष्ठ पलटा जा रहा है...')
              : t(
                  'A4 Book Page · Swipe Left / Right anywhere to flip page',
                  'A4 पुस्तक पृष्ठ · पन्ना पलटने के लिए बाएँ या दाएँ स्वाइप करें'
                )}
          </span>
          <span className="font-mono font-bold text-[#F2B84B]">
            {t(
              `Page ${currentPageIndex + 1} / ${totalPages}`,
              `पृष्ठ ${currentPageIndex + 1} / ${totalPages}`
            )}
          </span>
        </div>

        {/* Fixed A4 Proportion Physical Book Stage */}
        <div
          className={`relative flex min-h-0 w-full flex-1 items-center justify-center ${
            spreadMode === 'dual' ? 'max-w-[980px]' : 'max-w-[475px]'
          }`}
        >
          {/* Hanging Silk Bookmark Ribbon under the A4 Book */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute -bottom-1 left-1/2 z-0 h-10 w-5 -translate-x-1/2 bg-gradient-to-b ${theme.ribbonColor} shadow-[0_8px_16px_rgba(0,0,0,0.75)]`}
            style={{
              clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%)',
            }}
          />

          {/* Outer Physical Book Frame & Thickness Stack */}
          <div
            style={{
              aspectRatio: spreadMode === 'dual' ? '1.414 / 1' : '1 / 1.414',
              perspective: '2400px',
            }}
            className={`relative z-10 flex h-full max-h-full w-auto max-w-full flex-col justify-between overflow-visible rounded-xl sm:rounded-2xl ${theme.surfaceClass} ${theme.stackClass}`}
          >
            {/* Theme-Specific Physical Material Details on Base Book */}
            {selectedTheme === 'bhojpatra' && (
              <>
                <div
                  aria-hidden="true"
                  className="lenticels-bhojpatra pointer-events-none absolute inset-0 rounded-xl opacity-85 sm:rounded-2xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-3 left-2.5 w-1 border-r border-l border-[#9B2219]/45 sm:left-4"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-3 right-2.5 w-1 border-r border-l border-[#9B2219]/45 sm:right-4"
                />
              </>
            )}

            {selectedTheme === 'tamarapatra' && (
              <>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2.5 left-2.5 h-3 w-3 rounded-full border border-[#3B1404] bg-gradient-to-br from-[#FAD3A8] via-[#B86E38] to-[#4A1C07] shadow"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2.5 right-2.5 h-3 w-3 rounded-full border border-[#3B1404] bg-gradient-to-br from-[#FAD3A8] via-[#B86E38] to-[#4A1C07] shadow"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2.5 left-2.5 h-3 w-3 rounded-full border border-[#3B1404] bg-gradient-to-br from-[#FAD3A8] via-[#B86E38] to-[#4A1C07] shadow"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2.5 bottom-2.5 h-3 w-3 rounded-full border border-[#3B1404] bg-gradient-to-br from-[#FAD3A8] via-[#B86E38] to-[#4A1C07] shadow"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2 rounded-lg border-2 border-[#4A1C07]/45"
                />
              </>
            )}

            {selectedTheme === 'pothi' && (
              <>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-1.5 rounded-xl border-2 border-[#B82914]/45"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 rounded-lg border border-[#D97706]/35"
                />
              </>
            )}

            {selectedTheme === 'ashma' && (
              <>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2 rounded-xl border border-[#F2B84B]/35"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3.5 rounded-lg border border-[#F2B84B]/15"
                />
              </>
            )}

            {/* ============================================================
                PHYSICAL 2-LAYER PAGE AREA (UNDERLYING BASE + 3D TURNING LEAF)
                ============================================================ */}
            {(() => {
              const liveSwipingLeft =
                isSwiping &&
                swipeDeltaX < -4 &&
                currentPageIndex < totalPages - stepSize;
              const liveSwipingRight =
                isSwiping && swipeDeltaX > 4 && currentPageIndex > 0;
              const dragProgress = Math.min(1, Math.abs(swipeDeltaX) / 180);

              // Determine what sits on the Stationary Underlying Page(s)
              const baseLeftIndex = turningLeaf
                ? turningLeaf.underLeftIndex
                : liveSwipingLeft && spreadMode === 'single'
                  ? currentPageIndex + 1
                  : liveSwipingRight && spreadMode === 'dual'
                    ? Math.max(0, currentPageIndex - 2)
                    : currentPageIndex;

              const baseRightIndex = turningLeaf
                ? turningLeaf.underRightIndex
                : liveSwipingLeft && spreadMode === 'dual'
                  ? currentPageIndex + 3 < totalPages
                    ? currentPageIndex + 3
                    : null
                  : spreadMode === 'dual' && currentPageIndex + 1 < totalPages
                    ? currentPageIndex + 1
                    : null;

              const baseLeftSheet = a4Pages[baseLeftIndex] || activeSheet;
              const baseRightSheet =
                baseRightIndex !== null ? a4Pages[baseRightIndex] || null : null;

              // Calculate active turning leaf parameters (either from animated turn or live finger drag)
              const hasActiveDragLeaf = !turningLeaf && (liveSwipingLeft || liveSwipingRight);
              const dragIsDual = spreadMode === 'dual';
              const dragDirection: 1 | -1 = liveSwipingLeft ? 1 : -1;
              const dragAngle = liveSwipingLeft
                ? dragIsDual
                  ? -dragProgress * 135
                  : -dragProgress * 105
                : dragIsDual
                  ? dragProgress * 135
                  : -112 + dragProgress * 112;

              const dragFrontIdx = liveSwipingLeft
                ? dragIsDual
                  ? Math.min(totalPages - 1, currentPageIndex + 1)
                  : currentPageIndex
                : dragIsDual
                  ? currentPageIndex
                  : Math.max(0, currentPageIndex - 1);

              const dragBackIdx =
                dragIsDual && liveSwipingLeft
                  ? currentPageIndex + 2 < totalPages
                    ? currentPageIndex + 2
                    : null
                  : dragIsDual && liveSwipingRight
                    ? Math.max(0, currentPageIndex - 1)
                    : null;

              const leafActive = turningLeaf || hasActiveDragLeaf;

              return (
                <div
                  style={{perspective: '2400px', transformStyle: 'preserve-3d'}}
                  className="relative min-h-0 flex-1 overflow-visible"
                >
                  {/* LAYER 1: Stationary Base Page(s) Revealed Underneath */}
                  {spreadMode === 'dual' ? (
                    <div className="relative grid h-full min-h-0 grid-cols-2 overflow-hidden rounded-t-xl sm:rounded-t-2xl">
                      {/* 3D Central Book Spine Crease */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-1/2 z-20 w-10 -translate-x-1/2"
                        style={{
                          background:
                            selectedTheme === 'ashma'
                              ? 'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.65) 38%, rgba(242,184,75,0.22) 50%, rgba(0,0,0,0.75) 62%, transparent 100%)'
                              : 'linear-gradient(90deg, transparent 0%, rgba(45,20,5,0.18) 32%, rgba(25,10,2,0.42) 50%, rgba(45,20,5,0.22) 68%, transparent 100%)',
                        }}
                      />
                      <div className="min-h-0 overflow-y-auto p-5 pr-7">
                        {renderA4SheetBody(baseLeftSheet)}
                      </div>
                      <div className="min-h-0 overflow-y-auto p-5 pl-7">
                        {baseRightSheet ? renderA4SheetBody(baseRightSheet) : null}
                      </div>
                    </div>
                  ) : (
                    <div className="relative h-full min-h-0 overflow-y-auto px-4 pt-3.5 pb-2 sm:px-7 sm:pt-5 sm:pb-3">
                      {renderA4SheetBody(baseLeftSheet)}
                    </div>
                  )}

                  {/* Soft Spine Cast Shadow on Underlying Sheet while Page Turns */}
                  {leafActive && (
                    <motion.div
                      key={turningLeaf ? `shadow-${turningLeaf.id}` : 'drag-shadow'}
                      aria-hidden="true"
                      initial={{
                        opacity:
                          turningLeaf?.direction === 1 ? 0.85 : 0.2,
                      }}
                      animate={{
                        opacity: hasActiveDragLeaf
                          ? liveSwipingLeft
                            ? Math.max(0.08, 0.85 - dragProgress * 0.75)
                            : Math.min(0.8, dragProgress * 0.75)
                          : turningLeaf?.direction === 1
                            ? 0
                            : 0.75,
                      }}
                      transition={
                        hasActiveDragLeaf
                          ? {duration: 0}
                          : {duration: 0.42, ease: [0.22, 1, 0.36, 1]}
                      }
                      className="pointer-events-none absolute inset-0 z-20 rounded-t-xl sm:rounded-t-2xl"
                      style={{
                        background:
                          spreadMode === 'dual'
                            ? 'linear-gradient(90deg, transparent 30%, rgba(0,0,0,0.28) 50%, transparent 72%)'
                            : 'linear-gradient(90deg, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0.16) 42%, transparent 82%)',
                      }}
                    />
                  )}

                  {/* LAYER 2: Physical 3D Turning Page Leaf */}
                  {turningLeaf ? (
                    <motion.div
                      key={`turning-leaf-${turningLeaf.id}`}
                      initial={{rotateY: turningLeaf.fromAngle, opacity: 1}}
                      animate={{
                        rotateY: turningLeaf.toAngle,
                        opacity: turningLeaf.isDual
                          ? 1
                          : turningLeaf.direction === 1
                            ? [1, 1, 1, 0]
                            : 1,
                      }}
                      transition={{
                        rotateY: {
                          duration: 0.48,
                          ease: [0.22, 1, 0.36, 1],
                        },
                        opacity: {
                          duration: 0.48,
                          times: [0, 0.65, 0.88, 1],
                        },
                      }}
                      onAnimationComplete={() => {
                        setTurningLeaf((curr) =>
                          curr && curr.id === turningLeaf.id ? null : curr
                        );
                      }}
                      style={{
                        transformStyle: 'preserve-3d',
                        transformOrigin: turningLeaf.isDual
                          ? turningLeaf.direction === 1
                            ? 'left center'
                            : 'right center'
                          : 'left center',
                        willChange: 'transform, opacity',
                      }}
                      className={`pointer-events-none absolute inset-y-0 z-30 ${
                        turningLeaf.isDual
                          ? turningLeaf.direction === 1
                            ? 'left-1/2 w-1/2'
                            : 'left-0 w-1/2'
                          : 'inset-x-0'
                      }`}
                    >
                      {/* Front Face of Turning Leaf */}
                      <div
                        style={{backfaceVisibility: 'hidden'}}
                        className={`absolute inset-0 overflow-hidden ${
                          turningLeaf.isDual
                            ? turningLeaf.direction === 1
                              ? 'rounded-tr-xl sm:rounded-tr-2xl p-5 pl-7'
                              : 'rounded-tl-xl sm:rounded-tl-2xl p-5 pr-7'
                            : 'rounded-t-xl sm:rounded-t-2xl px-4 pt-3.5 pb-2 sm:px-7 sm:pt-5 sm:pb-3'
                        } ${theme.surfaceClass} shadow-[0_14px_38px_rgba(0,0,0,0.48)]`}
                      >
                        {a4Pages[turningLeaf.leafFrontIndex]
                          ? renderA4SheetBody(a4Pages[turningLeaf.leafFrontIndex])
                          : null}
                        {/* Subtle Spine Crease & Page-Curl Edge Highlight */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0"
                          style={{
                            background:
                              turningLeaf.direction === 1
                                ? 'linear-gradient(90deg, rgba(0,0,0,0.22) 0%, transparent 14%, transparent 86%, rgba(255,248,230,0.18) 97%, rgba(0,0,0,0.14) 100%)'
                                : 'linear-gradient(270deg, rgba(0,0,0,0.22) 0%, transparent 14%, transparent 86%, rgba(255,248,230,0.18) 97%, rgba(0,0,0,0.14) 100%)',
                          }}
                        />
                      </div>

                      {/* Back Face of Turning Leaf (Visible past 90deg mid-flip!) */}
                      <div
                        style={{
                          backfaceVisibility: 'hidden',
                          transform: 'rotateY(180deg)',
                        }}
                        className={`absolute inset-0 overflow-hidden ${
                          turningLeaf.isDual
                            ? turningLeaf.direction === 1
                              ? 'rounded-tl-xl sm:rounded-tl-2xl p-5 pr-7'
                              : 'rounded-tr-xl sm:rounded-tr-2xl p-5 pl-7'
                            : 'rounded-t-xl sm:rounded-t-2xl px-4 pt-3.5 pb-2 sm:px-7 sm:pt-5 sm:pb-3'
                        } ${theme.surfaceClass} shadow-[0_14px_38px_rgba(0,0,0,0.48)]`}
                      >
                        {turningLeaf.isDual &&
                        turningLeaf.leafBackIndex !== null &&
                        a4Pages[turningLeaf.leafBackIndex] ? (
                          renderA4SheetBody(a4Pages[turningLeaf.leafBackIndex])
                        ) : (
                          <div className="flex h-full items-center justify-center opacity-25">
                            <div
                              className={`h-24 w-24 rounded-full border ${theme.borderClass}`}
                            />
                          </div>
                        )}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0"
                          style={{
                            background:
                              'linear-gradient(90deg, rgba(0,0,0,0.18) 0%, transparent 25%, transparent 85%, rgba(0,0,0,0.15) 100%)',
                          }}
                        />
                      </div>
                    </motion.div>
                  ) : hasActiveDragLeaf ? (
                    <div
                      style={{
                        transformStyle: 'preserve-3d',
                        transformOrigin: dragIsDual
                          ? dragDirection === 1
                            ? 'left center'
                            : 'right center'
                          : 'left center',
                        transform: `rotateY(${dragAngle}deg)`,
                        willChange: 'transform',
                      }}
                      className={`pointer-events-none absolute inset-y-0 z-30 ${
                        dragIsDual
                          ? dragDirection === 1
                            ? 'left-1/2 w-1/2'
                            : 'left-0 w-1/2'
                          : 'inset-x-0'
                      }`}
                    >
                      {/* Front Face During Live Finger Drag */}
                      <div
                        style={{backfaceVisibility: 'hidden'}}
                        className={`absolute inset-0 overflow-hidden ${
                          dragIsDual
                            ? dragDirection === 1
                              ? 'rounded-tr-xl sm:rounded-tr-2xl p-5 pl-7'
                              : 'rounded-tl-xl sm:rounded-tl-2xl p-5 pr-7'
                            : 'rounded-t-xl sm:rounded-t-2xl px-4 pt-3.5 pb-2 sm:px-7 sm:pt-5 sm:pb-3'
                        } ${theme.surfaceClass} shadow-[0_16px_42px_rgba(0,0,0,0.55)]`}
                      >
                        {a4Pages[dragFrontIdx]
                          ? renderA4SheetBody(a4Pages[dragFrontIdx])
                          : null}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0"
                          style={{
                            background:
                              dragDirection === 1
                                ? `linear-gradient(90deg, rgba(0,0,0,${
                                    0.1 + dragProgress * 0.2
                                  }) 0%, transparent 18%, transparent 82%, rgba(255,248,230,${
                                    0.08 + dragProgress * 0.2
                                  }) 96%, rgba(0,0,0,0.18) 100%)`
                                : `linear-gradient(270deg, rgba(0,0,0,${
                                    0.1 + dragProgress * 0.2
                                  }) 0%, transparent 18%, transparent 82%, rgba(255,248,230,${
                                    0.08 + dragProgress * 0.2
                                  }) 96%, rgba(0,0,0,0.18) 100%)`,
                          }}
                        />
                      </div>

                      {/* Back Face During Live Finger Drag */}
                      <div
                        style={{
                          backfaceVisibility: 'hidden',
                          transform: 'rotateY(180deg)',
                        }}
                        className={`absolute inset-0 overflow-hidden ${
                          dragIsDual
                            ? dragDirection === 1
                              ? 'rounded-tl-xl sm:rounded-tl-2xl p-5 pr-7'
                              : 'rounded-tr-xl sm:rounded-tr-2xl p-5 pl-7'
                            : 'rounded-t-xl sm:rounded-t-2xl px-4 pt-3.5 pb-2 sm:px-7 sm:pt-5 sm:pb-3'
                        } ${theme.surfaceClass} shadow-[0_16px_42px_rgba(0,0,0,0.55)]`}
                      >
                        {dragIsDual &&
                        dragBackIdx !== null &&
                        a4Pages[dragBackIdx] ? (
                          renderA4SheetBody(a4Pages[dragBackIdx])
                        ) : (
                          <div className="flex h-full items-center justify-center opacity-25">
                            <div
                              className={`h-24 w-24 rounded-full border ${theme.borderClass}`}
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })()}

            {/* Integrated Steady Book Footer Navigation Strip */}
            <div
              className={`relative z-40 flex shrink-0 items-center justify-between rounded-b-xl border-t sm:rounded-b-2xl ${theme.borderClass} bg-black/[0.06] px-4 py-2 sm:px-6 sm:py-2.5`}
            >
              <button
                type="button"
                disabled={currentPageIndex === 0}
                onClick={() => navigateToPage(currentPageIndex - stepSize)}
                className={`inline-flex min-h-[34px] items-center gap-1 rounded-lg border ${theme.borderClass} px-2.5 py-1 text-[11px] font-bold transition-all sm:text-xs ${
                  currentPageIndex === 0
                    ? 'cursor-not-allowed opacity-30'
                    : 'hover:bg-black/10 active:scale-95'
                } ${theme.accentClass}`}
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                <span>{t('Prev Page', 'पूर्व पृष्ठ')}</span>
              </button>

              {/* Compact Page Progress Dots (Short Texts) or Jump Selector + Bar (Full Upaniṣads) */}
              {totalPages <= 18 ? (
                <div className="flex items-center gap-1 overflow-x-auto max-w-[170px] sm:max-w-[260px] no-scrollbar py-1">
                  {a4Pages.map((p, idx) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => navigateToPage(idx)}
                      className={`h-2 shrink-0 rounded-full transition-all ${
                        currentPageIndex === idx
                          ? `w-5 ${
                              selectedTheme === 'ashma'
                                ? 'bg-[#F2B84B]'
                                : 'bg-[#9B2219]'
                            }`
                          : 'w-2 bg-black/25 hover:bg-black/45'
                      }`}
                      title={p.shortLabel}
                      aria-label={`Go to page ${idx + 1}`}
                    />
                  ))}
                </div>
              ) : sectionJumpTargets.length > 0 ? (
                <div className="flex min-w-0 max-w-[205px] flex-1 flex-col items-center gap-1 px-2 sm:max-w-[300px]">
                  <select
                    aria-label={t('Jump to Sūkta', 'सूक्त पर जाएँ')}
                    value={activeSectionJumpValue}
                    onChange={(e) => navigateToPage(Number(e.target.value))}
                    className={`w-full truncate rounded-lg border ${theme.borderClass} bg-transparent px-2 py-1 font-devanagari text-[11px] font-semibold focus:outline-none ${theme.inkClass}`}
                  >
                    {sectionJumpTargets.map((target) => (
                      <option
                        key={target.pageIndex}
                        value={target.pageIndex}
                        className="bg-[#120D07] text-[#FFF3D1]"
                      >
                        {target.label}
                      </option>
                    ))}
                  </select>
                  <div className="flex w-full items-center gap-1.5">
                    <div className="h-1 flex-1 overflow-hidden rounded-full bg-black/20">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          selectedTheme === 'ashma' ? 'bg-[#F2B84B]' : 'bg-[#9B2219]'
                        }`}
                        style={{
                          width: `${Math.max(
                            2,
                            Math.round(((currentPageIndex + 1) / totalPages) * 100)
                          )}%`,
                        }}
                      />
                    </div>
                    <span className={`shrink-0 font-mono text-[10px] ${theme.mutedInkClass}`}>
                      {currentPageIndex + 1}/{totalPages}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="flex min-w-0 max-w-[190px] flex-1 flex-col items-center gap-1 px-2 sm:max-w-[280px]">
                  <select
                    aria-label={t('Jump to page or mantra', 'पृष्ठ या मन्त्र पर जाएँ')}
                    value={currentPageIndex}
                    onChange={(e) => navigateToPage(Number(e.target.value))}
                    className={`w-full truncate rounded-lg border ${theme.borderClass} bg-transparent px-2 py-1 font-devanagari text-[11px] font-semibold focus:outline-none ${theme.inkClass}`}
                  >
                    {a4Pages.map((p, idx) => (
                      <option
                        key={p.id}
                        value={idx}
                        className="bg-[#120D07] text-[#FFF3D1]"
                      >
                        {p.shortLabel}
                      </option>
                    ))}
                  </select>
                  <div className="h-1 w-full overflow-hidden rounded-full bg-black/20">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        selectedTheme === 'ashma' ? 'bg-[#F2B84B]' : 'bg-[#9B2219]'
                      }`}
                      style={{
                        width: `${Math.max(
                          3,
                          Math.round(((currentPageIndex + 1) / totalPages) * 100)
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              )}

              <button
                type="button"
                disabled={currentPageIndex >= totalPages - stepSize}
                onClick={() => navigateToPage(currentPageIndex + stepSize)}
                className={`inline-flex min-h-[34px] items-center gap-1 rounded-lg border ${theme.borderClass} px-2.5 py-1 text-[11px] font-bold transition-all sm:text-xs ${
                  currentPageIndex >= totalPages - stepSize
                    ? 'cursor-not-allowed opacity-30'
                    : 'hover:bg-black/10 active:scale-95'
                } ${theme.accentClass}`}
              >
                <span>{t('Next Page', 'अग्रिम पृष्ठ')}</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Folio Appearance, Substrate & Audio Controls Bottom Sheet */}
      <MobileBottomSheet
        isOpen={isMobileFolioSheetOpen}
        onClose={() => setIsMobileFolioSheetOpen(false)}
        title={t('Sacred Folio Settings', 'पाण्डुलिपि एवं पठन सेटिंग्स')}
        subtitle={language === 'hi' && entry.titleHi ? entry.titleHi : entry.title}
        tone="gold"
      >
        <div className="space-y-5">
          {/* Manuscript Substrate */}
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#9BA8BE]">
              {t('Manuscript Substrate', 'पाण्डुलिपि पत्र-प्रकार')}
            </p>
            <div className="grid grid-cols-2 gap-2">
              {THEMES.map((th) => (
                <button
                  key={th.id}
                  type="button"
                  onClick={() => setSelectedTheme(th.id)}
                  className={`flex min-h-[46px] flex-col items-start justify-center rounded-2xl border px-3 py-2 text-left transition-colors ${
                    selectedTheme === th.id
                      ? 'border-[#F2B84B] bg-[#F2B84B]/20 text-[#FFE39F]'
                      : 'border-white/12 bg-white/[0.04] text-[#CBD5E1]'
                  }`}
                >
                  <span className="text-xs font-bold">
                    {language === 'hi' ? th.nameHi : th.nameEn}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Language & Font Scale */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#9BA8BE]">
                {t('Language', 'भाषा')}
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => setLanguage('hi')}
                  className={`min-h-[42px] rounded-xl border font-devanagari text-xs font-semibold ${
                    language === 'hi'
                      ? 'border-[#F2B84B] bg-[#F2B84B] text-[#110D05]'
                      : 'border-white/12 bg-white/[0.04] text-[#CBD5E1]'
                  }`}
                >
                  हिन्दी
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`min-h-[42px] rounded-xl border text-xs font-semibold ${
                    language === 'en'
                      ? 'border-[#F2B84B] bg-[#F2B84B] text-[#110D05]'
                      : 'border-white/12 bg-white/[0.04] text-[#CBD5E1]'
                  }`}
                >
                  EN
                </button>
              </div>
            </div>

            <div>
              <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#9BA8BE]">
                {t('Text Size', 'अक्षर आकार')}
              </p>
              <div className="grid grid-cols-3 gap-1">
                {(['normal', 'large', 'xlarge'] as const).map((sz, i) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setFontSize(sz)}
                    className={`min-h-[42px] rounded-xl border text-xs font-bold ${
                      fontSize === sz
                        ? 'border-[#F2B84B] bg-[#F2B84B] text-[#110D05]'
                        : 'border-white/12 bg-white/[0.04] text-[#CBD5E1]'
                    }`}
                  >
                    {i === 0 ? 'A' : i === 1 ? 'A+' : 'A++'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {hasPadapatha && (
            <button
              type="button"
              onClick={() => setShowPadapatha((prev) => !prev)}
              className={`min-h-[44px] w-full rounded-2xl border px-4 py-2 text-xs font-semibold ${
                showPadapatha
                  ? 'border-[#F2B84B] bg-[#F2B84B]/20 text-[#FFE39F]'
                  : 'border-white/12 bg-white/[0.04] text-[#CBD5E1]'
              }`}
            >
              {showPadapatha
                ? t('Hide Padapāṭha Layer', 'पदपाठ विभाग छुपाएँ')
                : t('Show Padapāṭha (Word Split)', 'पदपाठ (पद-विभाग) दिखाएँ')}
            </button>
          )}

          {/* Audio Recitation Options */}
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#9BA8BE]">
              {t('Recitation & Speed', 'सस्वर पाठ एवं गति')}
            </p>
            <div className="grid grid-cols-2 gap-2">
              {isVanmaya ? (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      handlePlaySanskrit();
                      setIsMobileFolioSheetOpen(false);
                    }}
                    className="min-h-[42px] rounded-2xl border border-[#F2B84B]/40 bg-[#F2B84B]/15 px-3 text-xs font-semibold text-[#FFE39F]"
                  >
                    {t('Recite Sanskrit', 'संस्कृत पाठ')}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      handlePlayHindi();
                      setIsMobileFolioSheetOpen(false);
                    }}
                    className="min-h-[42px] rounded-2xl border border-white/14 bg-white/[0.05] px-3 text-xs font-semibold text-[#E2E8F0]"
                  >
                    {t('Hindi Meaning', 'हिन्दी भावार्थ')}
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      handlePlayEnglish();
                      setIsMobileFolioSheetOpen(false);
                    }}
                    className="min-h-[42px] rounded-2xl border border-[#38D4FF]/40 bg-[#38D4FF]/15 px-3 text-xs font-semibold text-[#C8F2FF]"
                  >
                    {t('Listen English', 'अंग्रेज़ी वाचन')}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      handlePlayHindi();
                      setIsMobileFolioSheetOpen(false);
                    }}
                    className="min-h-[42px] rounded-2xl border border-white/14 bg-white/[0.05] px-3 text-xs font-semibold text-[#E2E8F0]"
                  >
                    {t('Listen Hindi', 'हिन्दी वाचन')}
                  </button>
                </>
              )}
            </div>

            <div className="mt-2 flex items-center gap-2">
              {speeds.map((spd) => (
                <button
                  key={spd}
                  type="button"
                  onClick={() => setSpeed(spd)}
                  className={`min-h-[40px] flex-1 rounded-xl border font-mono text-xs font-semibold ${
                    speed === spd
                      ? 'border-[#F2B84B] bg-[#F2B84B] text-[#110D05]'
                      : 'border-white/12 bg-white/[0.04] text-[#CBD5E1]'
                  }`}
                >
                  {spd}x
                </button>
              ))}
              {(isLoading || isPlaying || isPaused) && (
                <button
                  type="button"
                  onClick={stop}
                  aria-label={t('Stop audio', 'वाचन बन्द करें')}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-red-400/35 bg-red-500/15 text-red-400"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </MobileBottomSheet>
    </div>
  );
}
