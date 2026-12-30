import {lazy, memo, Suspense, useCallback, useEffect, useState} from 'react';
import {
  ArrowRight,
  Atom,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Clock,
  Columns2,
  MoonStar,
  Play,
  Sun,
  Sunrise,
} from 'lucide-react';
import {AnimatePresence, motion, type Variants} from 'motion/react';
import {ALL_ENTRIES, SCIENCE_ENTRIES, useUniverseData, VANMAYA_ENTRIES, WORLD_BACKDROPS} from '../data/universeData';
import {DUAL_LENS_TOPICS} from '../data/dualLensTopics';
import type {ArchiveEntry, RealmType} from '../types/universe';
import {useLanguage} from '../context/LanguageContext';
import {useTheme, type VedicMood} from '../context/ThemeContext';
import {EntryCard} from './EntryCard';
import {RealmPortalCard} from './RealmPortalCard';
import {TextScrollReveal} from './TextScrollReveal';
import {
  CyberVedicFrame,
  SacredMandalaCrest,
  SectionCalligraphyDivider,
} from './HudFrame';
import {SuryaSiddhantaAstrolabe} from './SuryaSiddhantaAstrolabe';
import {ResilientImage} from './ResilientImage';
import {getResponsiveImageProps} from '../utils/responsiveImage';
import {
  getLastReadingSession,
  subscribeLastReadingSession,
  type LastReadingSession,
} from '../utils/readingSession';

const CosmicTimeScaleComparator = lazy(
  () => import('./CosmicTimeScaleComparator'),
);

const VEDIC_HERO_OBSERVATORY = '/src/assets/images/vedic_sanctum_observatory_1796180464570.webp';
const VEDIC_HERO_BHOJPATRA = '/src/assets/images/vedic_bhojpatra_celestial_1796180470140.webp';

