import {memo, useEffect, useMemo, useRef, useState} from 'react';
import {
  Atom,
  BookOpen,
  ChevronRight,
  Library,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {useLanguage} from '../context/LanguageContext';
import {useTheme} from '../context/ThemeContext';
import {LEARNING_BOOKS, type LearningBook} from '../data/learningBooksData';
import {
  ATHARVAVEDA_SAMHITA_ID,
  loadShaunakaIndex,
  type ShaunakaIndexData,
} from '../data/atharvaveda/shaunaka';
import {
  ATHARVAVEDA_PAIPPALADA_SAMHITA_ID,
  loadPaippaladaIndex,
  type PaippaladaIndexData,
} from '../data/atharvaveda/paippalada';
import {
  ATHARVAVEDA_SAMHITA_ENTRIES,
  VEDAS_ARANYAKAS_COMPLETE_ID,
  VEDAS_SUB_ENTRIES,
} from '../data/vedas';
import {SCIENCE_ENTRIES, useUniverseData, VANMAYA_ENTRIES} from '../data/universeData';
import type {ArchiveEntry, ScienceEntry, VanmayaEntry} from '../types/universe';
import {MobileBottomSheet} from './MobileBottomSheet';
import {ResilientImage} from './ResilientImage';

type SearchScope = 'all' | 'vanmaya' | 'science' | 'books';

export interface EntryNavigationTarget {
  vedaSubId?: string | null;
  atharvaSamhita?: 'shaunaka' | 'paippalada' | null;
  atharvaKandaNum?: number | null;
}

interface GlobalSearchSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenEntry: (entry: ArchiveEntry, navTarget?: EntryNavigationTarget) => void;
  onOpenBook: (bookId: string) => void;
}

interface SearchResultItem {
  id: string;
  kind: 'vanmaya' | 'science' | 'book';
  title: string;
  subtitle: string;
  badge: string;
  meta: string;
  imageUrl: string;
  imageAlt: string;
  entry?: ArchiveEntry;
  navTarget?: EntryNavigationTarget;
  book?: LearningBook;
  score: number;
}

const QUICK_SUGGESTIONS = [
  {en: 'Atharvaveda', hi: 'अथर्ववेद'},
  {en: 'Ṛgveda', hi: 'ऋग्वेद'},
  {en: 'Upaniṣads', hi: 'उपनिषद्'},
  {en: 'Bhagavad Gītā', hi: 'भगवद्गीता'},
  {en: 'Quantum', hi: 'क्वांटम'},
  {en: 'Neuroscience', hi: 'मस्तिष्क'},
  {en: 'Mindset', hi: 'संकल्प'},
  {en: 'Śulba Sūtra', hi: 'शुल्व सूत्र'},
];

function matchVanmayaEntry(
  entry: VanmayaEntry,
  q: string,
  isHi: boolean,
): SearchResultItem | null {
  const title = isHi ? entry.titleHi : entry.title;
  const subtitle = isHi ? entry.subtitleHi : entry.subtitle;
  const badge = isHi ? entry.categoryLabelHi : entry.categoryLabel;
  const granth = isHi ? entry.granthHi : entry.granth;

  const primaryFields = [
    entry.title,
    entry.titleHi,
    entry.granth,
    entry.granthHi,
    entry.categoryLabel,
    entry.categoryLabelHi,
    entry.keyTerm,
    entry.keyTermHi || '',
  ]
    .join(' ')
    .toLowerCase();

  const secondaryFields = [
    entry.subtitle,
    entry.subtitleHi,
    entry.tradition,
    entry.traditionHi,
    entry.sanskritDevanagari,
    entry.sanskritTransliteration,
    entry.translation,
    entry.translationHi,
    ...(entry.concepts || []).map((c) => `${c.name} ${c.gloss}`),
    ...(entry.conceptsHi || []).map((c) => `${c.name} ${c.gloss}`),
  ]
    .join(' ')
    .toLowerCase();

  let score = 0;
  let matchedSnippet = subtitle;

  if (primaryFields.includes(q)) {
    score = title.toLowerCase().includes(q) ? 120 : 90;
  } else if (secondaryFields.includes(q)) {
    score = 65;
  } else if (entry.verses && entry.verses.length > 0) {
    const matchedVerse = entry.verses.find(
      (v) =>
        (v.section && v.section.toLowerCase().includes(q)) ||
        (v.sectionEn && v.sectionEn.toLowerCase().includes(q)) ||
        v.sanskritDevanagari.toLowerCase().includes(q) ||
        v.sanskritTransliteration.toLowerCase().includes(q) ||
        v.translation.toLowerCase().includes(q) ||
        v.translationHi.toLowerCase().includes(q),
    );
    if (matchedVerse) {
      score = 45;
      const sectionName = isHi
        ? matchedVerse.section || matchedVerse.sectionEn
        : matchedVerse.sectionEn || matchedVerse.section;
      const verseText = isHi ? matchedVerse.translationHi : matchedVerse.translation;
      matchedSnippet = sectionName
        ? `${sectionName} · ${verseText}`
        : verseText;
    }
  }

  if (score === 0) return null;

  return {
    id: `vanmaya:${entry.id}`,
    kind: 'vanmaya',
    title,
    subtitle: matchedSnippet,
    badge,
    meta: granth,
    imageUrl: entry.imageUrl,
    imageAlt: entry.imageAlt,
    entry,
    score,
  };
}

