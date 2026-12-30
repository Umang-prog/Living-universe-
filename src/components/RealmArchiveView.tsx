import {lazy, memo, Suspense, useEffect, useMemo, useState} from 'react';
import {Atom, BookOpen, Search, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {
  SCIENCE_CATEGORIES,
  SCIENCE_ENTRIES,
  SCIENCE_PILLARS,
  TOPIC_BACKDROPS,
  useUniverseData,
  VANMAYA_CATEGORIES,
  VANMAYA_ENTRIES,
  VANMAYA_LINEAGES,
  WORLD_BACKDROPS,
} from '../data/universeData';
import type {
  ArchiveEntry,
  RealmType,
  ScienceCategory,
  VanmayaCategory,
} from '../types/universe';
import {useLanguage} from '../context/LanguageContext';
import {useTheme} from '../context/ThemeContext';
import {EntryCard} from './EntryCard';
import {
  CyberVedicFrame,
  SacredMandalaCrest,
  SectionCalligraphyDivider,
} from './HudFrame';
import {getResponsiveImageProps} from '../utils/responsiveImage';

const vedicCelestialChart = '/src/assets/images/vedic_bhojpatra_celestial_1796180470140.webp';
const CosmicTimeScaleComparator = lazy(
  () => import('./CosmicTimeScaleComparator'),
);

interface RealmArchiveViewProps {
  realm: RealmType;
  onOpenEntry: (entry: ArchiveEntry) => void;
  onOpenDualLens?: (entry: ArchiveEntry) => void;
  isEntrySaved: (entryId: string) => boolean;
  onToggleSave: (entryId: string, realm: RealmType) => void;
  onTopicBackdropChange?: (imageUrl: string | null) => void;
}

export const RealmArchiveView = memo(function RealmArchiveView({
  realm,
  onOpenEntry,
  onOpenDualLens,
  isEntrySaved,
  onToggleSave,
  onTopicBackdropChange,
}: RealmArchiveViewProps) {
  const {language, t} = useLanguage();
  const {isVedicModern} = useTheme();
  const {
    version: dataVersion,
    isLoading: isUniverseLoading,
    error: universeError,
    retry: retryUniverseData,
  } = useUniverseData();
  const isVanmaya = realm === 'vanmaya';
  const [vanmayaCat, setVanmayaCat] = useState<VanmayaCategory>('all');
  const [scienceCat, setScienceCat] = useState<ScienceCategory>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    setQuery('');
  }, [realm]);

  const activeCategory = isVanmaya ? vanmayaCat : scienceCat;
  const activeTopicBackdrop = useMemo(() => {
    const key = `${realm}:${activeCategory}`;
    return TOPIC_BACKDROPS[key] || WORLD_BACKDROPS[realm] || WORLD_BACKDROPS.home;
  }, [realm, activeCategory]);

  useEffect(() => {
    onTopicBackdropChange?.(activeTopicBackdrop?.imageUrl ?? null);
  }, [activeTopicBackdrop?.imageUrl, onTopicBackdropChange]);

  const filteredEntries = useMemo<ArchiveEntry[]>(() => {
    const q = query.trim().toLowerCase();
    if (isVanmaya) {
      return VANMAYA_ENTRIES.filter((item) => {
        if (vanmayaCat !== 'all' && item.category !== vanmayaCat) {
          return false;
        }
        if (!q) return true;
        return [
          item.title,
          item.titleHi || '',
          item.subtitle,
          item.subtitleHi || '',
          item.granth,
          item.tradition,
          item.keyTerm,
          item.categoryLabel,
        ]
          .join(' ')
          .toLowerCase()
          .includes(q);
      });
    }

    return SCIENCE_ENTRIES.filter((item) => {
      if (scienceCat !== 'all' && item.category !== scienceCat) return false;
      if (!q) return true;
      return [
        item.title,
        item.titleHi || '',
        item.subtitle,
        item.subtitleHi || '',
        item.discipline,
        item.primaryPrinciple,
        item.categoryLabel,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [isVanmaya, vanmayaCat, scienceCat, query, dataVersion]);

  const categories = useMemo(() => {
    const list = isVanmaya ? VANMAYA_CATEGORIES : SCIENCE_CATEGORIES;
    return list.map((c) => ({
      ...c,
      label: language === 'hi' ? c.labelHi : c.label,
    }));
  }, [isVanmaya, language]);

  const pillars = isVanmaya ? VANMAYA_LINEAGES : SCIENCE_PILLARS;

  return (
    <div className="space-y-3.5 sm:space-y-14">
      {/* Realm Sanctuary Header */}
      <section className="pt-1 sm:pt-9">
        <motion.div
          initial={{opacity: 0, y: 10}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.24, ease: [0.22, 1, 0.36, 1]}}
          className={
            isVedicModern
              ? 'vedic-modern-hero-shell relative overflow-hidden rounded-2xl sm:rounded-3xl border p-3 sm:p-9'
              : `relative overflow-hidden rounded-2xl sm:rounded-3xl border bg-[#090D17]/88 sm:bg-[#090D17]/40 p-3 shadow-[0_10px_28px_rgba(0,0,0,0.48)] sm:shadow-[0_20px_54px_rgba(0,0,0,0.6)] sm:backdrop-blur-xl sm:p-9 ${
                  isVanmaya ? 'border-[#F2B84B]/38' : 'border-[#38D4FF]/38'
                }`
          }
        >
          {/* Background Artwork Layer */}
          {isVedicModern ? (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              <img
                {...getResponsiveImageProps(vedicCelestialChart, '(max-width: 1024px) 100vw, 1280px')}
                alt=""
                decoding="async"
                className="h-full w-full object-cover object-right opacity-[0.38] sm:opacity-[0.44] sm:mix-blend-multiply"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(106deg, var(--vm-scrim-start, rgba(253,251,244,0.92)) 0%, var(--vm-scrim-mid, rgba(248,242,228,0.72)) 54%, var(--vm-scrim-end, rgba(239,229,208,0.34)) 100%)',
                }}
              />
            </div>
          ) : (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              <AnimatePresence mode="sync">
                <motion.div
                  key={activeTopicBackdrop.imageUrl}
                  initial={{opacity: 0}}
                  animate={{opacity: 0.78}}
                  exit={{opacity: 0}}
                  transition={{duration: 0.75, ease: 'easeOut'}}
                  className="absolute inset-0"
                >
                  <img
                    {...getResponsiveImageProps(activeTopicBackdrop.imageUrl, '(max-width: 1024px) 100vw, 1280px')}
                    alt={activeTopicBackdrop.imageAlt}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover sm:animate-camera-drift"
                  />
                </motion.div>
              </AnimatePresence>
              <div
                className="absolute inset-0"
                style={{
                  background: isVanmaya
                    ? 'linear-gradient(105deg, rgba(9, 12, 20, 0.78) 0%, rgba(16, 11, 6, 0.42) 55%, rgba(9, 12, 20, 0.20) 100%)'
                    : 'linear-gradient(105deg, rgba(6, 10, 18, 0.78) 0%, rgba(6, 16, 28, 0.42) 55%, rgba(6, 10, 18, 0.20) 100%)',
                }}
              />
            </div>
          )}

          <div className="hidden sm:block pointer-events-none">
            <CyberVedicFrame
              tone={isVanmaya ? 'gold' : 'cyan'}
              activeTrails={!isVedicModern}
              corners="ornate"
            />
          </div>

          <div className="relative z-10 flex flex-col gap-4 sm:gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div
                className={`hidden sm:inline-flex items-center gap-2.5 text-xs font-semibold tracking-wider sm:text-sm ${
                  isVedicModern
                    ? isVanmaya
                      ? 'text-[#8A6529]'
                      : 'text-[#154734]'
                    : isVanmaya
                      ? 'text-[#F7D184]'
                      : 'text-[#82E2FF]'
                }`}
              >
                <SacredMandalaCrest
                  size="sm"
                  tone={isVanmaya ? 'gold' : 'cyan'}
                />
                <span>
                  {isVanmaya
                    ? t(
                        'Vāṇmaya Wing · Pure Classical Sanskrit Wisdom',
                        'वाङ्मय धारा · विशुद्ध वैदिक एवं शास्त्रीय ज्ञान',
                      )
                    : t(
                        'Science Wing · Pure Modern Empirical Science',
                        'विज्ञान धारा · विशुद्ध आधुनिक प्रायोगिक विज्ञान',
                      )}
                </span>
              </div>

              <div className="sm:mt-3 flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                <h1
                  className={`font-display text-[21px] leading-[1.12] font-bold sm:text-6xl ${
                    isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF8EC]'
                  }`}
                >
                  {isVanmaya ? t('Vāṇmaya', 'वाङ्मय') : t('Science', 'विज्ञान')}
                </h1>
                {isVanmaya ? (
                  <span
                    className={`font-devanagari text-base font-medium sm:text-3xl ${
                      isVedicModern ? 'text-[#8A6529]' : 'text-[#F2B84B]/85'
                    }`}
                  >
                    {language === 'hi' ? 'Vāṇmaya' : 'वाङ्मय'}
                  </span>
                ) : (
                  <span
                    className={`font-mono text-xs tracking-widest sm:text-base ${
                      isVedicModern ? 'text-[#154734]' : 'text-[#38D4FF]/85'
                    }`}
                  >
                    {t('OBSERVATORY ARCHIVE', 'वैज्ञानिक वेधशाला संग्रह')}
                  </span>
                )}
              </div>

              <p
                className={`mt-1.5 sm:mt-3 line-clamp-2 sm:line-clamp-none text-xs leading-relaxed sm:text-lg ${
                  isVedicModern ? 'text-[#4E4940]' : 'text-[#CFD8E8]'
                }`}
              >
                {isVanmaya
                  ? t(
                      'Classical Sanskrit Canon: 4 Vedas (incl. Śukla & Kṛṣṇa Yajurveda), Brāhmaṇas & Āraṇyakas, 108 Canonical Upaniṣads, Six Vedāṅgas, Six Darśanas, Sūtra Literature, Itihāsa (Rāmāyaṇa, Mahābhārata & Gītās), and Yoga & Tantra.',
                      'वैदिक वाङ्मय के मूल ग्रन्थ: ४ वेद (शुक्ल-कृष्ण यजुर्वेद सहित), ब्राह्मण व आरण्यक, १०८ उपनिषद्, षड्वेदाङ्ग, षड्दर्शन, सूत्र साहित्य, इतिहास (रामायण-महाभारत व गीता) एवं योग-तन्त्र।'
                    )
                  : t(
                      'Quantum field fluctuations, observational cosmology, predictive neuroscience, morphogenesis, relativistic spacetime, and mitochondrial bioenergetics—strictly empirical.',
                      'क्वाण्टम क्षेत्र, ब्रह्माण्डिकी, तन्त्रिका संज्ञान, मॉर्फोजेनेसिस तथा सामान्य सापेक्षता—विशुद्ध प्रायोगिक अध्ययन।'
                    )}
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Lineages / Pillars Strip: Horizontal Snap Rail on Mobile, 4-Col Grid on Desktop */}
      <section
        aria-label={isVanmaya ? 'Vāṇmaya Traditions' : 'Scientific Pillars'}
        className="android-shelf-rail -mx-3 px-3 pb-1 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 sm:gap-4 lg:grid-cols-4"
      >
        {pillars.map((item, idx) => (
          <motion.div
            key={item.name}
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            transition={{
              duration: 0.34,
              delay: idx * 0.05,
              ease: [0.16, 1, 0.3, 1],
            }}
            whileHover={{y: isVedicModern ? -2 : -4}}
            className={
              isVedicModern
                ? `android-shelf-item card-contain w-[176px] sm:w-auto group relative overflow-hidden rounded-xl sm:rounded-2xl border bg-[#FBF9F4] p-3 sm:p-5 shadow-[0_3px_12px_rgba(28,27,24,0.05)] transition-colors ${
                    isVanmaya
                      ? 'border-[#D8CEBC] hover:border-[#8A6529]/55'
                      : 'border-[#D3DBD6] hover:border-[#154734]/50'
                  }`
                : `android-shelf-item card-contain w-[176px] sm:w-auto group relative overflow-hidden rounded-xl sm:rounded-2xl border bg-[#0A0E18]/94 sm:bg-[#0A0E18]/86 p-3 sm:p-5 sm:backdrop-blur-xl transition-colors ${
                    isVanmaya
                      ? 'border-[#F2B84B]/26 hover:border-[#F2B84B]/60'
                      : 'border-[#38D4FF]/26 hover:border-[#38D4FF]/60'
                  }`
            }
          >
            {item.imageUrl && !isVedicModern ? (
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                <img
                  {...getResponsiveImageProps(item.imageUrl, '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px')}
                  alt={item.imageAlt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover opacity-35 transition-transform duration-700 ease-out group-hover:scale-105 group-hover:opacity-48"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: isVanmaya
                      ? 'linear-gradient(155deg, rgba(10, 12, 20, 0.62) 0%, rgba(12, 10, 8, 0.84) 55%, rgba(8, 10, 16, 0.94) 100%)'
                      : 'linear-gradient(155deg, rgba(7, 12, 22, 0.62) 0%, rgba(6, 13, 24, 0.84) 55%, rgba(6, 10, 18, 0.94) 100%)',
                  }}
                />
              </div>
            ) : null}

            {isVedicModern ? (
              <div
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-[2px] ${
                  isVanmaya
                    ? 'bg-gradient-to-r from-[#8A6529]/55 via-[#C4A56B]/30 to-transparent'
                    : 'bg-gradient-to-r from-[#154734]/60 via-[#2E6B53]/25 to-transparent'
                }`}
              />
            ) : (
              <CyberVedicFrame
                tone={isVanmaya ? 'gold' : 'cyan'}
                activeTrails={idx % 2 === 0}
              />
            )}

            <div className="relative z-10">
              <p
                className={`font-mono text-[10px] sm:text-xs tabular-nums font-semibold truncate ${
                  isVedicModern
                    ? isVanmaya
                      ? 'text-[#8A6529]'
                      : 'text-[#154734]'
                    : isVanmaya
                      ? 'text-[#F5C96B]'
                      : 'text-[#7CE4FF]'
                }`}
              >
                {item.meta}
              </p>
              <h2
                className={`mt-1 sm:mt-1.5 font-display text-base sm:text-xl font-bold leading-snug ${
                  isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF8EC]'
                }`}
              >
                {language === 'hi' ? item.nameHi : item.name}
              </h2>
              <p
                className={`mt-1 sm:mt-2 text-[11.5px] sm:text-sm leading-relaxed line-clamp-2 sm:line-clamp-none ${
                  isVedicModern ? 'text-[#5C564D]' : 'text-[#C6D0E2]'
                }`}
              >
                {language === 'hi' ? item.focusHi : item.focus}
              </p>
            </div>
          </motion.div>
        ))}
      </section>

      <div className="hidden sm:block">
        <SectionCalligraphyDivider
          tone={isVanmaya ? 'gold' : 'cyan'}
          sanskritMotif={isVanmaya ? 'ग्रन्थसंग्रहः' : undefined}
        />
      </div>

      {/* Interactive Vedic vs. Astrophysics Time-Scale Chart inside Science & Cosmology */}
      {!isVanmaya && (scienceCat === 'all' || scienceCat === 'cosmos') && (
        <Suspense
          fallback={
            <div
              className={`h-[340px] rounded-2xl border p-6 ${
                isVedicModern
                  ? 'border-[#D8CEBC] bg-[#FBF9F4]'
                  : 'border-white/[0.1] bg-[#070B14]/70'
              }`}
            />
          }
        >
          <CosmicTimeScaleComparator compact />
        </Suspense>
      )}

      {/* Filter Chips Rail + Search + Entries Grid */}
      <section aria-label="Archive Entries">
        <div className="flex flex-col gap-2.5 sm:gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2">
            {isVanmaya ? (
              <BookOpen
                className={`h-4 w-4 shrink-0 ${
                  isVedicModern ? 'text-[#8A6529]' : 'text-[#F5C96B]'
                }`}
              />
            ) : (
              <Atom
                className={`h-4 w-4 shrink-0 ${
                  isVedicModern ? 'text-[#154734]' : 'text-[#7CE4FF]'
                }`}
              />
            )}
            <h2
              className={`font-display text-lg font-bold sm:text-3xl ${
                isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF8EC]'
              }`}
            >
              {isVanmaya
                ? t('Granth & Philosophy Catalog', 'ग्रन्थ एवं दर्शन सूची')
                : t('Scientific Research Catalog', 'वैज्ञानिक शोध ग्रन्थावली')}
            </h2>
          </div>

          <div className="relative w-full md:w-72">
            <Search
              aria-hidden="true"
              className={`pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 ${
                isVedicModern ? 'text-[#7A7164]' : 'text-[#7E8CA4]'
              }`}
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isVanmaya
                  ? t('Search granths, verses, terms...', 'ग्रन्थ, सूत्र, पारिभाषिक पद खोजें...')
                  : t('Search fields, laws, phenomena...', 'सिद्धांत, नियम, प्रभाव खोजें...')
              }
              aria-label={`Filter ${realm} entries`}
              className={
                isVedicModern
                  ? `h-10 sm:h-11 w-full rounded-xl sm:rounded-2xl border border-[#D8CEBC] bg-[#FBF9F4] pr-9 pl-9 sm:pl-10 text-sm text-[#1C1B18] placeholder:text-[#7E7668] shadow-[inset_0_1px_2px_rgba(28,27,24,0.04)] focus:outline-none ${
                      isVanmaya
                        ? 'focus:border-[#8A6529]'
                        : 'focus:border-[#154734]'
                    }`
                  : `h-10 sm:h-11 w-full rounded-xl sm:rounded-2xl border border-white/[0.14] bg-[#080C15]/92 pr-9 pl-9 sm:pl-10 text-sm text-[#FFF8EC] placeholder:text-[#78859C] focus:outline-none ${
                      isVanmaya
                        ? 'focus:border-[#F2B84B]/70'
                        : 'focus:border-[#38D4FF]/70'
                    }`
              }
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className={`absolute top-1/2 right-2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg ${
                  isVedicModern
                    ? 'text-[#6E6659] hover:text-[#1C1B18]'
                    : 'text-[#8E99AD] hover:text-[#FFF8EC]'
                }`}
              >
                <X className="h-4 w-4" />
              </button>
            ) : null}
          </div>
        </div>

        {/* Sticky Translucent Category Filter Rail Docked Beneath TopBar */}
        <div
          className={`sticky top-[42px] lg:top-14 z-20 -mx-3 mt-2.5 px-3 py-2 backdrop-blur-xl transition-colors sm:-mx-6 sm:mt-4 sm:px-6 lg:-mx-8 lg:px-8 ${
            isVedicModern
              ? 'border-b border-[var(--vm-border,#D8CBB4)]/70 bg-[var(--vm-bg,#F5F0E3)]/88'
              : 'border-b border-white/[0.08] bg-[#05070E]/82'
          }`}
        >
          <div
            role="tablist"
            aria-label="Filter by category"
            className="no-scrollbar flex gap-1.5 sm:gap-2 overflow-x-auto"
          >
          {categories.map((cat) => {
            const active = activeCategory === cat.key;
            return (
              <motion.button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={active}
                whileTap={{scale: 0.94}}
                onClick={() =>
                  isVanmaya
                    ? setVanmayaCat(cat.key as VanmayaCategory)
                    : setScienceCat(cat.key as ScienceCategory)
                }
                className={
                  isVedicModern
                    ? `relative min-h-[36px] sm:min-h-[42px] shrink-0 whitespace-nowrap rounded-xl border px-3 py-1.5 sm:px-4 sm:py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#154734] sm:text-sm ${
                        active
                          ? isVanmaya
                            ? 'border-[#8A6529] text-[#FBF9F4]'
                            : 'border-[#154734] text-[#FBF9F4]'
                          : 'border-[#D8CEBC] bg-[#FBF9F4] text-[#4E4940] hover:border-[#8A6529]/55 hover:text-[#1C1B18]'
                      }`
                    : `relative min-h-[36px] sm:min-h-[42px] shrink-0 whitespace-nowrap rounded-xl border px-3 py-1.5 sm:px-4 sm:py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#F2B84B] sm:text-sm ${
                        active
                          ? isVanmaya
                            ? 'border-[#F2B84B]/75 text-[#FFF7E2]'
                            : 'border-[#38D4FF]/75 text-[#E0F8FF]'
                          : 'border-white/[0.12] bg-[#0B0F1A]/80 text-[#9FAAC0] hover:border-white/[0.26] hover:text-[#FFF8EC]'
                      }`
                }
              >
                {active ? (
                  <motion.span
                    layoutId={`realmChipGlow-${realm}`}
                    transition={{type: 'spring', stiffness: 450, damping: 30}}
                    className={
                      isVedicModern
                        ? `absolute inset-0 rounded-xl ${
                            isVanmaya ? 'bg-[#8A6529]' : 'bg-[#154734]'
                          }`
                        : `absolute inset-0 rounded-xl ${
                            isVanmaya
                              ? 'bg-[#F2B84B]/22 shadow-[0_0_20px_rgba(242,184,75,0.3)]'
                              : 'bg-[#38D4FF]/22 shadow-[0_0_20px_rgba(56,212,255,0.3)]'
                          }`
                    }
                  />
                ) : null}
                <span className="relative z-10">
                  {language === 'hi' && cat.labelHi ? cat.labelHi : cat.label}
                </span>
              </motion.button>
            );
          })}
          </div>
        </div>

        {/* Results Grid */}
        {!isVanmaya && SCIENCE_ENTRIES.length === 0 && (isUniverseLoading || universeError) ? (
          <div
            className={
              isVedicModern
                ? 'mt-7 rounded-2xl border border-[#D8CEBC] bg-[#FBF9F4] p-8 text-center'
                : 'mt-7 rounded-2xl border border-[#38D4FF]/25 bg-[#0B0F1A]/86 p-8 text-center'
            }
          >
            <p
              className={`font-display text-2xl ${
                isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF8EC]'
              }`}
            >
              {universeError
                ? t('Unable to load Science archive', 'विज्ञान संग्रह लोड नहीं हो सका')
                : t('Loading Science archive...', 'विज्ञान संग्रह लोड हो रहा है...')}
            </p>
            <p
              className={`mt-1.5 text-sm ${
                isVedicModern ? 'text-[#5C564D]' : 'text-[#9DA8BC]'
              }`}
            >
              {universeError
                ? t(
                    'The external science dataset could not be fetched. Please check your connection and try again.',
                    'बाह्य विज्ञान डेटा फ़ाइल प्राप्त नहीं हो सकी। कृपया कनेक्शन जाँचें और पुनः प्रयास करें।',
                  )
                : t(
                    'Fetching bilingual research briefs and scientific studies.',
                    'द्विभाषी वैज्ञानिक शोध-पत्र लोड किए जा रहे हैं।',
                  )}
            </p>
            {universeError ? (
              <button
                type="button"
                onClick={() => void retryUniverseData()}
                className={
                  isVedicModern
                    ? 'mt-4 inline-flex min-h-[44px] items-center rounded-xl border border-[#154734]/35 bg-[#154734] px-4 py-2 text-xs font-semibold text-[#FBF9F4] hover:bg-[#103829]'
                    : 'mt-4 inline-flex min-h-[44px] items-center rounded-xl border border-[#38D4FF]/45 bg-[#38D4FF]/15 px-4 py-2 text-xs font-semibold text-[#E0F8FF] hover:bg-[#38D4FF]/25'
                }
              >
                {t('Retry Loading', 'पुनः प्रयास करें')}
              </button>
            ) : null}
          </div>
        ) : filteredEntries.length === 0 ? (
          <div
            className={
              isVedicModern
                ? 'mt-7 rounded-2xl border border-[#D8CEBC] bg-[#FBF9F4] p-8 text-center'
                : 'mt-7 rounded-2xl border border-white/[0.1] bg-[#0B0F1A]/86 p-8 text-center'
            }
          >
            <p
              className={`font-display text-2xl ${
                isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF8EC]'
              }`}
            >
              {t(`No entries match “${query}”`, `“${query}” से मिलती कोई प्रविष्टि नहीं मिली`)}
            </p>
            <p
              className={`mt-1.5 text-sm ${
                isVedicModern ? 'text-[#5C564D]' : 'text-[#9DA8BC]'
              }`}
            >
              {t(
                'Try a different keyword or reset the filters to view all entries.',
                'कृपया अन्य शब्द से खोजें अथवा सभी प्रविष्टियाँ देखने के लिए फ़िल्टर रीसेट करें।',
              )}
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                if (isVanmaya) setVanmayaCat('all');
                else setScienceCat('all');
              }}
              className={
                isVedicModern
                  ? 'mt-4 inline-flex min-h-[44px] items-center rounded-xl border border-[#154734]/35 bg-[#154734] px-4 py-2 text-xs font-semibold text-[#FBF9F4] hover:bg-[#103829]'
                  : 'mt-4 inline-flex min-h-[44px] items-center rounded-xl border border-white/[0.18] px-4 py-2 text-xs font-semibold text-[#FFF8EC] hover:bg-white/[0.08]'
              }
            >
              {t('Reset Filters', 'फ़िल्टर रीसेट करें')}
            </button>
          </div>
        ) : (
          <div className="mt-3.5 sm:mt-5 cq-grid-cards">
            {filteredEntries.map((entry, idx) => (
              <EntryCard
                key={entry.id}
                entry={entry}
                index={idx}
                isSaved={isEntrySaved(entry.id)}
                onOpen={onOpenEntry}
                onOpenDualLens={onOpenDualLens}
                onToggleSave={onToggleSave}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
});