const VEDIC_CARD_GRID_VARIANTS: Variants = {
  hidden: {opacity: 0},
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.06,
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: {
      duration: 0.22,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const VEDIC_CARD_ITEM_VARIANTS: Variants = {
  hidden: {
    opacity: 0,
    y: 22,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.52,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

interface VedicEpigraph {
  sanskrit: string;
  translit: string;
  meaningEn: string;
  meaningHi: string;
  sourceEn: string;
  sourceHi: string;
}

const VEDIC_EPIGRAPHS: VedicEpigraph[] = [
  {
    sanskrit: 'आ नो भद्राः क्रतवो यन्तु विश्वतः',
    translit: 'Ā no bhadrāḥ kratavo yantu viśvataḥ',
    meaningEn: 'Let noble, illuminating thoughts come to us from every direction of the cosmos.',
    meaningHi: 'समस्त दिशाओं से हमारे पास कल्याणकारी, श्रेष्ठ एवं ज्ञानमय विचार आएँ।',
    sourceEn: 'Ṛgveda 1.89.1',
    sourceHi: 'ऋग्वेद १.८९.१',
  },
  {
    sanskrit: 'सत्यं ज्ञानमनन्तं ब्रह्म',
    translit: 'Satyaṁ jñānam anantaṁ brahma',
    meaningEn: 'Reality is Truth, Pure Consciousness, and the Infinite without boundary.',
    meaningHi: 'परम तत्त्व सत्य, शुद्ध ज्ञान और अनन्त स्वरूप है।',
    sourceEn: 'Taittirīya Upaniṣad 2.1.1',
    sourceHi: 'तैत्तिरीय उपनिषद् २.१.१',
  },
  {
    sanskrit: 'ईशा वास्यमिदं सर्वं यत्किञ्च जगत्यां जगत्',
    translit: 'Īśā vāsyam idaṁ sarvaṁ yat kiñca jagatyāṁ jagat',
    meaningEn: 'All that moves in this dynamic universe is pervaded by a single living consciousness.',
    meaningHi: 'इस गतिशील ब्रह्माण्ड में जो कुछ भी है, वह सब एक ही चैतन्य सत्ता से व्याप्त है।',
    sourceEn: 'Īśāvāsya Upaniṣad 1',
    sourceHi: 'ईशावास्य उपनिषद् १',
  },
  {
    sanskrit: 'प्रज्ञानं ब्रह्म · तत् त्वम् असि',
    translit: 'Prajñānaṁ Brahma · Tat Tvam Asi',
    meaningEn: 'Pure awareness itself is the ground of being — That Thou Art.',
    meaningHi: 'शुद्ध प्रज्ञान ही ब्रह्म है — वही परम तत्त्व तुम हो।',
    sourceEn: 'Aitareya & Chāndogya Mahāvākya',
    sourceHi: 'ऐतरेय एवं छान्दोग्य महावाक्य',
  },
];

interface HomeViewProps {
  onEnterRealm: (realm: RealmType) => void;
  onOpenLibrary?: () => void;
  onOpenEntry: (entry: ArchiveEntry) => void;
  onOpenDualLens?: (options: {
    entry?: ArchiveEntry | null;
    topicId?: string | null;
    initialLens?: RealmType;
  }) => void;
  onOpenBook?: (bookId: string) => void;
  isEntrySaved: (entryId: string) => boolean;
  onToggleSave: (entryId: string, realm: RealmType) => void;
  onBackdropChange?: (imageUrl: string | null, mood?: RealmType | null) => void;
}

export const HomeView = memo(function HomeView({
  onEnterRealm,
  onOpenLibrary,
  onOpenEntry,
  onOpenDualLens,
  onOpenBook,
  isEntrySaved,
  onToggleSave,
  onBackdropChange,
}: HomeViewProps) {
  const {language, t} = useLanguage();
  const {isVedicModern, vedicMood, setVedicMood} = useTheme();
  const {
    isLoading: isUniverseLoading,
    error: universeError,
    retry: retryUniverseData,
  } = useUniverseData();
  const [previewRealm, setPreviewRealm] = useState<RealmType>('vanmaya');
  const [hasSwitchedPreview, setHasSwitchedPreview] = useState(false);
  const [epigraphIndex, setEpigraphIndex] = useState(0);
  const [lastSession, setLastSession] = useState<LastReadingSession | null>(() =>
    getLastReadingSession(),
  );

  useEffect(() => {
    setLastSession(getLastReadingSession());
    return subscribeLastReadingSession((session) => {
      setLastSession(session);
    });
  }, []);

  const handleResumeLastReading = useCallback(() => {
    if (!lastSession) return;
    if (lastSession.kind === 'book') {
      onOpenBook?.(lastSession.bookId);
      return;
    }
    const found =
      ALL_ENTRIES.find((item) => item.id === lastSession.entryId) ||
      VANMAYA_ENTRIES.find((item) => item.id === lastSession.entryId) ||
      SCIENCE_ENTRIES.find((item) => item.id === lastSession.entryId);
    if (found) {
      onOpenEntry(found);
    } else {
      onEnterRealm(lastSession.realm);
    }
  }, [lastSession, onEnterRealm, onOpenBook, onOpenEntry]);

  const handlePreviewSwitch = useCallback(
    (next: RealmType) => {
      setPreviewRealm(next);
      setHasSwitchedPreview(true);
      onBackdropChange?.(WORLD_BACKDROPS[next].imageUrl, next);
    },
    [onBackdropChange]
  );

  const handleNextEpigraph = useCallback(() => {
    setEpigraphIndex((prev) => (prev + 1) % VEDIC_EPIGRAPHS.length);
  }, []);

  const handlePrevEpigraph = useCallback(() => {
    setEpigraphIndex((prev) => (prev - 1 + VEDIC_EPIGRAPHS.length) % VEDIC_EPIGRAPHS.length);
  }, []);

  const activeEpigraph = VEDIC_EPIGRAPHS[epigraphIndex];

  const heroBackdrop = hasSwitchedPreview
    ? WORLD_BACKDROPS[previewRealm]
    : WORLD_BACKDROPS.home;

  const previewEntries: ArchiveEntry[] =
    previewRealm === 'vanmaya'
      ? VANMAYA_ENTRIES.slice(0, 3)
      : SCIENCE_ENTRIES.slice(0, 3);

  const vedicMoodOptions: {
    id: VedicMood;
    labelEn: string;
    labelHi: string;
    swatch: string;
    icon: typeof Sunrise;
  }[] = [
    {id: 'pratah', labelEn: 'Prātaḥ', labelHi: 'प्रातः', swatch: '#124834', icon: Sunrise},
    {id: 'surya', labelEn: 'Bhojpatra', labelHi: 'भोजपत्र', swatch: '#9E5F0C', icon: Sun},
    {id: 'sandhya', labelEn: 'Sandhyā', labelHi: 'सन्ध्या', swatch: '#183661', icon: MoonStar},
  ];

  const vedicMoodVisuals =
    vedicMood === 'surya'
      ? {
          observatoryFilter: 'sepia(0.32) saturate(1.28) contrast(1.06) brightness(0.94)',
          observatoryScrim:
            'linear-gradient(180deg, rgba(84, 44, 10, 0.16) 0%, rgba(242, 222, 180, 0.62) 22%, rgba(248, 234, 202, 0.86) 52%, rgba(235, 208, 156, 0.72) 100%)',
          sunbeamWash:
            'radial-gradient(ellipse 75% 55% at 78% 12%, rgba(245, 178, 56, 0.42) 0%, rgba(188, 92, 24, 0.14) 52%, transparent 78%)',
          bhojpatraFilter: 'sepia(0.24) saturate(1.24) contrast(1.06)',
          bhojpatraScrim:
            'linear-gradient(180deg, rgba(64, 34, 8, 0.08) 0%, rgba(64, 34, 8, 0.16) 58%, rgba(44, 22, 6, 0.74) 100%)',
        }
      : vedicMood === 'sandhya'
        ? {
            observatoryFilter: 'hue-rotate(-18deg) saturate(0.84) contrast(1.14) brightness(0.76)',
            observatoryScrim:
              'linear-gradient(180deg, rgba(16, 30, 62, 0.30) 0%, rgba(214, 222, 240, 0.66) 24%, rgba(240, 243, 250, 0.88) 54%, rgba(212, 220, 238, 0.74) 100%)',
            sunbeamWash:
              'radial-gradient(ellipse 72% 54% at 80% 10%, rgba(234, 188, 92, 0.34) 0%, rgba(24, 54, 97, 0.24) 54%, transparent 80%)',
            bhojpatraFilter: 'hue-rotate(-12deg) saturate(0.82) contrast(1.08) brightness(0.94)',
            bhojpatraScrim:
              'linear-gradient(180deg, rgba(16, 30, 58, 0.14) 0%, rgba(16, 30, 58, 0.24) 58%, rgba(14, 24, 46, 0.78) 100%)',
          }
        : {
            observatoryFilter: 'brightness(1.03) saturate(1.08) contrast(1.04)',
            observatoryScrim:
              'linear-gradient(180deg, rgba(32, 24, 12, 0.12) 0%, rgba(252, 248, 238, 0.58) 22%, rgba(253, 250, 242, 0.85) 52%, rgba(242, 232, 210, 0.68) 100%)',
            sunbeamWash:
              'radial-gradient(ellipse 72% 54% at 80% 10%, rgba(242, 194, 88, 0.36) 0%, rgba(18, 72, 52, 0.10) 52%, transparent 78%)',
            bhojpatraFilter: 'contrast(1.05) saturate(1.06)',
            bhojpatraScrim:
              'linear-gradient(180deg, rgba(28, 22, 12, 0.04) 0%, rgba(28, 22, 12, 0.14) 58%, rgba(24, 18, 10, 0.72) 100%)',
          };

  return (
    <div className="space-y-4 sm:space-y-12">
      {/* 1. Auto-Resume Last Reading Banner (Continue Where You Left Off) */}
      {lastSession && (
        <section aria-label={t('Continue Reading', 'पठन जारी रखें')} className="pt-0.5 sm:pt-3">
          <div
            onClick={handleResumeLastReading}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleResumeLastReading();
              }
            }}
            className={`group relative flex cursor-pointer items-center justify-between gap-2.5 overflow-hidden rounded-xl sm:rounded-2xl border p-2.5 sm:px-5 sm:py-4 transition-all active:scale-[0.99] ${
              isVedicModern
                ? 'border-[var(--vm-border-strong,#B68A3E)]/65 bg-[var(--vm-surface,#FDFBF4)] shadow-[0_6px_18px_rgba(28,25,21,0.07)] hover:border-[var(--vm-accent,#134633)]'
                : 'border-[#F2B84B]/40 bg-[#0B101C]/95 shadow-[0_8px_22px_rgba(0,0,0,0.5)] hover:border-[#F2B84B]/75'
            }`}
          >
            <div className="flex min-w-0 flex-1 items-center gap-2.5">
              <div
                className={`flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-lg sm:rounded-xl border ${
                  isVedicModern
                    ? 'border-[var(--vm-accent,#134633)]/25 bg-[var(--vm-accent,#134633)] text-[#FBF9F4]'
                    : lastSession.kind === 'entry' && lastSession.realm === 'science'
                      ? 'border-[#38D4FF]/45 bg-[#38D4FF]/15 text-[#82E2FF]'
                      : 'border-[#F2B84B]/45 bg-[#F2B84B]/18 text-[#FFE29E]'
                }`}
              >
                <Play className="h-4 w-4 fill-current" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
                  <span
                    className={`inline-flex items-center gap-1 uppercase tracking-wider ${
                      isVedicModern
                        ? 'text-[var(--vm-accent,#134633)]'
                        : lastSession.kind === 'entry' && lastSession.realm === 'science'
                          ? 'text-[#82E2FF]'
                          : 'text-[#F2B84B]'
                    }`}
                  >
                    <Clock className="h-3 w-3" />
                    {t('Continue Reading', 'जहाँ छोड़ा वहीं से पढ़ें')}
                  </span>
                  <span className="opacity-50">·</span>
                  <span
                    className={`truncate ${
                      isVedicModern ? 'text-[var(--vm-ink-muted,#595247)]' : 'text-[#A0AEC0]'
                    }`}
                  >
                    {lastSession.kind === 'book'
                      ? lastSession.chapterIndex >= 0
                        ? language === 'hi' && lastSession.chapterTitleHi
                          ? lastSession.chapterTitleHi
                          : lastSession.chapterTitle || t('Book Chapter', 'अध्याय')
                        : t('Introduction', 'प्रस्तावना')
                      : language === 'hi' && lastSession.sectionLabelHi
                        ? lastSession.sectionLabelHi
                        : lastSession.sectionLabel ||
                          (lastSession.realm === 'vanmaya'
                            ? t('Vāṇmaya Scripture', 'वाङ्मय ग्रन्थ')
                            : t('Science Study', 'विज्ञान अध्ययन'))}
                  </span>
                </div>

                <p
                  className={`mt-0.5 truncate font-display text-base font-bold sm:text-lg ${
                    isVedicModern ? 'text-[var(--vm-ink,#1C1915)]' : 'text-[#FFF8EC]'
                  }`}
                >
                  {language === 'hi' && lastSession.titleHi
                    ? lastSession.titleHi
                    : lastSession.title}
                </p>

                {/* Progress Bar */}
                <div className="mt-1.5 flex items-center gap-2">
                  <div
                    className={`h-1.5 flex-1 overflow-hidden rounded-full ${
                      isVedicModern ? 'bg-[#E2D9C8]' : 'bg-white/[0.09]'
                    }`}
                  >
                    <div
                      className={`h-full rounded-full ${
                        isVedicModern
                          ? 'bg-[var(--vm-accent,#134633)]'
                          : lastSession.kind === 'entry' && lastSession.realm === 'science'
                            ? 'bg-[#38D4FF]'
                            : 'bg-[#F2B84B]'
                      }`}
                      style={{width: `${Math.max(6, Math.min(100, lastSession.scrollPercent || 8))}%`}}
                    />
                  </div>
                  <span
                    className={`shrink-0 font-mono text-[10px] font-semibold ${
                      isVedicModern ? 'text-[var(--vm-ink-muted,#595247)]' : 'text-[#B8C4D9]'
                    }`}
                  >
                    {Math.max(1, Math.min(100, lastSession.scrollPercent || 1))}%
                  </span>
                </div>
              </div>
            </div>

            <span
              className={`inline-flex min-h-[34px] sm:min-h-[38px] shrink-0 items-center gap-1 rounded-lg sm:rounded-xl border px-2.5 sm:px-3 py-1 sm:py-1.5 text-[11px] sm:text-xs font-bold transition-colors ${
                isVedicModern
                  ? 'border-[var(--vm-accent,#134633)] bg-[var(--vm-accent,#134633)] text-[#FBF9F4]'
                  : 'border-[#F2B84B]/55 bg-[#F2B84B]/20 text-[#FFE29E] group-hover:bg-[#F2B84B]/30'
              }`}
            >
              <span>{t('Resume', 'पढ़ें')}</span>
              <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            </span>
          </div>
        </section>
      )}

      {/* Hero Section: Illuminated Vedic Modern Observatory Hero OR Preserved Futuristic Hero */}
      <section className={lastSession ? 'pt-0' : 'pt-0.5 sm:pt-4'}>
        {isVedicModern ? (
          <motion.div
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.4, ease: [0.16, 1, 0.3, 1]}}
            className="vedic-modern-hero-shell relative overflow-hidden rounded-2xl sm:rounded-3xl border p-3.5 sm:p-8 lg:p-11 transition-colors duration-300"
          >
            {/* 1. Prominent Full-Bleed Sandstone Observatory Background Artwork */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              <img
                {...getResponsiveImageProps(VEDIC_HERO_OBSERVATORY, '(max-width: 1024px) 100vw, 1280px')}
                alt=""
                fetchPriority="high"
                className="h-full w-full object-cover object-[center_26%] transition-all duration-500"
                style={{filter: vedicMoodVisuals.observatoryFilter}}
              />
              {/* Calibrated Mood-Responsive Editorial Scrim (Clear Upper Sandstone Vista + High-Contrast Text Readability) */}
              <div
                className="absolute inset-0 transition-all duration-500"
                style={{background: vedicMoodVisuals.observatoryScrim}}
              />
              {/* Drifting Sunlit Temple Shaft Glow */}
              <div
                className="animate-vedic-sunbeam absolute inset-0 transition-all duration-500"
                style={{background: vedicMoodVisuals.sunbeamWash}}
              />
            </div>

            {/* 3. Clearly Recognizable Detailed Golden Surya-Siddhanta Astrolabe */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute top-[68px] -right-6 z-[4] h-[275px] w-[275px] opacity-95 transition-all duration-500 ease-out lg:top-6 lg:right-[40%] lg:h-[315px] lg:w-[315px]"
            >
              <SuryaSiddhantaAstrolabe variant="hero" className="h-full w-full" />
            </div>

            {/* 5. Ornate Golden Filigree Frame (Desktop) */}
            <div className="hidden sm:block pointer-events-none">
              <CyberVedicFrame tone="combo" activeTrails={false} corners="ornate" />
            </div>

            <div className="relative z-10 grid grid-cols-1 items-stretch gap-4 sm:gap-6 lg:grid-cols-[1.12fr_0.88fr] lg:gap-11">
              {/* Left Column */}
              <div className="flex flex-col justify-between space-y-3 sm:space-y-6">
                <div className="space-y-2.5 sm:space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-0 sm:pt-1">
                    <div className="inline-flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-semibold tracking-wider text-[var(--vm-gold,#9D6B18)]">
                      <SacredMandalaCrest size="sm" tone="gold" spinning className="scale-[0.78] sm:scale-90" />
                      <span className="font-devanagari text-xs sm:text-sm text-[var(--vm-accent,#124834)]">
                        ॐ ज्ञान-विज्ञानम्
                      </span>
                      <span aria-hidden="true" className="text-[var(--vm-border-strong,#B68A3E)]">
                        ·
                      </span>
                      <span className="text-[var(--vm-ink-muted,#524A3E)]">
                        {t('Vedic & Science Observatory', 'वैदिक एवं वैज्ञानिक वेधशाला')}
                      </span>
                    </div>

                    {/* Desktop Vedic Manuscript Mood Switcher (mobile uses TopBar Settings sheet) */}
                    <div
                      role="group"
                      aria-label={t('Vedic illumination mood', 'वैदिक आभा चयन')}
                      className="hidden lg:inline-flex items-center gap-1 rounded-xl border border-[var(--vm-border,#D5C29D)]/80 bg-[var(--vm-surface-2,#EFE5D0)]/85 p-0.5"
                    >
                      {vedicMoodOptions.map((opt) => {
                        const Icon = opt.icon;
                        const active = vedicMood === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setVedicMood(opt.id)}
                            aria-pressed={active}
                            className={`inline-flex min-h-[28px] items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-all focus-visible:outline-2 focus-visible:outline-[var(--vm-accent,#124834)] ${
                              active
                                ? 'bg-[var(--vm-surface,#FDFBF4)] text-[var(--vm-ink,#1B1813)] shadow-xs ring-1 ring-[var(--vm-border-strong,#B68A3E)]/45'
                                : 'text-[var(--vm-ink-muted,#524A3E)] hover:text-[var(--vm-ink,#1B1813)]'
                            }`}
                          >
                            <Icon
                              className="h-3 w-3 shrink-0"
                              style={{color: active ? opt.swatch : undefined}}
                            />
                            <span>{language === 'hi' ? opt.labelHi : opt.labelEn}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Legible Translucent Manuscript Reading Zone Over Sandstone Backdrop */}
                  <div className="space-y-2 sm:space-y-4">
                    <TextScrollReveal
                      text={t('Awakening Consciousness Across', 'चेतना और ब्रह्माण्ड का प्रबोधन')}
                      highlightText={t('Vāṇmaya & Living Science.', 'वाङ्मय एवं विज्ञान।')}
                      className="font-display text-[22px] leading-[1.12] font-bold tracking-tight text-balance drop-shadow-[0_1px_12px_rgba(255,252,244,0.85)] sm:text-5xl lg:text-[3.45rem]"
                    />

                    <p className="max-w-xl line-clamp-2 sm:line-clamp-none text-[11.5px] leading-[1.55] font-medium text-[var(--vm-ink,#1B1813)]/85 sm:text-base sm:leading-[1.76]">
                      {t(
                        'An illuminated knowledge sanctum uniting complete Sanskrit granths—from the 4 Vedas, Brāhmaṇas, 108 Canonical Upaniṣads, 6 Vedāṅgas & 6 Darśanas to Sūtras and Itihāsa—with modern astrophysics, neuroscience, and foundational empirical inquiry.',
                        'प्राचीन वैदिक ग्रन्थों (चतुर्वेद, ब्राह्मण-आरण्यक, १०८ उपनिषद्, षड्वेदाङ्ग, षड्दर्शन, सूत्र साहित्य, रामायण-महाभारत, गीताएँ व तन्त्र) तथा आधुनिक भौतिकी व तन्त्रिका विज्ञान का सुव्यवस्थित प्रकाशमय संग्रहालय।'
                      )}
                    </p>

                    <div className="pt-0.5 flex flex-wrap items-center gap-2 sm:gap-3">
                      <motion.button
                        type="button"
                        whileHover={{y: -1.5}}
                        whileTap={{scale: 0.96}}
                        onClick={() =>
                          onOpenDualLens
                            ? onOpenDualLens({
                                topicId: DUAL_LENS_TOPICS[0].id,
                                initialLens: 'vanmaya',
                              })
                            : onEnterRealm('vanmaya')
                        }
                        className="inline-flex min-h-[42px] sm:min-h-[46px] flex-1 sm:flex-initial shrink-0 items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap rounded-xl bg-[var(--vm-accent,#124834)] px-3.5 sm:px-6 py-2 sm:py-2.5 text-xs font-semibold tracking-wide text-[#FBF9F4] shadow-[0_8px_22px_rgba(18,72,52,0.24)] transition-all hover:bg-[var(--vm-accent-hover,#0D3627)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vm-accent,#124834)] sm:text-sm"
                      >
                        <Columns2 className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-[#F2D180]" />
                        <span>{t('Dual-Lens Reader', 'द्वि-दृष्टि कक्ष')}</span>
                      </motion.button>

                      {onOpenLibrary && (
                        <motion.button
                          type="button"
                          whileHover={{y: -1.5}}
                          whileTap={{scale: 0.96}}
                          onClick={onOpenLibrary}
                          className="inline-flex min-h-[42px] sm:min-h-[46px] shrink-0 items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap rounded-xl border border-[var(--vm-border-strong,#B68A3E)] bg-[var(--vm-surface,#FDFBF4)]/95 px-3.5 sm:px-5 py-2 sm:py-2.5 text-xs font-semibold tracking-wide text-[var(--vm-ink,#1B1813)] transition-colors hover:border-[var(--vm-gold,#9D6B18)] hover:bg-[var(--vm-surface-2,#EFE5D0)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vm-accent,#124834)] sm:text-sm"
                        >
                          <BookOpen className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-[var(--vm-gold,#9D6B18)]" />
                          <span>{t('Study Library', 'पुस्तकालय')}</span>
                        </motion.button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Archival Curatorial Provenance Bar (Desktop/Tablet) */}
                <div className="hidden sm:grid grid-cols-3 gap-3 rounded-2xl border border-[var(--vm-border-strong,#B68A3E)]/35 bg-[var(--vm-surface,#FDFBF4)]/78 px-3.5 py-3 backdrop-blur-sm text-left">
                  <div>
                    <p className="font-mono text-base font-bold tabular-nums text-[var(--vm-ink,#1B1813)] sm:text-lg">
                      10,552+
                    </p>
                    <p className="text-[11px] text-[var(--vm-ink-muted,#524A3E)]">
                      {t('Ṛgveda & Granth Mantras', 'प्रामाणिक वैदिक मन्त्र')}
                    </p>
                  </div>
                  <div className="border-l border-[var(--vm-border,#D5C29D)] pl-3">
                    <p className="font-mono text-base font-bold tabular-nums text-[var(--vm-gold,#9D6B18)] sm:text-lg">
                      108
                    </p>
                    <p className="text-[11px] text-[var(--vm-ink-muted,#524A3E)]">
                      {t('Canonical Upaniṣads', 'प्रमुख व मुक्तिका उपनिषद्')}
                    </p>
                  </div>
                  <div className="border-l border-[var(--vm-border,#D5C29D)] pl-3">
                    <p className="font-mono text-base font-bold tabular-nums text-[var(--vm-accent,#124834)] sm:text-lg">
                      6 Wings
                    </p>
                    <p className="text-[11px] text-[var(--vm-ink-muted,#524A3E)]">
                      {t('Empirical Science Studies', 'आधुनिक वैज्ञानिक शोध')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Illuminated Bhojpatra Epigraph Panel */}
              <motion.div
                initial={{opacity: 0, y: 18}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.48, delay: 0.12, ease: [0.22, 1, 0.36, 1]}}
                className="flex w-full"
              >
                <div className="vedic-modern-card-surface sm:animate-energy-breathe relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--vm-border-strong,#B68A3E)]/80 shadow-[0_14px_38px_rgba(28,25,21,0.14)]">
                <div className="hidden sm:block pointer-events-none">
                  <CyberVedicFrame tone="gold" activeTrails={false} corners="standard" />
                </div>

                {/* Illuminated Gilded Bhojpatra Plate */}
                <div className="group relative aspect-[16/6] sm:aspect-[16/10] w-full overflow-hidden border-b border-[var(--vm-border-strong,#B68A3E)]/55 bg-[#EFE2C6]">
                  <ResilientImage
                    src={VEDIC_HERO_BHOJPATRA}
                    alt="Gilded Himalayan Bhojpatra manuscript plate etched with golden Vedic lotus mandala and Surya-Siddhanta celestial rings"
                    fallbackTitle="Gilded Bhojpatra Celestial Folio"
                    objectPosition="84% center"
                    priority
                    className="h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  {/* Mood-Tuned Photographic Color Grade & Measured Bottom Caption Scrim */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 transition-all duration-500"
                    style={{
                      background: vedicMoodVisuals.bhojpatraScrim,
                      backdropFilter: 'none',
                    }}
                  />
                  {/* Rotating Delicate Brass Astrolabe Dial Accent on Upper Left of Folio */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-2 left-2 h-12 w-12 opacity-90 transition-all duration-500 ease-out sm:top-2.5 sm:left-2.5 sm:h-20 sm:w-20"
                  >
                    <SuryaSiddhantaAstrolabe variant="compact" className="h-full w-full" />
                  </div>

                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 px-3.5 pb-2.5 pt-4 sm:px-5 sm:pb-3.5 sm:pt-6">
                    <div>
                      <p className="font-mono text-[9.5px] sm:text-[10px] font-semibold tracking-[0.14em] text-[#FCE6A6]">
                        {t('GILDED BHOJPATRA · SŪRYA-SIDDHĀNTA', 'स्वर्ण-भोजपत्र · सूर्य-सिद्धान्त')}
                      </p>
                      <p className="font-display text-xs sm:text-sm font-semibold text-[#FFFDF8]">
                        {t('Illuminated Birch-Bark Celestial Folio', 'अलंकृत भोजपत्र एवं खगोल मण्डल')}
                      </p>
                    </div>
                    <SacredMandalaCrest size="sm" tone="gold" spinning className="scale-[0.8] sm:scale-100" />
                  </div>
                </div>

                {/* Existing Interactive Inscribed Sanskrit Mahāvākya & Sūtra Contemplation Panel on Textured Bhojpatra Ground */}
                <div className="relative flex flex-1 flex-col justify-between overflow-hidden bg-[var(--vm-surface,#FDFBF4)] px-3.5 pt-3 pb-3.5 sm:px-6 sm:py-5">
                  {/* Subtle Handmade Bhojpatra Fiber Texture Behind Epigraph */}
                  <img
                    {...getResponsiveImageProps(VEDIC_HERO_BHOJPATRA, '(max-width: 640px) 100vw, 520px')}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-left sm:mix-blend-multiply transition-opacity duration-300"
                    style={{
                      opacity: vedicMood === 'surya' ? 0.42 : vedicMood === 'sandhya' ? 0.2 : 0.28,
                      filter: vedicMoodVisuals.bhojpatraFilter,
                    }}
                  />

                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="font-mono text-[9.5px] sm:text-[10px] font-semibold tracking-[0.12em] text-[var(--vm-gold,#9D6B18)]">
                      {t('CONTEMPLATION EPIGRAPH', 'अध्यात्म सूत्र-चिन्तन')} ·{' '}
                      <span className="tabular-nums">
                        0{epigraphIndex + 1}/0{VEDIC_EPIGRAPHS.length}
                      </span>
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={handlePrevEpigraph}
                        aria-label={t('Previous Sanskrit verse', 'पिछला संस्कृत सूत्र')}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--vm-border-strong,#B68A3E)]/60 bg-[var(--vm-surface-2,#EFE5D0)]/90 text-[var(--vm-ink,#1B1813)] transition-colors active:scale-92 hover:border-[var(--vm-gold,#9D6B18)] hover:bg-[var(--vm-surface-2,#EFE5D0)]"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNextEpigraph}
                        aria-label={t('Next Sanskrit verse', 'अगला संस्कृत सूत्र')}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--vm-border-strong,#B68A3E)]/60 bg-[var(--vm-surface-2,#EFE5D0)]/90 text-[var(--vm-ink,#1B1813)] transition-colors active:scale-92 hover:border-[var(--vm-gold,#9D6B18)] hover:bg-[var(--vm-surface-2,#EFE5D0)]"
                      >
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={epigraphIndex}
                      initial={{opacity: 0, y: 6}}
                      animate={{opacity: 1, y: 0}}
                      exit={{opacity: 0, y: -6}}
                      transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
                      className="relative z-10 mt-2 space-y-1"
                    >
                      <p className="font-bhojpatra-sa text-[15px] font-bold leading-snug text-[var(--vm-accent,#124834)] sm:text-[17px]">
                        ॥ {activeEpigraph.sanskrit} ॥
                      </p>
                      <p className="text-xs leading-relaxed font-medium text-[var(--vm-ink-muted,#524A3E)]">
                        {language === 'hi' ? activeEpigraph.meaningHi : activeEpigraph.meaningEn}
                      </p>
                      <div className="flex items-center justify-between pt-1 text-[11px]">
                        <span className="font-mono font-semibold text-[var(--vm-gold,#9D6B18)]">
                          {language === 'hi' ? activeEpigraph.sourceHi : activeEpigraph.sourceEn}
                        </span>
                        <div className="flex items-center gap-1.5">
                          {VEDIC_EPIGRAPHS.map((_, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setEpigraphIndex(idx)}
                              aria-label={`Select epigraph ${idx + 1}`}
                              className={`h-1.5 rounded-full transition-all ${
                                idx === epigraphIndex
                                  ? 'w-4 bg-[var(--vm-accent,#124834)]'
                                  : 'w-1.5 bg-[var(--vm-border-strong,#B68A3E)]/55 hover:bg-[var(--vm-gold,#9D6B18)]'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
              </motion.div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.28, ease: [0.22, 1, 0.36, 1]}}
            className="atmo-hero-obsidian relative overflow-hidden rounded-2xl sm:rounded-3xl border border-white/[0.16] p-3.5 sm:backdrop-blur-xl sm:p-8 lg:p-10"
          >
            {/* Dramatic Parallax Backdrop & Volumetric Lighting Inside Home Hero */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute -inset-4 opacity-76">
                <img
                  {...getResponsiveImageProps(heroBackdrop.imageUrl, '(max-width: 1024px) 100vw, 1280px')}
                  alt={heroBackdrop.imageAlt}
                  fetchPriority="high"
                  referrerPolicy="no-referrer"
                  className="animate-camera-drift h-full w-full object-cover"
                />
              </div>
              {/* Chiaroscuro Editorial Scrim for Crisp Foreground Contrast */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(108deg, rgba(5, 8, 16, 0.86) 0%, rgba(7, 11, 21, 0.56) 54%, rgba(5, 8, 16, 0.30) 100%)',
                }}
              />
              {/* Dual-Key Dramatic Sanctum Gold & Observatory Cyan Light Wash */}
              <div
                className="absolute inset-0 mix-blend-screen"
                style={{
                  background: `
                    radial-gradient(ellipse 68% 58% at 14% 8%, rgba(246, 184, 72, 0.28) 0%, transparent 66%),
                    radial-gradient(ellipse 56% 52% at 88% 18%, rgba(62, 212, 255, 0.24) 0%, transparent 66%)
                  `,
                }}
              />
              {/* Subtle Top Specular Light Catch */}
              <div
                className="absolute inset-x-0 top-0 h-[1px]"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 4%, rgba(255, 224, 153, 0.58) 32%, rgba(130, 226, 255, 0.50) 72%, transparent 96%)',
                }}
              />
            </div>

            <div className="hidden sm:block pointer-events-none">
              <CyberVedicFrame tone="combo" activeTrails corners="ornate" />
            </div>

            <div className="relative z-10 grid grid-cols-1 items-center gap-4 sm:gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="space-y-2.5 sm:space-y-4">
                <div className="inline-flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-semibold tracking-wider text-[#FFE099]">
                  <SacredMandalaCrest size="sm" tone="gold" spinning={true} className="scale-[0.78] sm:scale-90" />
                  <span className="font-devanagari">ॐ ज्ञान-विज्ञानम्</span>
                  <span aria-hidden="true" className="opacity-55">·</span>
                  <span className="truncate text-[#C9D5E8]">{t('Vedic & Science', 'वैदिक एवं विज्ञान')}</span>
                </div>

                <TextScrollReveal
                  text={t('Awakening Consciousness Across', 'चेतना और ब्रह्माण्ड का प्रबोधन')}
                  highlightText={t('Vāṇmaya & Quantum Cosmos.', 'वाङ्मय एवं विज्ञान।')}
                  className="font-display text-[22px] leading-[1.12] font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl"
                />

                <p className="max-w-xl line-clamp-2 sm:line-clamp-none text-[11.5px] leading-relaxed text-[#D2DBEC] sm:text-base">
                  {t(
                    'Step through the obsidian gateway into an illuminated universe of neuroscience, cosmic physics, and full Sanskrit granths—from the 4 Vedas, Brāhmaṇas, 108 Canonical Upaniṣads, 6 Vedāṅgas & 6 Darśanas to Sūtras and Itihāsa.',
                    'प्राचीन वैदिक ग्रन्थों (चतुर्वेद, ब्राह्मण-आरण्यक, १०८ उपनिषद्, षड्वेदाङ्ग, षड्दर्शन, सूत्र साहित्य, रामायण-महाभारत, गीताएँ व तन्त्र) तथा आधुनिक भौतिकी व तन्त्रिका विज्ञान का एकीकृत शोध-स्थल।'
                  )}
                </p>

                <div className="pt-0.5 flex flex-wrap items-center gap-2 sm:gap-3">
                  <motion.button
                    type="button"
                    whileHover={{scale: 1.02, y: -1}}
                    whileTap={{scale: 0.96}}
                    onClick={() =>
                      onOpenDualLens
                        ? onOpenDualLens({
                            topicId: DUAL_LENS_TOPICS[0].id,
                            initialLens: 'vanmaya',
                          })
                        : onEnterRealm('vanmaya')
                    }
                    className="relative inline-flex min-h-[42px] sm:min-h-[46px] flex-1 sm:flex-initial shrink-0 items-center justify-center gap-1.5 sm:gap-2 overflow-hidden whitespace-nowrap rounded-xl sm:rounded-full bg-gradient-to-r from-[#F2B84B] via-[#E5A73B] to-[#C88826] px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-bold text-[#110C04] shadow-[0_0_24px_rgba(242,184,75,0.32)]"
                  >
                    <Columns2 className="relative z-10 h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                    <span className="relative z-10">{t('Dual-Lens Reader', 'द्वि-दृष्टि कक्ष')}</span>
                  </motion.button>

                  {onOpenLibrary && (
                    <motion.button
                      type="button"
                      whileHover={{scale: 1.02, y: -1}}
                      whileTap={{scale: 0.96}}
                      onClick={onOpenLibrary}
                      className="relative inline-flex min-h-[42px] sm:min-h-[46px] shrink-0 items-center justify-center gap-1.5 sm:gap-2 overflow-hidden whitespace-nowrap rounded-xl sm:rounded-full border border-white/20 bg-white/[0.06] px-3.5 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-[#EAF2FF] backdrop-blur-md transition-colors hover:border-[#38D4FF]/60 hover:bg-[#38D4FF]/12"
                    >
                      <BookOpen className="relative z-10 h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-[#82E2FF]" />
                      <span className="relative z-10">{t('Study Library', 'पुस्तकालय')}</span>
                    </motion.button>
                  )}
                </div>
              </div>

              {/* Obsidian Contemplation Epigraph & Celestial Gateway Panel (Mobile + Desktop) */}
              <div className="flex w-full flex-col justify-center">
                <div className="relative w-full overflow-hidden rounded-xl sm:rounded-2xl border border-[#F2B84B]/30 bg-[#060913]/90 sm:bg-[#060913]/82 shadow-[0_10px_28px_rgba(0,0,0,0.56),inset_0_1px_0_rgba(255,224,153,0.18)] sm:backdrop-blur-xl">
                  {/* Atmospheric Gateway Banner Strip (Desktop) */}
                  <div className="relative hidden lg:block aspect-[16/7] w-full overflow-hidden border-b border-white/[0.09]">
                    <ResilientImage
                      src="/src/assets/images/vedic_futuristic_gateway_hero_1795830617751.webp"
                      alt="Vedic Futuristic Gateway and Cosmic Observatory"
                      fallbackTitle="Cosmic Observatory Gateway"
                      priority
                      className="h-full w-full object-cover animate-camera-drift"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#060913] via-[#060913]/35 to-transparent"
                    />
                  </div>

                  {/* Interactive Rotating Sanskrit Contemplation Sūtra */}
                  <div className="p-3 sm:p-4 lg:p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[9.5px] sm:text-[10px] font-semibold tracking-[0.12em] text-[#F5C96B]">
                        {t("TODAY'S SŪTRA", 'आज का सूत्र-चिन्तन')} ·{' '}
                        <span className="tabular-nums text-[#9BAAC2]">
                          0{epigraphIndex + 1}/0{VEDIC_EPIGRAPHS.length}
                        </span>
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={handlePrevEpigraph}
                          aria-label={t('Previous Sanskrit verse', 'पिछला संस्कृत सूत्र')}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.12] bg-white/[0.05] text-[#D7E2F4] transition-colors active:scale-92 hover:border-[#F2B84B]/60 hover:text-[#FFE29E]"
                        >
                          <ChevronLeft className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={handleNextEpigraph}
                          aria-label={t('Next Sanskrit verse', 'अगला संस्कृत सूत्र')}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.12] bg-white/[0.05] text-[#D7E2F4] transition-colors active:scale-92 hover:border-[#F2B84B]/60 hover:text-[#FFE29E]"
                        >
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={epigraphIndex}
                        initial={{opacity: 0, y: 5}}
                        animate={{opacity: 1, y: 0}}
                        exit={{opacity: 0, y: -5}}
                        transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
                        className="mt-2 space-y-1"
                      >
                        <p className="font-bhojpatra-sa text-[14.5px] sm:text-base font-bold leading-snug text-[#FFE6A8]">
                          ॥ {activeEpigraph.sanskrit} ॥
                        </p>
                        <p className="line-clamp-2 text-[11.5px] sm:text-xs leading-relaxed text-[#C2CEE2]">
                          {language === 'hi' ? activeEpigraph.meaningHi : activeEpigraph.meaningEn}
                        </p>
                        <div className="flex items-center justify-between pt-1 text-[10.5px]">
                          <span className="font-mono font-semibold text-[#82E2FF]">
                            {language === 'hi' ? activeEpigraph.sourceHi : activeEpigraph.sourceEn}
                          </span>
                          <div className="flex items-center gap-1.5">
                            {VEDIC_EPIGRAPHS.map((_, idx) => (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => setEpigraphIndex(idx)}
                                aria-label={`Select epigraph ${idx + 1}`}
                                className={`h-1.5 rounded-full transition-all ${
                                  idx === epigraphIndex
                                    ? 'w-4 bg-[#F2B84B]'
                                    : 'w-1.5 bg-white/25 hover:bg-white/45'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </section>

      <SectionCalligraphyDivider tone="combo" sanskritMotif="वाङ्मय ◇ विज्ञानम्" />

      {/* Two Sovereign Realm Gateways */}
      <section aria-label="Sovereign Knowledge Wings">
        <div className="mb-3 sm:mb-5">
          <h2
            className={`font-display text-lg font-bold sm:text-3xl ${
              isVedicModern ? 'text-[var(--vm-ink,#1C1915)]' : 'text-[#FFF8EC]'
            }`}
          >
            {t('Choose Your Archive Wing', 'ज्ञान धारा का चयन करें')}
          </h2>
          <p
            className={`mt-0.5 sm:mt-1 text-xs sm:text-sm ${
              isVedicModern ? 'text-[var(--vm-ink-muted,#595247)]' : 'text-[#AAB6CA]'
            }`}
          >
            {t(
              'Zero content blending—select either Vāṇmaya or Science to immerse deeply in its authentic domain.',
              'शुद्ध एवं पृथक् अध्ययन—वाङ्मय अथवा विज्ञान धारा में से किसी एक को चुनकर प्रामाणिक अन्वेषण करें।'
            )}
          </p>
        </div>

        {isVedicModern ? (
          <motion.div
            variants={VEDIC_CARD_GRID_VARIANTS}
            initial="hidden"
            whileInView="visible"
            viewport={{once: true, amount: 0.14}}
            className="grid grid-cols-2 gap-2.5 sm:gap-5"
          >
            <motion.div variants={VEDIC_CARD_ITEM_VARIANTS} className="flex">
              <div
                className="flex w-full sm:animate-energy-breathe"
                style={{animationDelay: '0.2s'}}
              >
                <RealmPortalCard
                  realm="vanmaya"
                  onEnter={() => onEnterRealm('vanmaya')}
                  index={0}
                />
              </div>
            </motion.div>
            <motion.div variants={VEDIC_CARD_ITEM_VARIANTS} className="flex">
              <div
                className="flex w-full sm:animate-energy-breathe"
                style={{animationDelay: '1.3s'}}
              >
                <RealmPortalCard
                  realm="science"
                  onEnter={() => onEnterRealm('science')}
                  index={1}
                />
              </div>
            </motion.div>
          </motion.div>
        ) : (
          <div className="grid grid-cols-2 gap-2.5 sm:gap-5">
            <RealmPortalCard
              realm="vanmaya"
              onEnter={() => onEnterRealm('vanmaya')}
              index={0}
            />
            <RealmPortalCard
              realm="science"
              onEnter={() => onEnterRealm('science')}
              index={1}
            />
          </div>
        )}
      </section>

      {/* Dual-Lens Comparative Reader Showcase */}
      {onOpenDualLens && (
        <section
          aria-label={t('Dual-Lens Perspectives', 'द्वि-दृष्टि तुलनात्मक पठन')}
          className={`section-contain border-t pt-5 sm:pt-10 ${
            isVedicModern
              ? 'border-[var(--vm-border,#D8CBB4)]'
              : 'border-white/[0.1]'
          }`}
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p
                className={`text-[11px] sm:text-xs font-medium ${
                  isVedicModern
                    ? 'text-[var(--vm-ink-muted,#595247)]'
                    : 'text-[#96A5BC]'
                }`}
              >
                {t(
                  'Dual-Lens Reader · Vāṇmaya & Science · 12 Curated Inquiries',
                  'द्वि-दृष्टि पठन कक्ष · वाङ्मय व विज्ञान · १२ विषय-संवाद',
                )}
              </p>
              <h2
                className={`mt-1 sm:mt-1.5 font-display text-lg font-bold sm:text-3xl text-balance ${
                  isVedicModern ? 'text-[var(--vm-ink,#1C1915)]' : 'text-[#FFF8EC]'
                }`}
              >
                {t(
                  'Read Any Topic Through Both Lenses',
                  'किसी भी विषय को दोनों दृष्टियों से पढ़ें',
                )}
              </h2>
              <p
                className={`mt-1 text-xs sm:text-sm leading-relaxed ${
                  isVedicModern
                    ? 'text-[var(--vm-ink-muted,#595247)]'
                    : 'text-[#AAB6CA]'
                }`}
              >
                {t(
                  'Toggle smoothly between authentic Vāṇmaya primary texts and modern empirical science without conflating their methods.',
                  'प्रामाणिक वैदिक वाङ्मय और आधुनिक वैज्ञानिक अनुसंधान के बीच सहजता से दृष्टिकोण बदलकर गहराई से अध्ययन करें।',
                )}
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                onOpenDualLens({
                  topicId: DUAL_LENS_TOPICS[0].id,
                  initialLens: 'vanmaya',
                })
              }
              className={`inline-flex min-h-[38px] sm:min-h-[42px] items-center gap-2 self-start rounded-xl border px-3.5 sm:px-4 py-1.5 sm:py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:self-auto sm:text-sm ${
                isVedicModern
                  ? 'border-[#154734] bg-[#154734] text-[#FBF9F4] hover:bg-[#103829]'
                  : 'border-[#F2B84B]/50 bg-[#F2B84B]/16 text-[#FFF0C4] hover:bg-[#F2B84B]/26'
              }`}
            >
              <Columns2 className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
              <span>{t('Open Dual-Lens Reader', 'द्वि-दृष्टि कक्ष खोलें')}</span>
            </button>
          </div>

          {/* 4 Curated Dual-Lens Editorial Cards — Horizontal Snap Shelf on Mobile, 2-Col Grid on Desktop */}
          <div className="android-shelf-rail -mx-3 mt-4 px-3 pb-1 sm:mx-0 sm:mt-6 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0">
            {DUAL_LENS_TOPICS.slice(0, 4).map((topic) => (
              <div
                key={topic.id}
                className={`android-shelf-item flex w-[78vw] max-w-[285px] sm:w-auto sm:max-w-none flex-col justify-between gap-3 sm:gap-4 rounded-xl sm:rounded-2xl border p-3.5 sm:p-5 transition-colors ${
                  isVedicModern
                    ? 'border-[var(--vm-border,#D8CBB4)] bg-[var(--vm-surface,#FCFAF4)] hover:border-[var(--vm-border-strong,#B89862)]'
                    : 'border-white/[0.1] bg-[#080C15]/90 hover:border-white/[0.22]'
                }`}
              >
                <div className="space-y-1.5 sm:space-y-2">
                  <p
                    className={`truncate font-mono text-[10px] sm:text-[11px] tabular-nums ${
                      isVedicModern ? 'text-[#776C5D]' : 'text-[#8C9CB3]'
                    }`}
                  >
                    {topic.indexLabel} ·{' '}
                    <span className="font-sans">
                      {language === 'hi'
                        ? topic.vanmayaAngleHi
                        : topic.vanmayaAngleEn}
                    </span>
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenDualLens({topicId: topic.id, initialLens: 'vanmaya'})
                    }
                    className="block text-left group"
                  >
                    <h3
                      className={`font-display text-base sm:text-xl font-bold leading-snug text-balance transition-colors ${
                        isVedicModern
                          ? 'text-[#1C1915] group-hover:text-[#8A6529]'
                          : 'text-[#FFF8EC] group-hover:text-[#F2C76E]'
                      }`}
                    >
                      {language === 'hi' ? topic.titleHi : topic.titleEn}
                    </h3>
                  </button>
                  <p
                    className={`text-[11.5px] sm:text-xs leading-relaxed line-clamp-2 ${
                      language === 'hi' ? 'font-devanagari' : ''
                    } ${isVedicModern ? 'text-[#5A5247]' : 'text-[#A6B3C7]'}`}
                  >
                    {language === 'hi' ? topic.questionHi : topic.questionEn}
                  </p>
                </div>

                <div
                  className={`flex flex-wrap items-center gap-1.5 sm:gap-2 border-t pt-2.5 sm:pt-3.5 ${
                    isVedicModern ? 'border-[#E6DDD0]' : 'border-white/[0.08]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      onOpenDualLens({topicId: topic.id, initialLens: 'vanmaya'})
                    }
                    className={`inline-flex min-h-[34px] sm:min-h-[38px] items-center gap-1.5 rounded-lg border px-2.5 sm:px-3 py-1 sm:py-1.5 text-[11px] sm:text-xs font-semibold transition-colors whitespace-nowrap ${
                      isVedicModern
                        ? 'border-[#C9B38C] bg-[#F5EFE2] text-[#8A6529] hover:bg-[#ECE2CE]'
                        : 'border-[#F2B84B]/35 bg-[#F2B84B]/10 text-[#FFE29E] hover:bg-[#F2B84B]/20'
                    }`}
                  >
                    <BookOpen className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" />
                    <span>{t('Vāṇmaya Lens', 'वाङ्मय दृष्टि')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenDualLens({topicId: topic.id, initialLens: 'science'})
                    }
                    className={`inline-flex min-h-[34px] sm:min-h-[38px] items-center gap-1.5 rounded-lg border px-2.5 sm:px-3 py-1 sm:py-1.5 text-[11px] sm:text-xs font-semibold transition-colors whitespace-nowrap ${
                      isVedicModern
                        ? 'border-[#B6C9BF] bg-[#EFF5F1] text-[#154734] hover:bg-[#E2ECE6]'
                        : 'border-[#38D4FF]/35 bg-[#38D4FF]/10 text-[#B8F0FF] hover:bg-[#38D4FF]/20'
                    }`}
                  >
                    <Atom className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" />
                    <span>{t('Science Lens', 'विज्ञान दृष्टि')}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Interactive Recharts Cosmological Time-Scale Observatory */}
      <Suspense
        fallback={
          <div
            className={`h-[340px] rounded-2xl border p-6 ${
              isVedicModern
                ? 'border-[var(--vm-border,#D8CBB4)] bg-[var(--vm-surface,#FDFBF4)]'
                : 'border-white/[0.1] bg-[#070B14]/70'
            }`}
          />
        }
      >
        <CosmicTimeScaleComparator onOpenDualLens={onOpenDualLens} />
      </Suspense>

      {/* Pure Wing Highlights Switcher */}
      <section
        aria-label={t('Featured Pure Wing Highlights', 'प्रमुख ग्रन्थ व शोध अंश')}
        className="section-contain"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              className={`font-display text-lg font-bold sm:text-3xl ${
                isVedicModern ? 'text-[var(--vm-ink,#1C1915)]' : 'text-[#FFF8EC]'
              }`}
            >
              {previewRealm === 'vanmaya'
                ? t('Vāṇmaya Granth Highlights', 'वाङ्मय ग्रन्थ प्रमुख अंश')
                : t('Empirical Science Highlights', 'वैज्ञानिक अनुसंधान प्रमुख अंश')}
            </h2>
            <p
              className={`mt-1 text-sm ${
                isVedicModern ? 'text-[var(--vm-ink-muted,#595247)]' : 'text-[#AAB6CA]'
              }`}
            >
              {previewRealm === 'vanmaya'
                ? t(
                    '4 Vedas, Brāhmaṇas & Āraṇyakas, 108 Canonical Upaniṣads, 6 Vedāṅgas, 6 Darśanas, Sūtras & Itihāsa.',
                    'चतुर्वेद, ब्राह्मण व आरण्यक, १०८ उपनिषद्, षड्वेदाङ्ग, षड्दर्शन, सूत्र साहित्य व इतिहास।'
                  )
                : t(
                    'Strictly modern empirical physics, cosmology, neuroscience, and biology.',
                    'ब्रह्माण्डिकी, तन्त्रिका विज्ञान, क्वाण्टम भौतिकी एवं जटिल जैव प्रणाली।'
                  )}
            </p>
          </div>

          {/* Segmented Switcher */}
          <div
            role="tablist"
            aria-label="Preview pure archive wing"
            className={`inline-grid w-full grid-cols-2 gap-1 rounded-xl sm:rounded-2xl border p-1 sm:p-1.5 sm:w-auto ${
              isVedicModern
                ? 'border-[var(--vm-border,#D8CBB4)] bg-[var(--vm-surface-2,#F2EADB)]'
                : 'border-white/[0.12] bg-[#090D18]/92 shadow-[0_0_20px_rgba(0,0,0,0.45)]'
            }`}
          >
            <motion.button
              type="button"
              role="tab"
              whileTap={{scale: 0.95}}
              aria-selected={previewRealm === 'vanmaya'}
              onClick={() => handlePreviewSwitch('vanmaya')}
              className={`relative min-h-[36px] sm:min-h-[42px] whitespace-nowrap rounded-lg sm:rounded-xl px-4 sm:px-5 py-1.5 sm:py-2 text-xs font-semibold transition-colors sm:text-sm ${
                isVedicModern
                  ? previewRealm === 'vanmaya'
                    ? 'text-[#FBF9F4]'
                    : 'text-[var(--vm-ink-muted,#595247)] hover:text-[var(--vm-ink,#1C1915)]'
                  : previewRealm === 'vanmaya'
                    ? 'text-[#FFF2D2]'
                    : 'text-[#9BA8BE] hover:text-[#FFF8EC]'
              }`}
            >
              {previewRealm === 'vanmaya' ? (
                <motion.span
                  layoutId="homeShowcaseSwitch"
                  transition={{type: 'spring', stiffness: 450, damping: 30}}
                  className={
                    isVedicModern
                      ? 'absolute inset-0 rounded-lg sm:rounded-xl bg-[var(--vm-gold,#9A6B22)] shadow-sm'
                      : 'absolute inset-0 rounded-lg sm:rounded-xl border border-[#F2B84B]/65 bg-[#F2B84B]/20 shadow-[0_0_18px_rgba(242,184,75,0.3)]'
                  }
                />
              ) : null}
              <span className="relative z-10">{t('Vāṇmaya', 'वाङ्मय')}</span>
            </motion.button>

            <motion.button
              type="button"
              role="tab"
              whileTap={{scale: 0.95}}
              aria-selected={previewRealm === 'science'}
              onClick={() => handlePreviewSwitch('science')}
              className={`relative min-h-[36px] sm:min-h-[42px] whitespace-nowrap rounded-lg sm:rounded-xl px-4 sm:px-5 py-1.5 sm:py-2 text-xs font-semibold transition-colors sm:text-sm ${
                isVedicModern
                  ? previewRealm === 'science'
                    ? 'text-[#FBF9F4]'
                    : 'text-[var(--vm-ink-muted,#595247)] hover:text-[var(--vm-ink,#1C1915)]'
                  : previewRealm === 'science'
                    ? 'text-[#D6F5FF]'
                    : 'text-[#9BA8BE] hover:text-[#FFF8EC]'
              }`}
            >
              {previewRealm === 'science' ? (
                <motion.span
                  layoutId="homeShowcaseSwitch"
                  transition={{type: 'spring', stiffness: 450, damping: 30}}
                  className={
                    isVedicModern
                      ? 'absolute inset-0 rounded-lg sm:rounded-xl bg-[var(--vm-accent,#134633)] shadow-sm'
                      : 'absolute inset-0 rounded-lg sm:rounded-xl border border-[#38D4FF]/65 bg-[#38D4FF]/20 shadow-[0_0_18px_rgba(56,212,255,0.3)]'
                  }
                />
              ) : null}
              <span className="relative z-10">{t('Science', 'विज्ञान')}</span>
            </motion.button>
          </div>
        </div>

        {previewRealm === 'science' && previewEntries.length === 0 && (isUniverseLoading || universeError) ? (
          <div
            className={
              isVedicModern
                ? 'mt-4 sm:mt-6 rounded-2xl border border-[var(--vm-border,#D8CBB4)] bg-[var(--vm-surface,#FDFBF4)] p-5 sm:p-6 text-center'
                : 'mt-4 sm:mt-6 rounded-2xl border border-[#38D4FF]/25 bg-[#0B0F1A]/86 p-5 sm:p-6 text-center'
            }
          >
            <p
              className={`font-display text-base sm:text-lg font-semibold ${
                isVedicModern ? 'text-[var(--vm-ink,#1C1915)]' : 'text-[#FFF8EC]'
              }`}
            >
              {universeError
                ? t('Unable to load Science previews', 'विज्ञान प्रविष्टियाँ लोड नहीं हो सकीं')
                : t('Loading Science previews...', 'विज्ञान प्रविष्टियाँ लोड हो रही हैं...')}
            </p>
            {universeError ? (
              <button
                type="button"
                onClick={() => void retryUniverseData()}
                className={
                  isVedicModern
                    ? 'mt-3 inline-flex min-h-[38px] items-center rounded-xl border border-[#154734]/35 bg-[#154734] px-4 py-1.5 text-xs font-semibold text-[#FBF9F4] hover:bg-[#103829]'
                    : 'mt-3 inline-flex min-h-[38px] items-center rounded-xl border border-[#38D4FF]/45 bg-[#38D4FF]/15 px-4 py-1.5 text-xs font-semibold text-[#E0F8FF] hover:bg-[#38D4FF]/25'
                }
              >
                {t('Retry', 'पुनः प्रयास करें')}
              </button>
            ) : null}
          </div>
        ) : (
          <div
            key={previewRealm}
            className="android-shelf-rail -mx-3 mt-4 px-3 pb-2 sm:mx-0 sm:mt-6 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3"
          >
            {previewEntries.map((entry, idx) => (
              <div
                key={entry.id}
                className="android-shelf-item flex w-[68vw] max-w-[248px] sm:w-auto sm:max-w-none"
              >
                <EntryCard
                  entry={entry}
                  index={idx}
                  isSaved={isEntrySaved(entry.id)}
                  onOpen={onOpenEntry}
                  onOpenDualLens={
                    onOpenDualLens
                      ? (selected) =>
                          onOpenDualLens({entry: selected, initialLens: selected.realm})
                      : undefined
                  }
                  onToggleSave={onToggleSave}
                  layoutMode="shelf"
                />
              </div>
            ))}
          </div>
        )}

        <div className="mt-6 flex justify-end">
          <motion.button
            type="button"
            whileHover={{x: 3}}
            whileTap={{scale: 0.96}}
            onClick={() => onEnterRealm(previewRealm)}
            className={`inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl border px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
              isVedicModern
                ? previewRealm === 'vanmaya'
                  ? 'border-[var(--vm-border-strong,#B89862)] bg-[var(--vm-surface-2,#F2EADB)] text-[var(--vm-ink,#1C1915)] hover:border-[var(--vm-gold,#9A6B22)]'
                  : 'border-[var(--vm-accent,#134633)]/35 bg-[var(--vm-accent-soft,rgba(19,70,51,0.08))] text-[var(--vm-accent,#134633)] hover:border-[var(--vm-accent,#134633)]'
                : previewRealm === 'vanmaya'
                  ? 'border-[#F2B84B]/45 bg-[#F2B84B]/12 text-[#FFE099] hover:border-[#F2B84B]/80 hover:shadow-[0_0_18px_rgba(242,184,75,0.26)]'
                  : 'border-[#38D4FF]/45 bg-[#38D4FF]/12 text-[#B8F0FF] hover:border-[#38D4FF]/80 hover:shadow-[0_0_18px_rgba(56,212,255,0.26)]'
            }`}
          >
            <span>
              {previewRealm === 'vanmaya'
                ? t('Open Full Vāṇmaya Archive', 'सम्पूर्ण वाङ्मय ग्रन्थ संग्रह खोलें')
                : t('Open Full Science Archive', 'सम्पूर्ण वैज्ञानिक शोध संग्रह खोलें')}
            </span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </motion.button>
        </div>
      </section>
    </div>
  );
});