function matchScienceEntry(
  entry: ScienceEntry,
  q: string,
  isHi: boolean,
): SearchResultItem | null {
  const title = (isHi && entry.titleHi) || entry.title;
  const subtitle = (isHi && entry.subtitleHi) || entry.subtitle;
  const badge = (isHi && entry.categoryLabelHi) || entry.categoryLabel;
  const discipline = (isHi && entry.disciplineHi) || entry.discipline;

  const primaryFields = [
    entry.title,
    entry.titleHi || '',
    entry.discipline,
    entry.disciplineHi || '',
    entry.categoryLabel,
    entry.categoryLabelHi || '',
    entry.primaryPrinciple,
    entry.primaryPrincipleHi || '',
  ]
    .join(' ')
    .toLowerCase();

  const secondaryFields = [
    entry.subtitle,
    entry.subtitleHi || '',
    entry.keyObservation,
    entry.keyObservationHi || '',
    ...(entry.essay || []),
    ...(entry.essayHi || []),
  ]
    .join(' ')
    .toLowerCase();

  let score = 0;
  if (primaryFields.includes(q)) {
    score = title.toLowerCase().includes(q) ? 115 : 85;
  } else if (secondaryFields.includes(q)) {
    score = 58;
  }

  if (score === 0) return null;

  return {
    id: `science:${entry.id}`,
    kind: 'science',
    title,
    subtitle,
    badge,
    meta: discipline,
    imageUrl: entry.imageUrl,
    imageAlt: entry.imageAlt,
    entry,
    score,
  };
}

function matchLearningBook(
  book: LearningBook,
  q: string,
  isHi: boolean,
): SearchResultItem | null {
  const title = isHi ? book.titleHi : book.title;
  const subtitle = isHi ? book.subtitleHi : book.subtitle;
  const badge = isHi ? book.domainLabelHi : book.domainLabel;

  const primaryFields = [
    book.title,
    book.titleHi,
    book.subtitle,
    book.subtitleHi,
    book.domainLabel,
    book.domainLabelHi,
    book.seriesTag,
    book.seriesTagHi,
  ]
    .join(' ')
    .toLowerCase();

  let score = 0;
  let snippet = subtitle;

  if (primaryFields.includes(q)) {
    score = title.toLowerCase().includes(q) ? 110 : 80;
  } else if (
    book.overview.toLowerCase().includes(q) ||
    book.overviewHi.toLowerCase().includes(q) ||
    book.tagline.toLowerCase().includes(q) ||
    book.taglineHi.toLowerCase().includes(q)
  ) {
    score = 55;
  } else {
    const matchedChapter = book.chapters.find(
      (ch) =>
        ch.title.toLowerCase().includes(q) ||
        ch.titleHi.toLowerCase().includes(q) ||
        ch.subtitle.toLowerCase().includes(q) ||
        ch.subtitleHi.toLowerCase().includes(q) ||
        ch.corePrinciple.toLowerCase().includes(q) ||
        ch.corePrincipleHi.toLowerCase().includes(q),
    );
    if (matchedChapter) {
      score = 48;
      snippet = isHi
        ? `अध्याय: ${matchedChapter.titleHi}`
        : `Chapter: ${matchedChapter.title}`;
    }
  }

  if (score === 0) return null;

  return {
    id: `book:${book.id}`,
    kind: 'book',
    title,
    subtitle: snippet,
    badge,
    meta: isHi
      ? `${book.chapters.length} अध्याय · ${book.readTimeHi}`
      : `${book.chapters.length} chapters · ${book.readTime}`,
    imageUrl: book.coverImageUrl,
    imageAlt: book.coverImageAlt,
    book,
    score,
  };
}

