import {memo, useCallback, useEffect, useMemo, useState} from 'react';
import {
  ArrowUpRight,
  Atom,
  Bookmark,
  BookMarked,
  BookOpen,
  FileText,
  Library,
  StickyNote,
  Trash2,
} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {LEGACY_VANMAYA_ID_MAP, TOPIC_BACKDROPS, WORLD_BACKDROPS} from '../data/universeData';
import {LEARNING_BOOKS, type LearningBook} from '../data/learningBooksData';
import type {
  ArchiveEntry,
  RealmType,
  SavedEntryRecord,
} from '../types/universe';
import {useLanguage} from '../context/LanguageContext';
import {useTheme} from '../context/ThemeContext';
import {CyberVedicFrame, SacredMandalaCrest} from './HudFrame';
import {ResilientImage} from './ResilientImage';
import {getResponsiveImageProps} from '../utils/responsiveImage';
import type {PassageBookmark, SavedBookPosition} from './BookReadingChamber';
import {
  SANCTUARY_STORAGE_KEYS,
  SANCTUARY_SYNC_EVENT,
  emitSanctuarySync,
} from '../hooks/useSanctuaryStore';

interface SavedViewProps {
  savedEntries: SavedEntryRecord[];
  allEntries: ArchiveEntry[];
  onOpenEntry: (entry: ArchiveEntry) => void;
  onOpenBook?: (bookId: string) => void;
  onRemoveEntry: (entryId: string, realm: RealmType) => void;
  onEnterRealm: (realm: RealmType) => void;
  onBackdropChange?: (imageUrl: string | null, mood?: RealmType | null) => void;
}

type SavedFilter = 'all' | 'vanmaya' | 'science' | 'books' | 'notes';

const REFLECTION_NOTES_STORAGE_KEY = SANCTUARY_STORAGE_KEYS.reflectionNotes;
const BOOKMARKED_BOOKS_STORAGE_KEY = SANCTUARY_STORAGE_KEYS.bookmarkedBooks;
const SAVED_POSITIONS_STORAGE_KEY = SANCTUARY_STORAGE_KEYS.savedPositions;
const PASSAGE_BOOKMARKS_STORAGE_KEY = SANCTUARY_STORAGE_KEYS.passageBookmarks;

function formatDate(iso: string | number, lang: 'en' | 'hi') {
  try {
    return new Intl.DateTimeFormat(lang === 'hi' ? 'hi-IN' : 'en-US', {
      month: 'short',
      day: 'numeric',
    }).format(new Date(iso));
  } catch {
    return '';
  }
}

function readJsonStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export const SavedView = memo(function SavedView({
  savedEntries,
  allEntries,
  onOpenEntry,
  onOpenBook,
  onRemoveEntry,
  onEnterRealm,
  onBackdropChange,
}: SavedViewProps) {
  const {language, t} = useLanguage();
  const {isVedicModern} = useTheme();
  const [filter, setFilter] = useState<SavedFilter>('all');

  const [bookmarkedBooks, setBookmarkedBooks] = useState<Record<string, boolean>>(() =>
    readJsonStorage<Record<string, boolean>>(BOOKMARKED_BOOKS_STORAGE_KEY, {}),
  );
  const [savedPositions, setSavedPositions] = useState<Record<string, SavedBookPosition>>(() =>
    readJsonStorage<Record<string, SavedBookPosition>>(SAVED_POSITIONS_STORAGE_KEY, {}),
  );
  const [passageBookmarks, setPassageBookmarks] = useState<PassageBookmark[]>(() =>
    readJsonStorage<PassageBookmark[]>(PASSAGE_BOOKMARKS_STORAGE_KEY, []),
  );
  const [reflectionNotes, setReflectionNotes] = useState<Record<string, string>>(() =>
    readJsonStorage<Record<string, string>>(REFLECTION_NOTES_STORAGE_KEY, {}),
  );

  // Sync local Library records whenever SavedView mounts or Sanctuary store updates
  useEffect(() => {
    const syncLibraryRecords = () => {
      setBookmarkedBooks(readJsonStorage<Record<string, boolean>>(BOOKMARKED_BOOKS_STORAGE_KEY, {}));
      setSavedPositions(readJsonStorage<Record<string, SavedBookPosition>>(SAVED_POSITIONS_STORAGE_KEY, {}));
      setPassageBookmarks(readJsonStorage<PassageBookmark[]>(PASSAGE_BOOKMARKS_STORAGE_KEY, []));
      setReflectionNotes(readJsonStorage<Record<string, string>>(REFLECTION_NOTES_STORAGE_KEY, {}));
    };
    syncLibraryRecords();
    window.addEventListener('storage', syncLibraryRecords);
    window.addEventListener(SANCTUARY_SYNC_EVENT, syncLibraryRecords);
    return () => {
      window.removeEventListener('storage', syncLibraryRecords);
      window.removeEventListener(SANCTUARY_SYNC_EVENT, syncLibraryRecords);
    };
  }, []);

  const handleRemoveBookBookmark = useCallback((bookId: string) => {
    setBookmarkedBooks((prev) => {
      const next = {...prev, [bookId]: false};
      try {
        window.localStorage.setItem(BOOKMARKED_BOOKS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      emitSanctuarySync();
      return next;
    });
  }, []);

  const handleRemovePassage = useCallback((passageId: string) => {
    setPassageBookmarks((prev) => {
      const next = prev.filter((p) => p.id !== passageId);
      try {
        window.localStorage.setItem(PASSAGE_BOOKMARKS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      emitSanctuarySync();
      return next;
    });
  }, []);

  const handleRemoveNote = useCallback((chapterId: string) => {
    setReflectionNotes((prev) => {
      const next = {...prev};
      delete next[chapterId];
      try {
        window.localStorage.setItem(REFLECTION_NOTES_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      emitSanctuarySync();
      return next;
    });
  }, []);

  const activeBackdrop = useMemo(() => {
    const mappedKey =
      filter === 'vanmaya' || filter === 'science' ? `saved:${filter}` : 'saved';
    return TOPIC_BACKDROPS[mappedKey] || WORLD_BACKDROPS.saved;
  }, [filter]);

  useEffect(() => {
    const mood: RealmType | null =
      filter === 'vanmaya' || filter === 'science' ? filter : null;
    onBackdropChange?.(activeBackdrop.imageUrl, mood);
  }, [activeBackdrop.imageUrl, filter, onBackdropChange]);

  const entryMap = useMemo(
    () => new Map(allEntries.map((item) => [item.id, item])),
    [allEntries],
  );

  const resolvedEntries = useMemo(
    () =>
      savedEntries
        .map((record) => ({
          record,
          entry:
            entryMap.get(record.entryId) ||
            (LEGACY_VANMAYA_ID_MAP[record.entryId]
              ? entryMap.get(LEGACY_VANMAYA_ID_MAP[record.entryId])
              : undefined),
        }))
        .filter(
          (item): item is {record: SavedEntryRecord; entry: ArchiveEntry} =>
            Boolean(item.entry) &&
            (filter === 'all' || filter === item.record.realm),
        ),
    [entryMap, filter, savedEntries],
  );

  const bookMap = useMemo(
    () => new Map(LEARNING_BOOKS.map((b) => [b.id, b])),
    [],
  );

  const savedBooksList = useMemo<LearningBook[]>(() => {
    return LEARNING_BOOKS.filter((b) => Boolean(bookmarkedBooks[b.id]));
  }, [bookmarkedBooks]);

  const resolvedNotes = useMemo(() => {
    const results: {
      chapterId: string;
      text: string;
      book: LearningBook;
      chapterTitle: string;
    }[] = [];

    for (const [chapterId, rawText] of Object.entries(reflectionNotes)) {
      const text = rawText?.trim();
      if (!text) continue;
      for (const book of LEARNING_BOOKS) {
        const ch = book.chapters.find((c) => c.id === chapterId);
        if (ch) {
          results.push({
            chapterId,
            text,
            book,
            chapterTitle:
              language === 'hi' ? ch.titleHi : ch.title,
          });
          break;
        }
      }
    }
    return results;
  }, [language, reflectionNotes]);

  const showEntriesSection =
    (filter === 'all' || filter === 'vanmaya' || filter === 'science') &&
    resolvedEntries.length > 0;
  const showBooksSection =
    (filter === 'all' || filter === 'books') && savedBooksList.length > 0;
  const showPassagesSection =
    (filter === 'all' || filter === 'notes') && passageBookmarks.length > 0;
  const showNotesSection =
    (filter === 'all' || filter === 'notes') && resolvedNotes.length > 0;

  const totalAll =
    savedEntries.length +
    savedBooksList.length +
    passageBookmarks.length +
    resolvedNotes.length;

  const totalFiltered =
    (showEntriesSection ? resolvedEntries.length : 0) +
    (showBooksSection ? savedBooksList.length : 0) +
    (showPassagesSection ? passageBookmarks.length : 0) +
    (showNotesSection ? resolvedNotes.length : 0);

  return (
    <div className="space-y-3.5 sm:space-y-12">
      <section className="pt-1 sm:pt-9">
        <motion.div
          initial={{opacity: 0, y: 10}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.24, ease: [0.22, 1, 0.36, 1]}}
          className={`relative overflow-hidden rounded-2xl sm:rounded-3xl border p-3.5 sm:p-9 ${
            isVedicModern
              ? 'vedic-modern-hero-shell'
              : `bg-[#090D17]/88 sm:bg-[#090D17]/42 shadow-[0_10px_28px_rgba(0,0,0,0.5)] sm:shadow-[0_20px_54px_rgba(0,0,0,0.65)] sm:backdrop-blur-xl ${
                  filter === 'science' ? 'border-[#38D4FF]/38' : 'border-[#F2B84B]/38'
                }`
          }`}
        >
          {/* Backdrop */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {isVedicModern ? (
              <>
                <img
                  {...getResponsiveImageProps('/src/assets/images/vedic_bhojpatra_celestial_1796180470140.webp', '(max-width: 1024px) 100vw, 1280px')}
                  alt=""
                  decoding="async"
                  className="h-full w-full object-cover object-right opacity-[0.38] sm:opacity-[0.44] sm:mix-blend-multiply"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(108deg, var(--vm-scrim-start, rgba(253,251,244,0.92)) 0%, var(--vm-scrim-mid, rgba(248,242,228,0.72)) 54%, var(--vm-scrim-end, rgba(239,229,208,0.34)) 100%)',
                  }}
                />
              </>
            ) : (
              <>
                <AnimatePresence mode="sync">
                  <motion.div
                    key={activeBackdrop.imageUrl}
                    initial={{opacity: 0}}
                    animate={{opacity: 0.76}}
                    exit={{opacity: 0}}
                    transition={{duration: 0.75, ease: 'easeOut'}}
                    className="absolute inset-0"
                  >
                    <img
                      {...getResponsiveImageProps(activeBackdrop.imageUrl, '(max-width: 1024px) 100vw, 1280px')}
                      alt={activeBackdrop.imageAlt}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover sm:animate-camera-drift"
                    />
                  </motion.div>
                </AnimatePresence>
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      filter === 'science'
                        ? 'linear-gradient(108deg, rgba(6, 10, 18, 0.78) 0%, rgba(7, 16, 30, 0.44) 56%, rgba(6, 10, 18, 0.22) 100%)'
                        : 'linear-gradient(108deg, rgba(9, 12, 22, 0.78) 0%, rgba(16, 12, 7, 0.44) 56%, rgba(9, 12, 22, 0.22) 100%)',
                  }}
                />
              </>
            )}
          </div>

          <div className="hidden sm:block pointer-events-none">
            <CyberVedicFrame
              tone={filter === 'all' ? 'combo' : filter === 'science' ? 'cyan' : 'gold'}
              activeTrails={!isVedicModern}
              corners="ornate"
            />
          </div>

          <div className="relative z-10">
            <div
              className={`hidden sm:flex items-center gap-2.5 text-xs font-semibold tracking-wider sm:text-sm ${
                isVedicModern ? 'text-[#7A561F]' : 'text-[#F7D184]'
              }`}
            >
              <SacredMandalaCrest
                size="sm"
                tone={filter === 'all' ? 'combo' : filter === 'science' ? 'cyan' : 'gold'}
                spinning
              />
              <span>
                {t('Personal Study, Books & Notes Sanctuary', 'व्यक्तिगत स्वाध्याय, पुस्तकें एवं टिप्पणियाँ')}
              </span>
            </div>
            <h1
              className={`sm:mt-2 font-display text-[21px] font-bold sm:text-5xl ${
                isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF8EC]'
              }`}
            >
              {t('Saved Sanctuary', 'सहेजा गया संग्रह')}
            </h1>
            <p
              className={`mt-1 sm:mt-3 max-w-2xl text-xs leading-relaxed sm:text-base line-clamp-2 sm:line-clamp-none ${
                isVedicModern ? 'text-[#4E4940]' : 'text-[#CBD4E5]'
              }`}
            >
              {t(
                'Your bookmarked Vāṇmaya granths, Science briefs, Library volumes, highlighted passages, and personal notes in one unified place.',
                'आपके सहेजे गए वाङ्मय ग्रन्थ, विज्ञान अध्ययन, पुस्तकें, मुख्य अंश और व्यक्तिगत टिप्पणियाँ एक ही स्थान पर।'
              )}
            </p>

            {totalAll > 0 && (
              <div
                role="tablist"
                aria-label="Filter saved items"
                className="no-scrollbar -mx-2 mt-3 sm:mt-5 flex gap-1.5 sm:gap-2 overflow-x-auto px-2 pb-1 sm:mx-0 sm:px-0"
              >
                {(
                  [
                    {key: 'all' as SavedFilter, label: t(`All (${totalAll})`, `समस्त (${totalAll})`)},
                    {key: 'vanmaya' as SavedFilter, label: t('Vāṇmaya', 'वाङ्मय')},
                    {key: 'science' as SavedFilter, label: t('Science', 'विज्ञान')},
                    {
                      key: 'books' as SavedFilter,
                      label: t(`Books (${savedBooksList.length})`, `पुस्तकें (${savedBooksList.length})`),
                    },
                    {
                      key: 'notes' as SavedFilter,
                      label: t(
                        `Passages & Notes (${passageBookmarks.length + resolvedNotes.length})`,
                        `अंश व टिप्पणियाँ (${passageBookmarks.length + resolvedNotes.length})`,
                      ),
                    },
                  ]
                ).map((tab) => {
                  const active = filter === tab.key;
                  return (
                    <motion.button
                      key={tab.key}
                      type="button"
                      role="tab"
                      whileTap={{scale: 0.94}}
                      aria-selected={active}
                      onClick={() => setFilter(tab.key)}
                      className={`relative min-h-[36px] sm:min-h-[42px] shrink-0 whitespace-nowrap rounded-xl border px-3 py-1.5 sm:px-4 sm:py-2 text-xs font-semibold transition-colors sm:text-sm ${
                        isVedicModern
                          ? active
                            ? tab.key === 'science'
                              ? 'border-[#154734] text-[#FBF9F4]'
                              : 'border-[#8A6529] text-[#FBF9F4]'
                            : 'border-[#D5C9B6] bg-[#F3EDE0] text-[#5C564D] hover:text-[#1C1B18]'
                          : active
                            ? tab.key === 'science'
                              ? 'border-[#38D4FF]/70 text-[#E0F8FF]'
                              : 'border-[#F2B84B]/70 text-[#FFF5DD]'
                            : 'border-white/[0.12] bg-[#0B0F1A]/80 text-[#9DA9BE] hover:text-[#FFF8EC]'
                      }`}
                    >
                      {active ? (
                        <motion.span
                          layoutId="savedFilterPill"
                          transition={{type: 'spring', stiffness: 450, damping: 30}}
                          className={`absolute inset-0 rounded-xl ${
                            isVedicModern
                              ? tab.key === 'science'
                                ? 'bg-[#154734]'
                                : 'bg-[#8A6529]'
                              : tab.key === 'science'
                                ? 'bg-[#38D4FF]/22 shadow-[0_0_16px_rgba(56,212,255,0.28)]'
                                : 'bg-[#F2B84B]/22 shadow-[0_0_16px_rgba(242,184,75,0.28)]'
                          }`}
                        />
                      ) : null}
                      <span className="relative z-10">{tab.label}</span>
                    </motion.button>
                  );
                })}
              </div>
            )}
          </div>
        </motion.div>
      </section>

      {totalAll === 0 ? (
        <motion.section
          initial={{opacity: 0, y: 16}}
          animate={{opacity: 1, y: 0}}
          className={`relative overflow-hidden rounded-2xl sm:rounded-3xl border p-5 text-center sm:p-12 ${
            isVedicModern
              ? 'border-[#D8CEBC] bg-[#FBF9F4] shadow-[0_8px_24px_rgba(28,27,24,0.06)]'
              : 'border-[#F2B84B]/30 bg-[#0A0E18]/94 sm:bg-[#0A0E18]/86 sm:backdrop-blur-xl'
          }`}
        >
          <CyberVedicFrame tone="combo" activeTrails={!isVedicModern} corners="ornate" />
          <div
            className={`mx-auto flex h-11 w-11 sm:h-14 sm:w-14 items-center justify-center rounded-xl sm:rounded-2xl border ${
              isVedicModern
                ? 'border-[#D5C5A8] bg-[#F3EDE0] text-[#8A6529]'
                : 'border-[#F2B84B]/40 bg-[#F2B84B]/14 text-[#FFE099] shadow-[0_0_24px_rgba(242,184,75,0.25)]'
            }`}
          >
            <Bookmark className="h-5 w-5 sm:h-6 sm:w-6" />
          </div>
          <h2
            className={`mt-3 sm:mt-4 font-display text-lg font-bold sm:text-3xl ${
              isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF8EC]'
            }`}
          >
            {t(
              'Your sanctuary is awaiting its first bookmark',
              'आपका व्यक्तिगत संग्रह प्रथम प्रविष्टि की प्रतीक्षा में है',
            )}
          </h2>
          <p
            className={`mx-auto mt-1.5 sm:mt-2 max-w-md text-xs sm:text-sm leading-relaxed ${
              isVedicModern ? 'text-[#5C564D]' : 'text-[#AAB6CA]'
            }`}
          >
            {t(
              'Bookmark any Vāṇmaya granth, Science study, Library book, or save passages and notes while reading.',
              'किसी भी वाङ्मय ग्रन्थ, विज्ञान अध्ययन, पुस्तक या विशेष अनुच्छेद को सहेजें ताकि आप कभी भी पुनः देख सकें।',
            )}
          </p>
          <div className="mt-4 sm:mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            <motion.button
              type="button"
              whileHover={{scale: 1.02}}
              whileTap={{scale: 0.96}}
              onClick={() => onEnterRealm('vanmaya')}
              className={`inline-flex min-h-[40px] sm:min-h-[46px] shrink-0 items-center gap-1.5 sm:gap-2 whitespace-nowrap px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-bold ${
                isVedicModern
                  ? 'rounded-xl bg-[#154734] text-[#FBF9F4] hover:bg-[#103829]'
                  : 'rounded-full bg-gradient-to-r from-[#F2B84B] to-[#D4972F] text-[#110C04] shadow-[0_0_22px_rgba(242,184,75,0.3)]'
              }`}
            >
              <BookOpen className="h-4 w-4 shrink-0" />
              <span>{t('Browse Vāṇmaya', 'वाङ्मय ग्रन्थ देखें')}</span>
            </motion.button>
            <motion.button
              type="button"
              whileHover={{scale: 1.02}}
              whileTap={{scale: 0.96}}
              onClick={() => onEnterRealm('science')}
              className={`inline-flex min-h-[40px] sm:min-h-[46px] shrink-0 items-center gap-1.5 sm:gap-2 whitespace-nowrap px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm font-bold ${
                isVedicModern
                  ? 'rounded-xl border border-[#BFA983] bg-[#F3EDE0] text-[#1C1B18] hover:border-[#8A6529]'
                  : 'rounded-full border border-[#38D4FF]/60 bg-[#38D4FF]/16 text-[#D6F5FF] shadow-[0_0_20px_rgba(56,212,255,0.24)]'
              }`}
            >
              <Atom className="h-4 w-4 shrink-0" />
              <span>{t('Browse Science', 'विज्ञान शोध देखें')}</span>
            </motion.button>
          </div>
        </motion.section>
      ) : totalFiltered === 0 ? (
        <section
          className={`rounded-2xl border p-8 text-center ${
            isVedicModern
              ? 'border-[#D8CEBC] bg-[#FBF9F4]'
              : 'border-white/[0.1] bg-[#0A0E18]/86'
          }`}
        >
          <p
            className={`font-display text-2xl ${
              isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF8EC]'
            }`}
          >
            {filter === 'vanmaya'
              ? t('No saved Vāṇmaya items yet', 'अभी कोई सहेजा गया वाङ्मय ग्रन्थ नहीं है')
              : filter === 'science'
                ? t('No saved Science items yet', 'अभी कोई सहेजा गया विज्ञान अध्ययन नहीं है')
                : filter === 'books'
                  ? t('No bookmarked Library volumes yet', 'अभी कोई सहेजी गई पुस्तक नहीं है')
                  : t('No saved passages or notes yet', 'अभी कोई सहेजा गया अंश या टिप्पणी नहीं है')}
          </p>
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`mt-4 inline-flex min-h-[44px] items-center rounded-xl border px-4 py-2 text-xs font-semibold ${
              isVedicModern
                ? 'border-[#C9B99B] bg-[#F3EDE0] text-[#1C1B18] hover:bg-[#E9E0CE]'
                : 'border-white/[0.18] text-[#FFF8EC] hover:bg-white/[0.08]'
            }`}
          >
            {t('Show All Saved', 'सभी सहेजे गए दिखाएँ')}
          </button>
        </section>
      ) : (
        <div className="space-y-6 sm:space-y-10">
          {/* 1. Saved Archive Entries (Vāṇmaya & Science) */}
          {showEntriesSection && (
            <section aria-label={t('Bookmarked Studies', 'सहेजे गए अध्ययन')}>
              <div className="mb-3 sm:mb-4 flex items-baseline justify-between gap-4">
                <h2
                  className={`font-display text-lg sm:text-2xl font-bold ${
                    isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF8EC]'
                  }`}
                >
                  {t('Bookmarked Studies', 'सहेजे गए ग्रन्थ व शोध')}
                </h2>
                <span
                  className={`font-mono text-xs tabular-nums ${
                    isVedicModern ? 'text-[#6E6659]' : 'text-[#8E99AD]'
                  }`}
                >
                  {resolvedEntries.length}{' '}
                  {t(resolvedEntries.length === 1 ? 'entry' : 'entries', 'प्रविष्टियाँ')}
                </span>
              </div>

              <div className="cq-grid-cards">
                {resolvedEntries.map(({record, entry}) => {
                  const isVanmaya = entry.realm === 'vanmaya';
                  return (
                    <motion.article
                      key={entry.id}
                      initial={{opacity: 0, y: 10}}
                      animate={{opacity: 1, y: 0}}
                      transition={{duration: 0.2}}
                      whileHover={{y: -3}}
                      className={`card-contain relative flex flex-row sm:flex-col overflow-hidden rounded-xl sm:rounded-2xl border ${
                        isVedicModern
                          ? `vedic-modern-card-surface ${
                              isVanmaya ? 'border-[#D8CCBA]' : 'border-[#CBD5CF]'
                            }`
                          : `bg-[#0A0E18]/95 ${
                              isVanmaya ? 'border-[#F2B84B]/30' : 'border-[#38D4FF]/30'
                            }`
                      }`}
                    >
                      <div className="hidden sm:block pointer-events-none">
                        <CyberVedicFrame
                          tone={isVanmaya ? 'gold' : 'cyan'}
                          activeTrails={!isVedicModern}
                        />
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenEntry(entry)}
                        className="relative z-10 flex min-w-0 flex-1 flex-row sm:flex-col items-center sm:items-stretch gap-2.5 sm:gap-0 p-2 sm:p-0 text-left"
                      >
                        <div className="relative h-16 w-16 sm:h-36 sm:w-full shrink-0 overflow-hidden rounded-lg sm:rounded-none">
                          <ResilientImage
                            src={entry.imageUrl}
                            alt={entry.imageAlt}
                            objectPosition={entry.imageFocus || 'center'}
                            fallbackTitle={entry.title}
                            className="h-full w-full object-cover"
                          />
                          <div
                            aria-hidden="true"
                            className={
                              isVedicModern
                                ? 'hidden sm:block absolute inset-0 bg-gradient-to-t from-[#1C1B18]/40 via-transparent to-transparent'
                                : 'hidden sm:block absolute inset-0 bg-gradient-to-t from-[#0A0E18] via-[#0A0E18]/35 to-transparent'
                            }
                          />
                        </div>

                        <div className="min-w-0 flex-1 sm:px-5 sm:pt-4 sm:pb-3">
                          <p
                            className={`text-[10px] sm:text-xs font-semibold truncate ${
                              isVedicModern
                                ? isVanmaya
                                  ? 'text-[#8A6529]'
                                  : 'text-[#154734]'
                                : isVanmaya
                                  ? 'text-[#F5C96B]'
                                  : 'text-[#82E2FF]'
                            }`}
                          >
                            {isVanmaya ? t('Vāṇmaya', 'वाङ्मय') : t('Science', 'विज्ञान')} ·{' '}
                            {formatDate(record.savedAt, language)}
                          </p>
                          <h3
                            className={`mt-0.5 sm:mt-1.5 font-display text-[15.5px] leading-snug sm:text-2xl font-bold line-clamp-2 ${
                              isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF8EC]'
                            }`}
                          >
                            {language === 'hi' && entry.titleHi ? entry.titleHi : entry.title}
                          </h3>
                          <p
                            className={`mt-0.5 sm:mt-1.5 line-clamp-1 sm:line-clamp-2 text-[11.5px] sm:text-sm ${
                              isVedicModern ? 'text-[#524D44]' : 'text-[#BCC6D8]'
                            }`}
                          >
                            {language === 'hi' && entry.subtitleHi ? entry.subtitleHi : entry.subtitle}
                          </p>
                        </div>
                      </button>

                      {/* Mobile single-column right action */}
                      <div
                        className={`sm:hidden flex shrink-0 items-center border-l px-1 ${
                          isVedicModern ? 'border-[#E6DEC8]' : 'border-white/[0.08]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => onRemoveEntry(record.entryId, record.realm)}
                          aria-label={`Remove ${entry.title} from saved`}
                          className={`flex h-9 w-9 items-center justify-center rounded-lg transition-colors active:scale-90 ${
                            isVedicModern
                              ? 'text-[#736B5E] active:bg-[#EFE7D7] active:text-[#9B2C2C]'
                              : 'text-[#8E99AD] active:bg-white/[0.08] active:text-red-300'
                          }`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div
                        className={`hidden sm:flex relative z-10 mt-auto items-center justify-between border-t px-5 py-2 ${
                          isVedicModern
                            ? 'border-[#E6DEC8] bg-[#F6F1E6]/65'
                            : 'border-white/[0.08]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => onOpenEntry(entry)}
                          className={`inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap text-xs font-semibold ${
                            isVedicModern
                              ? isVanmaya
                                ? 'text-[#7A561F] hover:text-[#1C1B18]'
                                : 'text-[#154734] hover:text-[#1C1B18]'
                              : isVanmaya
                                ? 'text-[#FFE099] hover:text-[#FFF8EC]'
                                : 'text-[#82E2FF] hover:text-[#FFF8EC]'
                          }`}
                        >
                          <span>{t('Resume Reading', 'पठन जारी रखें')}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                        </button>

                        <button
                          type="button"
                          onClick={() => onRemoveEntry(record.entryId, record.realm)}
                          aria-label={`Remove ${entry.title} from saved`}
                          className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl transition-colors ${
                            isVedicModern
                              ? 'text-[#736B5E] hover:bg-[#EFE7D7] hover:text-[#9B2C2C]'
                              : 'text-[#8E99AD] hover:bg-white/[0.07] hover:text-red-300'
                          }`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </section>
          )}

          {/* 2. Bookmarked Library Volumes */}
          {showBooksSection && (
            <section aria-label={t('Saved Books', 'सहेजी गई पुस्तकें')}>
              <div className="mb-3 sm:mb-4 flex items-baseline justify-between gap-4">
                <h2
                  className={`flex items-center gap-2 font-display text-lg sm:text-2xl font-bold ${
                    isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF8EC]'
                  }`}
                >
                  <Library className={`h-4 w-4 sm:h-5 sm:w-5 ${isVedicModern ? 'text-[#154734]' : 'text-[#F2B84B]'}`} />
                  <span>{t('Saved Library Volumes', 'पुस्तकालय से सहेजी पुस्तकें')}</span>
                </h2>
                <span
                  className={`font-mono text-xs tabular-nums ${
                    isVedicModern ? 'text-[#6E6659]' : 'text-[#8E99AD]'
                  }`}
                >
                  {savedBooksList.length}
                </span>
              </div>

              <div className="cq-grid-cards">
                {savedBooksList.map((book) => {
                  const pos = savedPositions[book.id];
                  const pct = pos ? Math.max(1, Math.min(100, pos.scrollPercent || 0)) : 0;
                  return (
                    <article
                      key={book.id}
                      className={`card-contain flex items-stretch overflow-hidden rounded-xl sm:rounded-2xl border ${
                        isVedicModern
                          ? 'border-[#D8CCBA] bg-[#FBF9F4]'
                          : 'border-white/[0.12] bg-[#0A0E18]/95'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => onOpenBook?.(book.id)}
                        className="flex min-w-0 flex-1 items-center gap-3 p-2.5 sm:p-4 text-left"
                      >
                        <div className="relative h-18 w-14 sm:h-24 sm:w-18 shrink-0 overflow-hidden rounded-lg border border-black/15">
                          <ResilientImage
                            src={book.coverImageUrl}
                            alt={book.coverImageAlt}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p
                            className="font-mono text-[10px] font-semibold uppercase tracking-wider truncate"
                            style={{color: book.accentColor}}
                          >
                            {language === 'hi' ? book.domainLabelHi : book.domainLabel}
                          </p>
                          <h3
                            className={`mt-0.5 font-display text-[15px] sm:text-lg font-bold leading-snug line-clamp-2 ${
                              isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF8EC]'
                            }`}
                          >
                            {language === 'hi' ? book.titleHi : book.title}
                          </h3>
                          <p
                            className={`mt-1 text-[11px] truncate ${
                              isVedicModern ? 'text-[#6E6659]' : 'text-[#9DAAC0]'
                            }`}
                          >
                            {pct > 0
                              ? t(`Reading progress: ${pct}%`, `पठन प्रगति: ${pct}%`)
                              : t(`${book.chapters.length} Chapters`, `${book.chapters.length} अध्याय`)}
                          </p>
                        </div>
                      </button>

                      <div
                        className={`flex shrink-0 items-center border-l px-1.5 ${
                          isVedicModern ? 'border-[#E6DEC8]' : 'border-white/[0.08]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => handleRemoveBookBookmark(book.id)}
                          aria-label={t('Remove book bookmark', 'पुस्तक बुकमार्क हटाएं')}
                          className={`flex h-9 w-9 items-center justify-center rounded-lg transition-colors active:scale-90 ${
                            isVedicModern
                              ? 'text-[#736B5E] hover:text-[#9B2C2C]'
                              : 'text-[#8E99AD] hover:text-red-300'
                          }`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* 3. Saved Passages & Highlights */}
          {showPassagesSection && (
            <section aria-label={t('Highlighted Passages', 'सहेजे गए मुख्य अंश')}>
              <div className="mb-3 sm:mb-4 flex items-baseline justify-between gap-4">
                <h2
                  className={`flex items-center gap-2 font-display text-lg sm:text-2xl font-bold ${
                    isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF8EC]'
                  }`}
                >
                  <BookMarked className={`h-4 w-4 sm:h-5 sm:w-5 ${isVedicModern ? 'text-[#8A6529]' : 'text-[#38D4FF]'}`} />
                  <span>{t('Highlighted Book Passages', 'पुस्तकों से सहेजे गए अंश')}</span>
                </h2>
                <span
                  className={`font-mono text-xs tabular-nums ${
                    isVedicModern ? 'text-[#6E6659]' : 'text-[#8E99AD]'
                  }`}
                >
                  {passageBookmarks.length}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-4">
                {passageBookmarks.map((bm) => {
                  const parentBook = bookMap.get(bm.bookId);
                  const bookLabel = parentBook
                    ? language === 'hi'
                      ? parentBook.titleHi
                      : parentBook.title
                    : bm.bookId;
                  return (
                  <article
                    key={bm.id}
                    className={`flex flex-col justify-between gap-2.5 rounded-xl sm:rounded-2xl border p-3.5 sm:p-5 ${
                      isVedicModern
                        ? 'border-[#D8CCBA] bg-[#FBF9F4]'
                        : 'border-white/[0.1] bg-[#0A0E18]/92'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span
                          className={`font-semibold truncate ${
                            isVedicModern ? 'text-[#8A6529]' : 'text-[#F2C76E]'
                          }`}
                        >
                          {bookLabel} ·{' '}
                          {language === 'hi' ? bm.chapterTitleHi : bm.chapterTitle}
                        </span>
                        <span className="shrink-0 font-mono opacity-65">
                          {formatDate(bm.createdAt, language)}
                        </span>
                      </div>
                      <p
                        className={`text-xs sm:text-sm leading-relaxed line-clamp-3 ${
                          isVedicModern ? 'text-[#2A2620]' : 'text-[#E2E8F5]'
                        }`}
                      >
                        “{language === 'hi' ? bm.excerptHi : bm.excerpt}”
                      </p>
                    </div>
                    <div
                      className={`flex items-center justify-between border-t pt-2 ${
                        isVedicModern ? 'border-[#E6DEC8]' : 'border-white/[0.07]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => onOpenBook?.(bm.bookId)}
                        className={`inline-flex items-center gap-1 text-xs font-semibold ${
                          isVedicModern ? 'text-[#154734]' : 'text-[#82E2FF]'
                        }`}
                      >
                        <FileText className="h-3.5 w-3.5" />
                        <span>{t('Open Volume', 'ग्रन्थ खोलें')}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemovePassage(bm.id)}
                        aria-label={t('Delete passage', 'अंश हटाएं')}
                        className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                          isVedicModern
                            ? 'text-[#736B5E] hover:text-[#9B2C2C]'
                            : 'text-[#8E99AD] hover:text-red-300'
                        }`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* 4. Personal Reflection Notes */}
          {showNotesSection && (
            <section aria-label={t('Personal Reflection Notes', 'व्यक्तिगत स्वाध्याय टिप्पणियाँ')}>
              <div className="mb-3 sm:mb-4 flex items-baseline justify-between gap-4">
                <h2
                  className={`flex items-center gap-2 font-display text-lg sm:text-2xl font-bold ${
                    isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF8EC]'
                  }`}
                >
                  <StickyNote className={`h-4 w-4 sm:h-5 sm:w-5 ${isVedicModern ? 'text-[#154734]' : 'text-[#F2B84B]'}`} />
                  <span>{t('Personal Study Notes', 'स्वाध्याय टिप्पणियाँ')}</span>
                </h2>
                <span
                  className={`font-mono text-xs tabular-nums ${
                    isVedicModern ? 'text-[#6E6659]' : 'text-[#8E99AD]'
                  }`}
                >
                  {resolvedNotes.length}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-4">
                {resolvedNotes.map((note) => (
                  <article
                    key={note.chapterId}
                    className={`flex flex-col justify-between gap-2.5 rounded-xl sm:rounded-2xl border p-3.5 sm:p-5 ${
                      isVedicModern
                        ? 'border-[#D8CCBA] bg-[#F6F1E6]'
                        : 'border-[#F2B84B]/24 bg-[#0D111C]/92'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <p
                        className={`text-[11px] font-semibold truncate ${
                          isVedicModern ? 'text-[#8A6529]' : 'text-[#F2C76E]'
                        }`}
                      >
                        {language === 'hi' ? note.book.titleHi : note.book.title} · {note.chapterTitle}
                      </p>
                      <p
                        className={`text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                          isVedicModern ? 'text-[#1C1B18]' : 'text-[#EDF2FA]'
                        }`}
                      >
                        {note.text}
                      </p>
                    </div>
                    <div
                      className={`flex items-center justify-between border-t pt-2 ${
                        isVedicModern ? 'border-[#E6DEC8]' : 'border-white/[0.07]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => onOpenBook?.(note.book.id)}
                        className={`inline-flex items-center gap-1 text-xs font-semibold ${
                          isVedicModern ? 'text-[#154734]' : 'text-[#FFE29E]'
                        }`}
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        <span>{t('Open Chapter', 'अध्याय खोलें')}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemoveNote(note.chapterId)}
                        aria-label={t('Delete note', 'टिप्पणी हटाएं')}
                        className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                          isVedicModern
                            ? 'text-[#736B5E] hover:text-[#9B2C2C]'
                            : 'text-[#8E99AD] hover:text-red-300'
                        }`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
});