export const GlobalSearchSheet = memo(function GlobalSearchSheet({
  isOpen,
  onClose,
  onOpenEntry,
  onOpenBook,
}: GlobalSearchSheetProps) {
  const {language, t} = useLanguage();
  const {isVedicModern} = useTheme();
  const {version: dataVersion} = useUniverseData();
  const isHi = language === 'hi';

  const [query, setQuery] = useState('');
  const [scope, setScope] = useState<SearchScope>('all');
  const [shaunakaIndex, setShaunakaIndex] = useState<ShaunakaIndexData | null>(null);
  const [paippaladaIndex, setPaippaladaIndex] = useState<PaippaladaIndexData | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen || shaunakaIndex) return;
    let cancelled = false;
    loadShaunakaIndex()
      .then((data) => {
        if (!cancelled) {
          setShaunakaIndex(data);
        }
      })
      .catch(() => {
        // non-blocking search index enhancement
      });
    return () => {
      cancelled = true;
    };
  }, [isOpen, shaunakaIndex]);

  useEffect(() => {
    if (!isOpen || paippaladaIndex) return;
    let cancelled = false;
    loadPaippaladaIndex()
      .then((data) => {
        if (!cancelled) {
          setPaippaladaIndex(data);
        }
      })
      .catch(() => {
        // non-blocking search index enhancement
      });
    return () => {
      cancelled = true;
    };
  }, [isOpen, paippaladaIndex]);

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 120);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  const {results, counts} = useMemo(() => {
    const q = query.trim().toLowerCase();

    if (!q) {
      const featured: SearchResultItem[] = [
        ...VANMAYA_ENTRIES.slice(0, 3).map((entry) => ({
          id: `vanmaya:${entry.id}`,
          kind: 'vanmaya' as const,
          title: isHi ? entry.titleHi : entry.title,
          subtitle: isHi ? entry.subtitleHi : entry.subtitle,
          badge: isHi ? entry.categoryLabelHi : entry.categoryLabel,
          meta: isHi ? entry.granthHi : entry.granth,
          imageUrl: entry.imageUrl,
          imageAlt: entry.imageAlt,
          entry,
          score: 100,
        })),
        ...SCIENCE_ENTRIES.slice(0, 2).map((entry) => ({
          id: `science:${entry.id}`,
          kind: 'science' as const,
          title: (isHi && entry.titleHi) || entry.title,
          subtitle: (isHi && entry.subtitleHi) || entry.subtitle,
          badge: (isHi && entry.categoryLabelHi) || entry.categoryLabel,
          meta: (isHi && entry.disciplineHi) || entry.discipline,
          imageUrl: entry.imageUrl,
          imageAlt: entry.imageAlt,
          entry,
          score: 95,
        })),
        ...LEARNING_BOOKS.slice(0, 2).map((book) => ({
          id: `book:${book.id}`,
          kind: 'book' as const,
          title: isHi ? book.titleHi : book.title,
          subtitle: isHi ? book.subtitleHi : book.subtitle,
          badge: isHi ? book.domainLabelHi : book.domainLabel,
          meta: isHi
            ? `${book.chapters.length} अध्याय`
            : `${book.chapters.length} chapters`,
          imageUrl: book.coverImageUrl,
          imageAlt: book.coverImageAlt,
          book,
          score: 90,
        })),
      ];

      const filteredFeatured =
        scope === 'all'
          ? featured
          : scope === 'vanmaya'
            ? VANMAYA_ENTRIES.map((entry) => ({
                id: `vanmaya:${entry.id}`,
                kind: 'vanmaya' as const,
                title: isHi ? entry.titleHi : entry.title,
                subtitle: isHi ? entry.subtitleHi : entry.subtitle,
                badge: isHi ? entry.categoryLabelHi : entry.categoryLabel,
                meta: isHi ? entry.granthHi : entry.granth,
                imageUrl: entry.imageUrl,
                imageAlt: entry.imageAlt,
                entry,
                score: 100,
              }))
            : scope === 'science'
              ? SCIENCE_ENTRIES.map((entry) => ({
                  id: `science:${entry.id}`,
                  kind: 'science' as const,
                  title: (isHi && entry.titleHi) || entry.title,
                  subtitle: (isHi && entry.subtitleHi) || entry.subtitle,
                  badge: (isHi && entry.categoryLabelHi) || entry.categoryLabel,
                  meta: (isHi && entry.disciplineHi) || entry.discipline,
                  imageUrl: entry.imageUrl,
                  imageAlt: entry.imageAlt,
                  entry,
                  score: 100,
                }))
              : LEARNING_BOOKS.map((book) => ({
                  id: `book:${book.id}`,
                  kind: 'book' as const,
                  title: isHi ? book.titleHi : book.title,
                  subtitle: isHi ? book.subtitleHi : book.subtitle,
                  badge: isHi ? book.domainLabelHi : book.domainLabel,
                  meta: isHi
                    ? `${book.chapters.length} अध्याय`
                    : `${book.chapters.length} chapters`,
                  imageUrl: book.coverImageUrl,
                  imageAlt: book.coverImageAlt,
                  book,
                  score: 100,
                }));

      return {
        results: filteredFeatured,
        counts: {
          all:
            VANMAYA_ENTRIES.length +
            SCIENCE_ENTRIES.length +
            LEARNING_BOOKS.length,
          vanmaya: VANMAYA_ENTRIES.length,
          science: SCIENCE_ENTRIES.length,
          books: LEARNING_BOOKS.length,
        },
      };
    }

    const vMatches = VANMAYA_ENTRIES.map((e) =>
      matchVanmayaEntry(e, q, isHi),
    ).filter((r): r is SearchResultItem => Boolean(r));

    // Index unified Atharvaveda + Śaunaka & Paippalāda Saṁhitās + all 40 Kāṇḍas inside Chaturveda for direct navigation
    const vedasParentEntry = VANMAYA_ENTRIES.find(
      (e) => e.id === VEDAS_ARANYAKAS_COMPLETE_ID,
    );
    const atharvaGroupSubEntry = VEDAS_SUB_ENTRIES.find(
      (s) => s.id === ATHARVAVEDA_SAMHITA_ID,
    );
    const shaunakaSubEntry = ATHARVAVEDA_SAMHITA_ENTRIES.find(
      (s) => s.id === ATHARVAVEDA_SAMHITA_ID,
    );
    const paippaladaSubEntry = ATHARVAVEDA_SAMHITA_ENTRIES.find(
      (s) => s.id === ATHARVAVEDA_PAIPPALADA_SAMHITA_ID,
    );

    if (vedasParentEntry && atharvaGroupSubEntry) {
      const atharvaGroupMatch = matchVanmayaEntry(atharvaGroupSubEntry, q, isHi);
      if (atharvaGroupMatch) {
        vMatches.push({
          ...atharvaGroupMatch,
          id: `vanmaya:chaturveda:${ATHARVAVEDA_SAMHITA_ID}`,
          badge: isHi ? 'चतुर्वेद · अथर्ववेद' : '4 Vedas · Atharvaveda',
          entry: vedasParentEntry,
          navTarget: {
            vedaSubId: ATHARVAVEDA_SAMHITA_ID,
            atharvaSamhita: null,
            atharvaKandaNum: null,
          },
          score: atharvaGroupMatch.score + 10,
        });
      }
    }

    if (vedasParentEntry && shaunakaSubEntry) {
      const shaunakaMatch = matchVanmayaEntry(shaunakaSubEntry, q, isHi);
      if (shaunakaMatch) {
        vMatches.push({
          ...shaunakaMatch,
          id: `vanmaya:chaturveda:${ATHARVAVEDA_SAMHITA_ID}:shaunaka`,
          badge: isHi ? 'अथर्ववेद · शौनक संहिता' : 'Atharvaveda · Śaunaka',
          entry: vedasParentEntry,
          navTarget: {
            vedaSubId: ATHARVAVEDA_SAMHITA_ID,
            atharvaSamhita: 'shaunaka',
            atharvaKandaNum: null,
          },
          score: shaunakaMatch.score + 8,
        });
      }

      if (shaunakaIndex) {
        for (const k of shaunakaIndex.kandas) {
          const kNumStr = String(k.kandaNumber);
          const kPadded = kNumStr.padStart(2, '0');
          const haystack = [
            'atharvaveda',
            'atharva',
            'shaunaka',
            'śaunaka',
            'अथर्ववेद',
            'शौनक',
            `kanda ${kNumStr}`,
            `kāṇḍa ${kNumStr}`,
            `k·${kPadded}`,
            `काण्ड ${kNumStr}`,
            k.titleEn,
            k.titleHi,
            k.descriptionEn,
            k.descriptionHi,
          ]
            .join(' ')
            .toLowerCase();

          if (haystack.includes(q)) {
            const isDirectKandaHit =
              k.titleEn.toLowerCase().includes(q) ||
              k.titleHi.toLowerCase().includes(q) ||
              k.descriptionEn.toLowerCase().includes(q) ||
              k.descriptionHi.toLowerCase().includes(q) ||
              `kanda ${kNumStr}`.includes(q) ||
              `काण्ड ${kNumStr}`.includes(q);
            vMatches.push({
              id: `vanmaya:atharvaveda:kanda-${k.kandaNumber}`,
              kind: 'vanmaya',
              title: isHi ? k.titleHi : k.titleEn,
              subtitle: isHi
                ? `${k.descriptionHi} · ${k.verifiedHindiCount}/${k.mantraCount} सत्यापित हिन्दी`
                : `${k.descriptionEn} · ${k.verifiedHindiCount}/${k.mantraCount} verified Hindi`,
              badge: isHi
                ? `अथर्ववेद (शौनक) · K·${kPadded}`
                : `Atharvaveda (Śaunaka) · K·${kPadded}`,
              meta: isHi
                ? `${k.suktaCount} सूक्त · ${k.mantraCount} मन्त्र`
                : `${k.suktaCount} Sūktas · ${k.mantraCount} Mantras`,
              imageUrl: shaunakaSubEntry.imageUrl,
              imageAlt: shaunakaSubEntry.imageAlt,
              entry: vedasParentEntry,
              navTarget: {
                vedaSubId: ATHARVAVEDA_SAMHITA_ID,
                atharvaSamhita: 'shaunaka',
                atharvaKandaNum: k.kandaNumber,
              },
              score: isDirectKandaHit ? 105 : 72,
            });
          }
        }
      }
    }

    if (vedasParentEntry && paippaladaSubEntry) {
      const paippaladaMatch = matchVanmayaEntry(paippaladaSubEntry, q, isHi);
      if (paippaladaMatch) {
        vMatches.push({
          ...paippaladaMatch,
          id: `vanmaya:chaturveda:${ATHARVAVEDA_PAIPPALADA_SAMHITA_ID}`,
          badge: isHi ? 'अथर्ववेद · पैप्पलाद संहिता' : 'Atharvaveda · Paippalāda',
          entry: vedasParentEntry,
          navTarget: {
            vedaSubId: ATHARVAVEDA_SAMHITA_ID,
            atharvaSamhita: 'paippalada',
            atharvaKandaNum: null,
          },
          score: paippaladaMatch.score + 8,
        });
      }

      if (paippaladaIndex) {
        for (const k of paippaladaIndex.kandas) {
          const kNumStr = String(k.kandaNumber);
          const kPadded = kNumStr.padStart(2, '0');
          const haystack = [
            'atharvaveda',
            'atharva',
            'paippalada',
            'paippalāda',
            'pippalada',
            'अथर्ववेद',
            'पैप्पलाद',
            'पिप्पलाद',
            `kanda ${kNumStr}`,
            `kāṇḍa ${kNumStr}`,
            `k·${kPadded}`,
            `काण्ड ${kNumStr}`,
            k.titleEn,
            k.titleHi,
            k.descriptionEn,
            k.descriptionHi,
          ]
            .join(' ')
            .toLowerCase();

          if (haystack.includes(q)) {
            const isDirectKandaHit =
              k.titleEn.toLowerCase().includes(q) ||
              k.titleHi.toLowerCase().includes(q) ||
              k.descriptionEn.toLowerCase().includes(q) ||
              k.descriptionHi.toLowerCase().includes(q) ||
              q.includes('paippal') ||
              q.includes('पैप्पलाद') ||
              `kanda ${kNumStr}`.includes(q) ||
              `काण्ड ${kNumStr}`.includes(q);
            vMatches.push({
              id: `vanmaya:atharvaveda-paippalada:kanda-${k.kandaNumber}`,
              kind: 'vanmaya',
              title: isHi ? k.titleHi : k.titleEn,
              subtitle: isHi
                ? `${k.descriptionHi} · ${k.verifiedHindiCount}/${k.mantraCount} सत्यापित हिन्दी`
                : `${k.descriptionEn} · ${k.verifiedHindiCount}/${k.mantraCount} verified Hindi`,
              badge: isHi
                ? `अथर्ववेद (पैप्पलाद) · K·${kPadded}`
                : `Atharvaveda (Paippalāda) · K·${kPadded}`,
              meta: isHi
                ? `${k.suktaCount} सूक्त · ${k.mantraCount} मन्त्र`
                : `${k.suktaCount} Sūktas · ${k.mantraCount} Mantras`,
              imageUrl: paippaladaSubEntry.imageUrl,
              imageAlt: paippaladaSubEntry.imageAlt,
              entry: vedasParentEntry,
              navTarget: {
                vedaSubId: ATHARVAVEDA_SAMHITA_ID,
                atharvaSamhita: 'paippalada',
                atharvaKandaNum: k.kandaNumber,
              },
              score: isDirectKandaHit ? 104 : 71,
            });
          }
        }
      }
    }

    const sMatches = SCIENCE_ENTRIES.map((e) =>
      matchScienceEntry(e, q, isHi),
    ).filter((r): r is SearchResultItem => Boolean(r));

    const bMatches = LEARNING_BOOKS.map((b) =>
      matchLearningBook(b, q, isHi),
    ).filter((r): r is SearchResultItem => Boolean(r));

    const pool =
      scope === 'vanmaya'
        ? vMatches
        : scope === 'science'
          ? sMatches
          : scope === 'books'
            ? bMatches
            : [...vMatches, ...sMatches, ...bMatches];

    pool.sort((a, b) => b.score - a.score);

    return {
      results: pool,
      counts: {
        all: vMatches.length + sMatches.length + bMatches.length,
        vanmaya: vMatches.length,
        science: sMatches.length,
        books: bMatches.length,
      },
    };
  }, [query, scope, isHi, dataVersion, shaunakaIndex, paippaladaIndex]);

  const scopeTabs: {id: SearchScope; label: string; count: number}[] = [
    {id: 'all', label: t('All', 'सभी'), count: counts.all},
    {id: 'vanmaya', label: t('Vāṇmaya', 'वाङ्मय'), count: counts.vanmaya},
    {id: 'science', label: t('Science', 'विज्ञान'), count: counts.science},
    {id: 'books', label: t('Books', 'पुस्तकें'), count: counts.books},
  ];

  const handleSelectItem = (item: SearchResultItem) => {
    navigator.vibrate?.(8);
    if (item.kind === 'book' && item.book) {
      onClose();
      onOpenBook(item.book.id);
    } else if (item.entry) {
      onClose();
      onOpenEntry(item.entry, item.navTarget);
    }
  };

  return (
    <MobileBottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={t('Search Archive', 'अभिलेख में खोजें')}
      subtitle={t(
        'Vedas, Upaniṣads, Science & Learning Books',
        'वेद, उपनिषद्, विज्ञान एवं ज्ञान पुस्तकें',
      )}
      tone="neutral"
      maxWidthClass="max-w-2xl"
    >
      <div className="space-y-4">
        {/* Search Input */}
        <div
          className={`flex items-center gap-2.5 rounded-2xl border px-3.5 py-2 transition-colors ${
            isVedicModern
              ? 'border-[var(--vm-border-strong,#B89862)]/80 bg-[var(--vm-surface-2,#F2EADB)] focus-within:border-[var(--vm-accent,#134633)]'
              : 'border-white/[0.16] bg-white/[0.05] focus-within:border-[#38D4FF]/65'
          }`}
        >
          <Search
            className={`h-4 w-4 shrink-0 ${
              isVedicModern
                ? 'text-[var(--vm-accent,#134633)]'
                : 'text-[#82E2FF]'
            }`}
          />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t(
              'Search Vedas, mantras, science laws, books...',
              'वेद, मंत्र, वैज्ञानिक सिद्धांत या पुस्तक खोजें...',
            )}
            aria-label={t('Search entire archive', 'सम्पूर्ण अभिलेख में खोजें')}
            className={`min-h-[36px] w-full bg-transparent text-base outline-none placeholder:text-sm ${
              isVedicModern
                ? 'text-[var(--vm-ink,#1C1915)] placeholder:text-[var(--vm-ink-muted,#595247)]/70'
                : 'text-[#FFF8EC] placeholder:text-[#8E9BB2]'
            }`}
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              aria-label={t('Clear search', 'खोज साफ़ करें')}
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition ${
                isVedicModern
                  ? 'text-[var(--vm-ink-muted,#595247)] hover:bg-black/5'
                  : 'text-[#9DAAC0] hover:bg-white/10 hover:text-white'
              }`}
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Scope Filter Tabs */}
        <div
          data-no-tab-swipe="true"
          className="android-shelf-rail flex items-center gap-2 overflow-x-auto pb-0.5 no-scrollbar"
        >
          {scopeTabs.map((tab) => {
            const active = scope === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setScope(tab.id)}
                className={`inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition active:scale-95 ${
                  active
                    ? isVedicModern
                      ? 'border-[var(--vm-accent,#134633)] bg-[var(--vm-accent,#134633)] text-[#FBF9F4]'
                      : 'border-[#38D4FF]/60 bg-[#38D4FF]/18 text-[#D6F5FF]'
                    : isVedicModern
                      ? 'border-[var(--vm-border,#D8CBB4)] bg-[var(--vm-surface-2,#F2EADB)] text-[var(--vm-ink-muted,#595247)]'
                      : 'border-white/[0.12] bg-white/[0.04] text-[#9DAAC0]'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`font-mono text-[11px] ${
                    active ? 'opacity-90' : 'opacity-65'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Quick Suggestions when query is empty */}
        {!query.trim() && (
          <div>
            <p
              className={`mb-2 text-[11px] font-semibold uppercase tracking-wider ${
                isVedicModern
                  ? 'text-[var(--vm-ink-muted,#595247)]'
                  : 'text-[#8E9BB2]'
              }`}
            >
              {t('Quick Searches', 'त्वरित खोज')}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {QUICK_SUGGESTIONS.map((item) => {
                const label = isHi ? item.hi : item.en;
                return (
                  <button
                    key={item.en}
                    type="button"
                    onClick={() => setQuery(label)}
                    className={`min-h-[34px] rounded-xl border px-3 py-1 text-xs font-medium transition active:scale-95 ${
                      isVedicModern
                        ? 'border-[var(--vm-border,#D8CBB4)] bg-[var(--vm-surface-2,#F2EADB)] text-[var(--vm-ink,#1C1915)] hover:border-[var(--vm-gold,#9A6B22)]'
                        : 'border-white/[0.12] bg-white/[0.04] text-[#D7E0F0] hover:border-[#F2B84B]/55'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Section Heading */}
        <div className="flex items-center justify-between pt-1">
          <p
            className={`text-[11px] font-semibold uppercase tracking-wider ${
              isVedicModern
                ? 'text-[var(--vm-ink-muted,#595247)]'
                : 'text-[#8E9BB2]'
            }`}
          >
            {query.trim()
              ? t(
                  `${results.length} matches found`,
                  `${results.length} परिणाम मिले`,
                )
              : scope === 'all'
                ? t('Explore Across Realms', 'प्रमुख विषय एवं ग्रन्थ')
                : t(
                    `All in ${scopeTabs.find((s) => s.id === scope)?.label ?? ''}`,
                    `${scopeTabs.find((s) => s.id === scope)?.label ?? ''} संग्रह`,
                  )}
          </p>
        </div>

        {/* Results List */}
        {results.length > 0 ? (
          <div className="space-y-2.5">
            {results.map((item) => {
              const isVanmaya = item.kind === 'vanmaya';
              const isScience = item.kind === 'science';
              const KindIcon = isVanmaya
                ? Sparkles
                : isScience
                  ? Atom
                  : Library;

              const badgeCls = isVedicModern
                ? isScience
                  ? 'border-[#154734]/30 bg-[#154734]/10 text-[#154734]'
                  : 'border-[#9A6B22]/35 bg-[#9A6B22]/12 text-[#825614]'
                : isScience
                  ? 'border-[#38D4FF]/35 bg-[#38D4FF]/14 text-[#9BE8FF]'
                  : isVanmaya
                    ? 'border-[#F2B84B]/35 bg-[#F2B84B]/14 text-[#FFE39F]'
                    : 'border-emerald-400/35 bg-emerald-400/14 text-emerald-200';

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectItem(item)}
                  className={`group flex w-full items-center gap-3 rounded-2xl border p-2.5 text-left transition active:scale-[0.985] ${
                    isVedicModern
                      ? 'border-[var(--vm-border,#D8CBB4)] bg-[var(--vm-surface-2,#F2EADB)]/70 hover:border-[var(--vm-gold,#9A6B22)]'
                      : 'border-white/[0.1] bg-white/[0.035] hover:border-white/[0.22] hover:bg-white/[0.06]'
                  }`}
                >
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-black/10">
                    <ResilientImage
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="mb-1 flex items-center gap-1.5">
                      <span
                        className={`inline-flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-[10px] font-semibold ${badgeCls}`}
                      >
                        <KindIcon className="h-2.5 w-2.5" />
                        <span className="truncate max-w-[140px]">
                          {item.badge}
                        </span>
                      </span>
                      <span
                        className={`truncate text-[10px] ${
                          isVedicModern
                            ? 'text-[var(--vm-ink-muted,#595247)]'
                            : 'text-[#8E9BB2]'
                        }`}
                      >
                        {item.meta}
                      </span>
                    </div>

                    <p
                      className={`truncate text-sm font-bold ${
                        isHi ? 'font-devanagari' : 'font-display'
                      } ${
                        isVedicModern
                          ? 'text-[var(--vm-ink,#1C1915)]'
                          : 'text-[#FFF8EC]'
                      }`}
                    >
                      {item.title}
                    </p>

                    <p
                      className={`mt-0.5 line-clamp-1 text-xs ${
                        isVedicModern
                          ? 'text-[var(--vm-ink-muted,#595247)]'
                          : 'text-[#B8C4D9]'
                      }`}
                    >
                      {item.subtitle}
                    </p>
                  </div>

                  <ChevronRight
                    className={`h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 ${
                      isVedicModern
                        ? 'text-[var(--vm-ink-muted,#595247)]'
                        : 'text-[#8E9BB2]'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        ) : (
          <div
            className={`flex flex-col items-center justify-center rounded-2xl border px-4 py-10 text-center ${
              isVedicModern
                ? 'border-[var(--vm-border,#D8CBB4)] bg-[var(--vm-surface-2,#F2EADB)]/55'
                : 'border-white/[0.08] bg-white/[0.025]'
            }`}
          >
            <BookOpen
              className={`mb-2.5 h-8 w-8 opacity-60 ${
                isVedicModern
                  ? 'text-[var(--vm-ink-muted,#595247)]'
                  : 'text-[#8E9BB2]'
              }`}
            />
            <p
              className={`text-sm font-semibold ${
                isVedicModern
                  ? 'text-[var(--vm-ink,#1C1915)]'
                  : 'text-[#FAF5EC]'
              }`}
            >
              {t('No matching results found', 'कोई मिलता हुआ परिणाम नहीं मिला')}
            </p>
            <p
              className={`mt-1 text-xs ${
                isVedicModern
                  ? 'text-[var(--vm-ink-muted,#595247)]'
                  : 'text-[#8E9BB2]'
              }`}
            >
              {t(
                'Try another Sanskrit term, Veda name, scientific topic, or book title.',
                'कोई अन्य संस्कृत शब्द, वेद नाम, वैज्ञानिक विषय या पुस्तक खोजें।',
              )}
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setScope('all');
                inputRef.current?.focus();
              }}
              className={`mt-4 inline-flex min-h-[38px] items-center rounded-xl border px-4 py-1.5 text-xs font-semibold transition ${
                isVedicModern
                  ? 'border-[var(--vm-accent,#134633)] bg-[var(--vm-accent,#134633)] text-[#FBF9F4]'
                  : 'border-[#38D4FF]/55 bg-[#38D4FF]/16 text-[#D6F5FF]'
              }`}
            >
              {t('Reset Search', 'खोज रीसेट करें')}
            </button>
          </div>
        )}
      </div>
    </MobileBottomSheet>
  );
});
