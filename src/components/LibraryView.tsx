import {memo, useCallback, useEffect, useMemo, useState} from 'react';
import {
  BookMarked,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  LayoutGrid,
  List,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {WORLD_BACKDROPS} from '../data/universeData';
import {
  LEARNING_BOOKS,
  LEARNING_BOOK_DOMAINS,
  type LearningBook,
  type LearningBookDomain,
} from '../data/learningBooksData';
import type {ArchiveEntry, RealmType} from '../types/universe';
import {useLanguage} from '../context/LanguageContext';
import {useTheme} from '../context/ThemeContext';
import {
  BookReadingChamber,
  type PassageBookmark,
  type SavedBookPosition,
} from './BookReadingChamber';
import {CyberVedicFrame, SectionCalligraphyDivider} from './HudFrame';
import {BookCoverEmblem} from './library/BookCoverEmblem';
import {ResilientImage} from './ResilientImage';
import {getResponsiveImageProps} from '../utils/responsiveImage';
import {emitSanctuarySync} from '../hooks/useSanctuaryStore';

const vedicCelestialChart = '/src/assets/images/vedic_bhojpatra_celestial_1796180470140.webp';

interface LibraryViewProps {
  onOpenEntry?: (entry: ArchiveEntry) => void;
  isEntrySaved?: (entryId: string) => boolean;
  onToggleSave?: (entryId: string, realm: RealmType) => void;
  onBackdropChange?: (imageUrl: string | null, mood?: RealmType | null) => void;
  onQuantumInsight?: (entry: ArchiveEntry) => void;
  initialBookId?: string | null;
  onClearInitialBook?: () => void;
}

const COMPLETED_CHAPTERS_STORAGE_KEY = 'vanmaya_learning_library_completed_v1';
const REFLECTION_NOTES_STORAGE_KEY = 'vanmaya_learning_library_notes_v1';
const BOOKMARKED_BOOKS_STORAGE_KEY = 'vanmaya_learning_library_bookmarks_v1';
const SAVED_POSITIONS_STORAGE_KEY = 'vanmaya_learning_library_positions_v1';
const PASSAGE_BOOKMARKS_STORAGE_KEY = 'vanmaya_learning_library_passages_v1';



interface LearningBookCardProps {
  book: LearningBook;
  language: 'en' | 'hi';
  isVedicModern: boolean;
  isBookmarked: boolean;
  completedChaptersCount: number;
  savedPosition?: SavedBookPosition;
  onOpenBook: (book: LearningBook, chapterIndex?: number, scrollPercent?: number) => void;
  onToggleBookmark: (bookId: string) => void;
}

const LearningBookCard = memo(function LearningBookCard({
  book,
  language,
  isVedicModern,
  isBookmarked,
  completedChaptersCount,
  savedPosition,
  onOpenBook,
  onToggleBookmark,
}: LearningBookCardProps) {
  const isHi = language === 'hi';
  const title = isHi ? book.titleHi : book.title;
  const subtitle = isHi ? book.subtitleHi : book.subtitle;
  const domainLabel = isHi ? book.domainLabelHi : book.domainLabel;
  const seriesTag = isHi ? book.seriesTagHi : book.seriesTag;
  const imprint = isHi ? book.editorialImprintHi : book.editorialImprint;

  const hasResumePosition =
    savedPosition !== undefined &&
    (savedPosition.chapterIndex >= 0 || savedPosition.scrollPercent > 5);

  const resumeChapter =
    savedPosition && savedPosition.chapterIndex >= 0
      ? book.chapters[savedPosition.chapterIndex]
      : null;

  return (
    <motion.article
      initial={{opacity: 0, y: 12}}
      animate={{opacity: 1, y: 0}}
      exit={{opacity: 0}}
      transition={{duration: 0.2}}
      className={
        isVedicModern
          ? 'card-contain group relative flex flex-col overflow-hidden rounded-2xl sm:rounded-3xl border border-[#D8CEBC] bg-[#FBF9F4] shadow-[0_4px_14px_rgba(28,27,24,0.06)] sm:shadow-[0_12px_34px_rgba(28,27,24,0.07)] transition-colors duration-200 sm:hover:-translate-y-0.5 hover:border-[#8A6529]/60'
          : 'card-contain group relative flex flex-col overflow-hidden rounded-2xl sm:rounded-3xl border border-white/[0.13] bg-[#080C17]/95 shadow-[0_8px_22px_rgba(0,0,0,0.58)] sm:shadow-[0_20px_55px_rgba(0,0,0,0.78)] transition-colors duration-200 sm:hover:-translate-y-1 hover:border-[#F2B84B]/55'
      }
    >
      {/* MOBILE COMPACT CARD (< sm) */}
      <div className="flex flex-col p-3 sm:hidden">
        <div className="flex items-start gap-3">
          {/* Compact Book Spine Cover Thumbnail */}
          <button
            type="button"
            onClick={() => onOpenBook(book, -1, 0)}
            className={`relative h-[100px] w-[72px] shrink-0 overflow-hidden rounded-xl border text-left ${
              isVedicModern ? 'border-[#D8CEBC]' : 'border-white/[0.14]'
            }`}
          >
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-0 z-10 w-2 border-r border-white/20"
              style={{
                background: `linear-gradient(180deg, ${book.accentColor}85 0%, #090D18 55%, ${book.secondaryColor}85 100%)`,
              }}
            />
            <ResilientImage
              src={book.coverImageUrl}
              alt={book.coverImageAlt}
              className="h-full w-full object-cover opacity-80"
            />
          </button>

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <div
                onClick={() => onOpenBook(book, -1, 0)}
                className="min-w-0 flex-1 cursor-pointer"
              >
                <p
                  className={`truncate text-[10px] font-semibold uppercase tracking-wider ${
                    isHi ? 'font-devanagari' : 'font-mono'
                  }`}
                  style={{color: book.accentColor}}
                >
                  {domainLabel}
                </p>
                <h2
                  className={`mt-0.5 text-[16px] font-bold leading-snug line-clamp-2 ${
                    isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF8EC]'
                  } ${isHi ? 'font-devanagari' : 'font-display'}`}
                >
                  {title}
                </h2>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleBookmark(book.id);
                }}
                aria-label={isHi ? 'पुस्तक बुकमार्क करें' : 'Save volume to reading shelf'}
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors active:scale-92 ${
                  isBookmarked
                    ? 'border-[#F2B84B] bg-[#F2B84B]/22 text-[#FFE099]'
                    : isVedicModern
                      ? 'border-[#D8CEBC] bg-[#F3EDE0] text-[#5C564D]'
                      : 'border-white/12 bg-white/[0.04] text-[#9AA8C0]'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" />
              </button>
            </div>

            <p
              className={`mt-1 line-clamp-2 text-[11.5px] leading-relaxed ${
                isVedicModern ? 'text-[#5C564D]' : 'text-[#B6C2D6]'
              } ${isHi ? 'font-devanagari' : ''}`}
            >
              {isHi ? book.overviewHi : book.overview}
            </p>
          </div>
        </div>

        <div
          className={`mt-2.5 flex items-center justify-between gap-2 border-t pt-2.5 ${
            isVedicModern ? 'border-[#E2D9C8]' : 'border-white/[0.08]'
          }`}
        >
          <span
            className={`truncate text-[10.5px] ${
              isVedicModern ? 'text-[#6E6659]' : 'text-[#9AA8C0]'
            } ${isHi ? 'font-devanagari' : 'font-mono'}`}
          >
            {completedChaptersCount > 0
              ? isHi
                ? `${completedChaptersCount}/${book.chapters.length} पठित · ${book.readTimeHi}`
                : `${completedChaptersCount}/${book.chapters.length} Read · ${book.readTime}`
              : isHi
                ? `${book.chapters.length} अध्याय · ${book.readTimeHi}`
                : `${book.chapters.length} Ch · ${book.readTime}`}
          </span>

          <button
            type="button"
            onClick={() =>
              hasResumePosition && resumeChapter
                ? onOpenBook(book, savedPosition.chapterIndex, savedPosition.scrollPercent)
                : onOpenBook(book, -1, 0)
            }
            className={`inline-flex min-h-[34px] shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1 text-[11px] font-semibold transition-colors ${
              isVedicModern
                ? 'border-[#154734] bg-[#154734] text-[#FBF9F4]'
                : 'border-[#F2B84B]/55 bg-[#F2B84B]/18 text-[#FFE4A3]'
            }`}
          >
            <BookOpen className="h-3 w-3 shrink-0" />
            <span>
              {hasResumePosition && resumeChapter
                ? isHi
                  ? `पढ़ें (${savedPosition.scrollPercent}%)`
                  : `Resume (${savedPosition.scrollPercent}%)`
                : isHi
                  ? 'ग्रन्थ खोलें'
                  : 'Read Book'}
            </span>
          </button>
        </div>
      </div>

      {/* DESKTOP / TABLET FULL HARDCOVER BOOK CARD (sm:+) */}
      <div className="hidden sm:flex sm:flex-1 sm:flex-col">
      {/* Distinct Hardcover Book Jacket Visual Identity */}
      <div
        onClick={() => onOpenBook(book, -1, 0)}
        className={`relative h-64 w-full cursor-pointer overflow-hidden border-b ${
          isVedicModern ? 'border-[#D8CEBC]' : 'border-white/[0.1]'
        }`}
      >
        {/* Hardcover Spine Binding Bar on Left */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 z-20 w-4 border-r border-white/20"
          style={{
            background: `linear-gradient(180deg, ${book.accentColor}75 0%, #090D18 50%, ${book.secondaryColor}75 100%)`,
          }}
        />

        <ResilientImage
          src={book.coverImageUrl}
          alt={book.coverImageAlt}
          className="h-full w-full object-cover opacity-55 transition-transform duration-700 group-hover:scale-105"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, rgba(6, 9, 18, 0.94) 0%, rgba(10, 14, 28, 0.68) 54%, ${book.accentColor}2E 100%)`,
          }}
        />

        {/* Top Series Tag & Shelf Bookmark Button */}
        <div className="absolute top-3.5 right-3.5 left-6 z-20 flex items-center justify-between gap-2">
          <span
            className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-semibold tracking-wide"
            style={{
              borderColor: `${book.accentColor}66`,
              backgroundColor: 'rgba(6, 10, 20, 0.9)',
              color: '#FFF6E0',
            }}
          >
            <BookMarked className="h-3 w-3" style={{color: book.accentColor}} />
            <span className={isHi ? 'font-devanagari' : 'font-mono'}>{seriesTag}</span>
          </span>

          <div className="flex items-center gap-1.5">
            <span
              className="hidden sm:inline-flex items-center gap-1 rounded-lg border border-white/15 bg-[#050811]/88 px-2 py-1 font-mono text-[10px] font-semibold text-[#FFE099]"
              title={isHi ? 'AI निर्मित कला-चित्रण' : 'Bespoke AI Fine-Art Plate'}
            >
              <Sparkles className="h-2.5 w-2.5" style={{color: book.accentColor}} />
              <span>AI ART</span>
            </span>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleBookmark(book.id);
              }}
              aria-label={isHi ? 'पुस्तक बुकमार्क करें' : 'Save volume to reading shelf'}
              className={`flex h-10 w-10 sm:h-9 sm:w-9 items-center justify-center rounded-xl border transition-colors active:scale-92 ${
                isBookmarked
                  ? 'border-[#F2B84B] bg-[#F2B84B]/30 text-[#FFE099]'
                  : 'border-white/15 bg-[#050811]/85 text-[#A8B4CA] hover:text-white'
              }`}
            >
              <BookOpen className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
            </button>
          </div>
        </div>

        {/* Center Bespoke Book Jacket Emblem & Cover Typography */}
        <div className="relative z-10 flex h-full flex-col justify-between p-5 pt-14 pl-7">
          <div className="flex items-center justify-between gap-4">
            <div className="max-w-[74%] space-y-1.5">
              <p
                className={`text-[11px] font-semibold uppercase tracking-wider ${
                  isHi ? 'font-devanagari' : 'font-mono'
                }`}
                style={{color: book.accentColor}}
              >
                {domainLabel}
              </p>
              <h2
                className={`text-xl font-bold leading-snug text-[#FFF8EC] sm:text-2xl ${
                  isHi ? 'font-devanagari' : 'font-display'
                }`}
              >
                {title}
              </h2>
            </div>

            <div className="shrink-0">
              <BookCoverEmblem symbol={book.coverSymbol} accentColor={book.accentColor} />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2.5 text-[11px] text-[#CBD5E8]">
            <span className={isHi ? 'font-devanagari' : 'font-mono'}>
              {isHi
                ? `${book.chapters.length} पूर्ण अध्याय · ~${book.totalWords.toLocaleString()} शब्द`
                : `${book.chapters.length} Unabridged Chapters · ~${book.totalWords.toLocaleString()} Words`}
            </span>
            <span
              className={`rounded-md border border-white/15 bg-white/[0.06] px-2 py-0.5 ${
                isHi ? 'font-devanagari' : 'font-mono'
              }`}
            >
              {isHi ? book.difficultyHi : book.difficulty}
            </span>
          </div>
        </div>
      </div>

      {/* Card Body: Editorial Imprint, Subtitle, Synopsis & Table of Contents Preview */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div className="space-y-3.5">
          <p
            className={`text-[11px] uppercase tracking-wider ${
              isVedicModern ? 'text-[#6E6659]' : 'text-[#9AA8C0]'
            } ${isHi ? 'font-devanagari text-xs' : 'font-mono'}`}
          >
            {imprint}
          </p>

          <p
            className={`text-xs font-medium ${
              isVedicModern ? 'text-[#8A6529]' : 'text-[#E5C378]'
            } ${isHi ? 'font-devanagari text-[13.5px]' : 'font-pothi-en italic text-sm'}`}
          >
            {subtitle}
          </p>

          <p
            className={`line-clamp-3 text-sm leading-relaxed ${
              isVedicModern ? 'text-[#4E4940]' : 'text-[#C9D3E6]'
            } ${isHi ? 'font-devanagari' : ''}`}
          >
            {isHi ? book.overviewHi : book.overview}
          </p>

          {/* Table of Contents Preview Box */}
          <div
            className={`space-y-1.5 rounded-2xl border p-3.5 ${
              isVedicModern
                ? 'border-[#E2D9C8] bg-[#F3EDE0]/85'
                : 'border-white/[0.08] bg-[#050811]/75'
            }`}
          >
            <div className="flex items-center justify-between">
              <p
                className={`text-[10.5px] font-semibold uppercase tracking-wider ${
                  isVedicModern ? 'text-[#6E6659]' : 'text-[#95A3BC]'
                } ${isHi ? 'font-devanagari text-xs' : 'font-mono'}`}
              >
                {isHi ? 'अध्याय अनुक्रमणिका झलक' : 'Chapters in This Volume'}
              </p>
              <span
                className={`font-mono text-[10px] ${
                  isVedicModern ? 'text-[#154734] font-semibold' : 'text-[#E5C378]'
                }`}
              >
                {isHi ? book.readTimeHi : book.readTime}
              </span>
            </div>
            <ul className="space-y-1 pt-0.5">
              {book.chapters.slice(0, 4).map((ch) => (
                <li
                  key={ch.id}
                  className={`flex items-baseline gap-2 text-xs ${
                    isVedicModern ? 'text-[#2A2620]' : 'text-[#E4ECF7]'
                  } ${isHi ? 'font-devanagari' : ''}`}
                >
                  <span
                    className={`shrink-0 font-mono text-[10px] font-bold ${
                      isVedicModern ? 'text-[#8A6529]' : ''
                    }`}
                    style={isVedicModern ? undefined : {color: book.accentColor}}
                  >
                    {isHi ? `${ch.numeralHi}.` : `${ch.numeralRoman}.`}
                  </span>
                  <span className="line-clamp-1">
                    {isHi ? ch.titleHi : ch.title}
                  </span>
                </li>
              ))}
              {book.chapters.length > 4 && (
                <li
                  className={`pl-4 text-[11px] italic ${
                    isVedicModern ? 'text-[#6E6659]' : 'text-[#9AA8C0]'
                  } ${isHi ? 'font-devanagari not-italic' : ''}`}
                >
                  {isHi
                    ? `+ उपसंहार एवं समग्र समन्वय अध्याय`
                    : `+ Concluding Synthesis Chapter`}
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Footer Actions: Resume Reading Position or Open Frontispiece */}
        <div
          className={`mt-5 space-y-2.5 border-t pt-4 ${
            isVedicModern ? 'border-[#E2D9C8]' : 'border-white/[0.08]'
          }`}
        >
          {hasResumePosition && resumeChapter && (
            <button
              type="button"
              onClick={() =>
                onOpenBook(
                  book,
                  savedPosition.chapterIndex,
                  savedPosition.scrollPercent
                )
              }
              className={
                isVedicModern
                  ? 'flex w-full items-center justify-between rounded-xl border border-[#154734]/35 bg-[#ECF3F0] px-3.5 py-2 text-left text-xs font-semibold text-[#154734] transition-colors hover:bg-[#DFECE6]'
                  : 'flex w-full items-center justify-between rounded-xl border border-[#34D399]/45 bg-[#34D399]/12 px-3.5 py-2 text-left text-xs font-semibold text-[#A7F3D0] transition-colors hover:bg-[#34D399]/22'
              }
            >
              <span className="inline-flex items-center gap-1.5">
                <RotateCcw className="h-3.5 w-3.5 shrink-0" />
                <span className={`line-clamp-1 ${isHi ? 'font-devanagari' : ''}`}>
                  {isHi
                    ? `पठन जारी रखें: अध्याय ${resumeChapter.numeralHi} (${savedPosition.scrollPercent}%)`
                    : `Resume: Chapter ${resumeChapter.numeralRoman} (${savedPosition.scrollPercent}%)`}
                </span>
              </span>
              <span className="shrink-0 font-mono text-[10px] underline">
                {isHi ? 'खोलें →' : 'Resume →'}
              </span>
            </button>
          )}

          <div className="flex items-center justify-between gap-3">
            <div className={`text-xs ${isVedicModern ? 'text-[#5C564D]' : 'text-[#9AA8C0]'}`}>
              {completedChaptersCount > 0 ? (
                <span
                  className={`inline-flex items-center gap-1.5 font-semibold ${
                    isVedicModern ? 'text-[#154734]' : 'text-[#34D399]'
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span className={isHi ? 'font-devanagari' : ''}>
                    {isHi
                      ? `${completedChaptersCount}/${book.chapters.length} अध्याय पठित`
                      : `${completedChaptersCount}/${book.chapters.length} Chapters Read`}
                  </span>
                </span>
              ) : (
                <span
                  className={`inline-flex items-center gap-1 text-[11px] ${
                    isVedicModern ? 'text-[#6E6659]' : 'text-[#A8B4CA]'
                  }`}
                >
                  <Clock
                    className={`h-3 w-3 ${isVedicModern ? 'text-[#8A6529]' : 'text-[#E5C378]'}`}
                  />
                  <span className={isHi ? 'font-devanagari' : ''}>
                    {isHi ? 'द्विभाषी पूर्ण ग्रन्थ' : 'Unabridged Bilingual Edition'}
                  </span>
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => onOpenBook(book, -1, 0)}
              className={
                isVedicModern
                  ? 'inline-flex items-center gap-2 rounded-xl border border-[#154734] bg-[#154734] px-4 py-2.5 text-xs font-semibold text-[#FBF9F4] transition-all hover:bg-[#103829]'
                  : 'inline-flex items-center gap-2 rounded-xl border border-[#F2B84B]/55 bg-[#F2B84B]/18 px-4 py-2.5 text-xs font-semibold text-[#FFE4A3] transition-all hover:bg-[#F2B84B]/32 hover:text-white'
              }
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span className={isHi ? 'font-devanagari text-sm' : ''}>
                {isHi ? 'ग्रन्थ-कक्ष खोलें' : 'Enter Reading Chamber'}
              </span>
            </button>
          </div>
        </div>
      </div>
      </div>
    </motion.article>
  );
});

export const LibraryView = memo(function LibraryView({
  onBackdropChange,
  initialBookId,
  onClearInitialBook,
}: LibraryViewProps) {
  const {language, setLanguage, t} = useLanguage();
  const {isVedicModern} = useTheme();
  const isHi = language === 'hi';

  const [selectedDomain, setSelectedDomain] = useState<LearningBookDomain>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileViewMode, setMobileViewMode] = useState<'shelf' | 'list'>('shelf');
  const [activeBookState, setActiveBookState] = useState<{
    book: LearningBook;
    chapterIndex: number;
    scrollPercent: number;
  } | null>(null);

  const [customBookCovers] = useState<Record<string, string>>({});

  const [completedChapters, setCompletedChapters] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(COMPLETED_CHAPTERS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const [reflectionNotes, setReflectionNotes] = useState<Record<string, string>>(() => {
    try {
      const raw = localStorage.getItem(REFLECTION_NOTES_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const [bookmarkedBooks, setBookmarkedBooks] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(BOOKMARKED_BOOKS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const [savedPositions, setSavedPositions] = useState<
    Record<string, SavedBookPosition>
  >(() => {
    try {
      const raw = localStorage.getItem(SAVED_POSITIONS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const [passageBookmarks, setPassageBookmarks] = useState<PassageBookmark[]>(() => {
    try {
      const raw = localStorage.getItem(PASSAGE_BOOKMARKS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const backdropUrl = activeBookState
      ? activeBookState.book.coverImageUrl
      : WORLD_BACKDROPS.library.imageUrl;
    onBackdropChange?.(backdropUrl, null);
  }, [activeBookState, onBackdropChange]);

  const handleToggleBookmark = useCallback((bookId: string) => {
    setBookmarkedBooks((prev) => {
      const next = {...prev, [bookId]: !prev[bookId]};
      try {
        localStorage.setItem(BOOKMARKED_BOOKS_STORAGE_KEY, JSON.stringify(next));
        emitSanctuarySync();
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const handleToggleChapterComplete = useCallback((chapterId: string) => {
    setCompletedChapters((prev) => {
      const next = {...prev, [chapterId]: !prev[chapterId]};
      try {
        localStorage.setItem(COMPLETED_CHAPTERS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const handleReflectionChange = useCallback((chapterId: string, text: string) => {
    setReflectionNotes((prev) => {
      const next = {...prev, [chapterId]: text};
      try {
        localStorage.setItem(REFLECTION_NOTES_STORAGE_KEY, JSON.stringify(next));
        emitSanctuarySync();
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const handleSavePosition = useCallback((pos: SavedBookPosition) => {
    setSavedPositions((prev) => {
      const next = {...prev, [pos.bookId]: pos};
      try {
        localStorage.setItem(SAVED_POSITIONS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const handleTogglePassageBookmark = useCallback(
    (bm: Omit<PassageBookmark, 'id' | 'createdAt'>) => {
      setPassageBookmarks((prev) => {
        const exists = prev.find(
          (item) => item.bookId === bm.bookId && item.sectionId === bm.sectionId
        );
        const next = exists
          ? prev.filter((item) => item.id !== exists.id)
          : [
              {
                ...bm,
                id: `${bm.bookId}-${bm.sectionId}-${Date.now()}`,
                createdAt: Date.now(),
              },
              ...prev,
            ];
        try {
          localStorage.setItem(PASSAGE_BOOKMARKS_STORAGE_KEY, JSON.stringify(next));
          emitSanctuarySync();
        } catch {
          // ignore
        }
        return next;
      });
    },
    []
  );

  const handleRemovePassageBookmark = useCallback((bookmarkId: string) => {
    setPassageBookmarks((prev) => {
      const next = prev.filter((item) => item.id !== bookmarkId);
      try {
        localStorage.setItem(PASSAGE_BOOKMARKS_STORAGE_KEY, JSON.stringify(next));
        emitSanctuarySync();
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const handleOpenBook = useCallback(
    (book: LearningBook, chapterIndex = -1, scrollPercent = 0) => {
      setActiveBookState({book, chapterIndex, scrollPercent});
    },
    []
  );

  const handleCloseBook = useCallback(() => {
    setActiveBookState(null);
  }, []);

  useEffect(() => {
    if (!initialBookId) return;
    const match = LEARNING_BOOKS.find((b) => b.id === initialBookId);
    if (match) {
      setActiveBookState({book: match, chapterIndex: -1, scrollPercent: 0});
    }
    onClearInitialBook?.();
  }, [initialBookId, onClearInitialBook]);

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return LEARNING_BOOKS.filter((book) => {
      const matchesDomain =
        selectedDomain === 'all' || book.domain === selectedDomain;
      if (!matchesDomain) return false;
      if (!q) return true;

      const haystack = [
        book.title,
        book.titleHi,
        book.subtitle,
        book.subtitleHi,
        book.domainLabel,
        book.domainLabelHi,
        book.editorialImprint,
        book.editorialImprintHi,
        book.overview,
        book.overviewHi,
        ...book.corePillars,
        ...book.corePillarsHi,
        ...book.chapters.flatMap((ch) => [
          ch.title,
          ch.titleHi,
          ch.subtitle,
          ch.subtitleHi,
          ch.corePrinciple,
          ch.corePrincipleHi,
        ]),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [selectedDomain, searchQuery]);

  // Calculate most recently read book for the "Continue Reading" Shelf Banner
  const mostRecentReading = useMemo(() => {
    const entries = Object.values(savedPositions).sort(
      (a, b) => b.updatedAt - a.updatedAt
    );
    for (const pos of entries) {
      if (pos.chapterIndex >= 0) {
        const foundBook = LEARNING_BOOKS.find((b) => b.id === pos.bookId);
        if (foundBook) {
          return {
            book: foundBook,
            position: pos,
            chapter:
              foundBook.chapters[pos.chapterIndex] || foundBook.chapters[0],
          };
        }
      }
    }
    return null;
  }, [savedPositions]);

  const activeDomainMeta =
    LEARNING_BOOK_DOMAINS.find((d) => d.id === selectedDomain) ||
    LEARNING_BOOK_DOMAINS[0];

  const totalLibraryWords = useMemo(
    () => LEARNING_BOOKS.reduce((acc, b) => acc + b.totalWords, 0),
    []
  );

  return (
    <div className="space-y-3.5 sm:space-y-12">
      {/* Priority Mobile Resume Banner when an Active Book Exists */}
      {mostRecentReading && (
        <div
          className={`md:hidden flex items-center justify-between gap-2.5 rounded-xl border p-2.5 ${
            isVedicModern
              ? 'border-[#154734]/30 bg-[#ECF3F0]'
              : 'border-[#34D399]/35 bg-[#061214]/90'
          }`}
        >
          <button
            type="button"
            onClick={() =>
              handleOpenBook(
                mostRecentReading.book,
                mostRecentReading.position.chapterIndex,
                mostRecentReading.position.scrollPercent
              )
            }
            className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
          >
            <div className="relative h-12 w-9 shrink-0 overflow-hidden rounded-lg border border-black/15">
              <ResilientImage
                src={customBookCovers[mostRecentReading.book.id] || mostRecentReading.book.coverImageUrl}
                alt={mostRecentReading.book.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p
                className={`text-[10px] font-bold uppercase tracking-wider ${
                  isVedicModern ? 'text-[#154734]' : 'text-[#34D399]'
                }`}
              >
                {t('Continue Reading', 'पठन जारी रखें')} · {mostRecentReading.position.scrollPercent}%
              </p>
              <p
                className={`truncate text-[13.5px] font-bold ${
                  isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF8EC]'
                } ${isHi ? 'font-devanagari' : 'font-display'}`}
              >
                {isHi ? mostRecentReading.book.titleHi : mostRecentReading.book.title}
              </p>
              <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-black/15">
                <div
                  className={`h-full rounded-full ${isVedicModern ? 'bg-[#154734]' : 'bg-[#34D399]'}`}
                  style={{width: `${Math.max(6, mostRecentReading.position.scrollPercent)}%`}}
                />
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() =>
              handleOpenBook(
                mostRecentReading.book,
                mostRecentReading.position.chapterIndex,
                mostRecentReading.position.scrollPercent
              )
            }
            className={`inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold active:scale-95 ${
              isVedicModern
                ? 'bg-[#154734] text-[#FBF9F4]'
                : 'bg-[#34D399] text-[#04140D]'
            }`}
          >
            <span>{t('Resume', 'पढ़ें')}</span>
          </button>
        </div>
      )}

      {/* Dedicated Book Learning Library Header Banner */}
      <section
        className={
          isVedicModern
            ? 'relative overflow-hidden rounded-2xl sm:rounded-3xl border border-[#C9B38C] bg-[#FBF9F4] p-3.5 shadow-[0_8px_22px_rgba(28,27,24,0.06)] sm:p-10'
            : 'relative overflow-hidden rounded-2xl sm:rounded-3xl border border-[#F2B84B]/35 bg-[#070A14]/88 sm:bg-[#070A14]/55 p-3.5 shadow-[0_10px_28px_rgba(0,0,0,0.55)] sm:shadow-[0_20px_54px_rgba(0,0,0,0.75)] sm:backdrop-blur-2xl sm:p-10'
        }
      >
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
                  'linear-gradient(112deg, var(--vm-scrim-start, rgba(253,251,244,0.92)) 0%, var(--vm-scrim-mid, rgba(248,242,228,0.72)) 54%, var(--vm-scrim-end, rgba(239,229,208,0.34)) 100%)',
              }}
            />
          </div>
        ) : (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              {...getResponsiveImageProps(WORLD_BACKDROPS.library.imageUrl, '(max-width: 1024px) 100vw, 1280px')}
              alt={WORLD_BACKDROPS.library.imageAlt}
              decoding="async"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover opacity-55 sm:animate-camera-drift"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(112deg, rgba(6, 9, 19, 0.94) 0%, rgba(10, 14, 28, 0.76) 56%, rgba(7, 10, 20, 0.56) 100%)',
              }}
            />
          </div>
        )}

        <div className="hidden sm:block pointer-events-none">
          <CyberVedicFrame tone="gold" activeTrails={!isVedicModern} corners="ornate" />
        </div>

        <div className="relative z-10 space-y-2.5 sm:space-y-5">
          {/* Top Badge Row + AI Studio Trigger */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div
              className={
                isVedicModern
                  ? 'inline-flex items-center gap-1.5 rounded-full border border-[#8A6529]/35 bg-[#F3EDE0] px-2.5 py-0.5 sm:px-3 sm:py-1 text-[10.5px] sm:text-xs font-semibold text-[#7A561F]'
                  : 'inline-flex items-center gap-1.5 rounded-full border border-[#F2B84B]/40 bg-[#F2B84B]/14 px-2.5 py-0.5 sm:px-3 sm:py-1 text-[10.5px] sm:text-xs font-semibold text-[#FFE099]'
              }
            >
              <BookOpen className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
              <span className="font-devanagari">प्रज्ञा-पुस्तकालय</span>
              <span>·</span>
              <span>
                {t(
                  `12 Volumes`,
                  `१२ ग्रन्थ`
                )}
                <span className="hidden sm:inline">
                  {t(
                    ` · ~${totalLibraryWords.toLocaleString()} Words`,
                    ` · ~${totalLibraryWords.toLocaleString()} शब्द`
                  )}
                </span>
              </span>
            </div>

            <div className="flex items-center gap-2">

              <div
                className={`hidden lg:flex items-center gap-2 rounded-2xl border px-2.5 py-1.5 ${
                  isVedicModern
                    ? 'border-[#D8CEBC] bg-[#F3EDE0]'
                    : 'border-[#F2B84B]/35 bg-[#050811]/90'
                }`}
              >
                <span
                  className={`text-[11px] font-medium ${
                    isVedicModern ? 'text-[#5C564D]' : 'text-[#A8B5CC]'
                  }`}
                >
                  {t('Book Language:', 'ग्रन्थ भाषा:')}
                </span>
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                    language === 'en'
                      ? isVedicModern
                        ? 'bg-[#154734] text-[#FBF9F4]'
                        : 'bg-[#F2B84B] text-[#060911]'
                      : isVedicModern
                        ? 'text-[#4E4940] hover:text-[#1C1B18]'
                        : 'text-[#B8C4D9] hover:text-white'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('hi')}
                  className={`rounded-lg px-2.5 py-1 font-devanagari text-xs font-semibold transition-colors ${
                    language === 'hi'
                      ? isVedicModern
                        ? 'bg-[#154734] text-[#FBF9F4]'
                        : 'bg-[#F2B84B] text-[#060911]'
                      : isVedicModern
                        ? 'text-[#4E4940] hover:text-[#1C1B18]'
                        : 'text-[#B8C4D9] hover:text-white'
                  }`}
                >
                  हिन्दी
                </button>
              </div>
            </div>
          </div>

          <div className="max-w-3xl space-y-1.5 sm:space-y-3">
            <h1
              className={
                isVedicModern
                  ? `text-[21px] font-bold tracking-tight text-[#1C1B18] sm:text-5xl ${
                      isHi ? 'font-devanagari leading-snug' : 'font-display'
                    }`
                  : `bg-gradient-to-r from-[#FFF8EC] via-[#F5D590] to-[#82E2FF] bg-clip-text text-[21px] font-bold tracking-tight text-transparent sm:text-5xl ${
                      isHi ? 'font-devanagari leading-snug' : 'font-display'
                    }`
              }
            >
              {t('Sovereign Digital', 'गहन स्वाध्याय एवं जीवन-दर्शन')}{' '}
              <span
                className={
                  isVedicModern
                    ? 'italic font-normal text-[#154734]'
                    : 'italic font-normal text-[#82E2FF]'
                }
              >
                {t('Book Sanctuary', 'डिजिटल ग्रन्थालय')}
              </span>
            </h1>

            <p
              className={`hidden sm:block text-sm leading-relaxed sm:text-base ${
                isVedicModern ? 'text-[#4E4940]' : 'text-[#D2DBEC]'
              } ${isHi ? 'font-devanagari' : ''}`}
            >
              {t(
                'Sit down with twelve complete, long-form bilingual monographs across Intention & Mindset, Emotional Mastery, Human Psychology, Purposeful Longevity, Strategic Statecraft, and Habit Architecture. Every volume features bespoke AI fine-art cover plates and opens inside a distraction-free Book Reading Chamber with live AI chapter visualization, table of contents, and automatic reading-position memory.',
                'संकल्प-शक्ति, भावनात्मक स्वामित्व, मानव मनोविज्ञान, सार्थक दीर्घायु, रणनीतिक विवेक और आदत-स्थापत्य के ६ ज्ञान-क्षेत्रों पर रचित १२ पूर्ण-आकार के द्विभाषी (हिन्दी/English) मौलिक ग्रन्थ। प्रत्येक पुस्तक विशेष AI कला-चित्रण (AI Imagery) से सुसज्जित है और एक प्रीमियम "ग्रन्थ-पठन कक्ष" में खुलती है—जहाँ लाइव AI अध्याय-चित्रण, विषय-सूची, पृष्ठ-बुकमार्क और तीन काग़ज़ थीम उपलब्ध हैं।'
              )}
            </p>
          </div>

          {/* Desktop Resume Reading Shelf Banner */}
          {mostRecentReading && (
            <div
              className={`hidden md:flex flex-col justify-between gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center ${
                isVedicModern
                  ? 'border-[#154734]/30 bg-[#ECF3F0]'
                  : 'border-[#34D399]/35 bg-[#061214]/85'
              }`}
            >
              <div className="space-y-0.5">
                <div
                  className={`flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider ${
                    isVedicModern ? 'text-[#154734]' : 'text-[#34D399]'
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span className={isHi ? 'font-devanagari text-xs' : 'font-mono'}>
                    {t('Continue Where You Left Off', 'अपना पिछला स्वाध्याय जारी रखें')}
                  </span>
                </div>
                <p
                  className={`text-sm font-bold ${
                    isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF8EC]'
                  } ${isHi ? 'font-devanagari' : 'font-display'}`}
                >
                  {isHi
                    ? mostRecentReading.book.titleHi
                    : mostRecentReading.book.title}{' '}
                  <span
                    className={`font-normal ${
                      isVedicModern ? 'text-[#4E4940]' : 'text-[#9AA8C0]'
                    }`}
                  >
                    —{' '}
                    {isHi
                      ? `अध्याय ${mostRecentReading.chapter.numeralHi}: ${mostRecentReading.chapter.titleHi} (${mostRecentReading.position.scrollPercent}%)`
                      : `Chapter ${mostRecentReading.chapter.numeralRoman}: ${mostRecentReading.chapter.title} (${mostRecentReading.position.scrollPercent}%)`}
                  </span>
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  handleOpenBook(
                    mostRecentReading.book,
                    mostRecentReading.position.chapterIndex,
                    mostRecentReading.position.scrollPercent
                  )
                }
                className={
                  isVedicModern
                    ? 'inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#154734] bg-[#154734] px-4 py-2 text-xs font-semibold text-[#FBF9F4] transition-colors hover:bg-[#103829]'
                    : 'inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#34D399]/50 bg-[#34D399]/20 px-4 py-2 text-xs font-semibold text-[#A7F3D0] transition-colors hover:bg-[#34D399]/30'
                }
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span className={isHi ? 'font-devanagari' : ''}>
                  {t('Resume Reading', 'पठन जारी रखें')}
                </span>
              </button>
            </div>
          )}

          {/* Search Input Bar */}
          <div className="pt-0.5">
            <div className="relative max-w-2xl">
              <Search
                className={`absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 ${
                  isVedicModern ? 'text-[#7A7164]' : 'text-[#8B98B0]'
                }`}
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t(
                  'Search volumes by title, topic, chapter...',
                  'शीर्षक, अध्याय या विषय से ग्रन्थ खोजें...'
                )}
                className={
                  isVedicModern
                    ? `h-10 sm:h-11 w-full rounded-xl sm:rounded-2xl border border-[#D8CEBC] bg-[#FBF9F4] pr-9 pl-9 sm:pl-10 text-sm text-[#1C1B18] placeholder-[#7E7668] shadow-[inset_0_1px_2px_rgba(28,27,24,0.04)] transition-colors focus:border-[#154734] focus:outline-none ${
                        isHi ? 'font-devanagari' : ''
                      }`
                    : `h-10 sm:h-11 w-full rounded-xl sm:rounded-2xl border border-white/[0.16] bg-[#050810]/88 pr-9 pl-9 sm:pl-10 text-sm text-[#FFF8EC] placeholder-[#7C88A0] shadow-inner transition-colors focus:border-[#F2B84B] focus:outline-none ${
                        isHi ? 'font-devanagari' : ''
                      }`
                }
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={t('Clear search', 'खोज साफ़ करें')}
                  className={`absolute top-1/2 right-2.5 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg ${
                    isVedicModern
                      ? 'text-[#6E6659] hover:text-[#1C1B18]'
                      : 'text-[#8B98B0] hover:text-[#FFF8EC]'
                  }`}
                >
                  <X className="h-4 w-4" />
                </button>
              ) : null}
            </div>
          </div>

        </div>
      </section>

      {/* Sticky Domain Filter Rail Docked Beneath TopBar While Scrolling */}
      <div
        className={`sticky top-[42px] lg:top-14 z-20 -mx-3 px-3 py-2 backdrop-blur-xl transition-colors sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 ${
          isVedicModern
            ? 'border-b border-[var(--vm-border,#D8CBB4)]/70 bg-[var(--vm-bg,#F5F0E3)]/88'
            : 'border-b border-white/[0.08] bg-[#05070E]/82'
        }`}
      >
        <div className="no-scrollbar flex gap-1.5 sm:gap-2 overflow-x-auto">
          {LEARNING_BOOK_DOMAINS.map((domain) => {
            const isActive = selectedDomain === domain.id;
            const count =
              domain.id === 'all'
                ? LEARNING_BOOKS.length
                : LEARNING_BOOKS.filter((b) => b.domain === domain.id).length;

            return (
              <button
                key={domain.id}
                type="button"
                onClick={() => setSelectedDomain(domain.id)}
                className={
                  isVedicModern
                    ? `inline-flex min-h-[34px] sm:min-h-[38px] shrink-0 whitespace-nowrap items-center gap-1.5 rounded-xl border px-2.5 py-1 sm:px-3 sm:py-1.5 text-xs font-semibold transition-all active:scale-95 ${
                        isActive
                          ? 'border-[#154734] bg-[#154734] text-[#FBF9F4] shadow-xs'
                          : 'border-[#D8CEBC] bg-[#F3EDE0] text-[#4E4940] hover:border-[#8A6529]/55 hover:text-[#1C1B18]'
                      } ${isHi ? 'font-devanagari' : ''}`
                    : `inline-flex min-h-[34px] sm:min-h-[38px] shrink-0 whitespace-nowrap items-center gap-1.5 rounded-xl border px-2.5 py-1 sm:px-3 sm:py-1.5 text-xs font-semibold transition-all active:scale-95 ${
                        isActive
                          ? 'border-[#F2B84B]/65 bg-[#F2B84B]/22 text-[#FFE5A3] shadow-sm'
                          : 'border-white/[0.11] bg-[#050811]/75 text-[#9AA8C0] hover:border-white/25 hover:text-[#FFF8EC]'
                      } ${isHi ? 'font-devanagari' : ''}`
                }
              >
                <span>{isHi ? domain.labelHi : domain.label}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                    isVedicModern
                      ? isActive
                        ? 'bg-white/20 text-[#FBF9F4]'
                        : 'bg-[#E5DDD0] text-[#5C564D]'
                      : 'bg-white/[0.08]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="hidden sm:block">
        <SectionCalligraphyDivider
          tone="gold"
          sanskritMotif="स्वाध्याय ◇ प्रज्ञा ◇ रूपान्तरण"
        />
      </div>

      {/* Active Domain Overview & Books Collection */}
      <section aria-label="Learning Books Collection">
        <div className="mb-3 sm:mb-6 flex items-center justify-between gap-2.5">
          <div className="min-w-0">
            <h2
              className={`truncate text-[17px] font-bold sm:text-xl ${
                isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF8EC]'
              } ${isHi ? 'font-devanagari' : 'font-display'}`}
            >
              {isHi ? activeDomainMeta.labelHi : activeDomainMeta.label}
            </h2>
            <p
              className={`hidden sm:block text-xs sm:text-sm ${
                isVedicModern ? 'text-[#5C564D]' : 'text-[#9DAAC0]'
              } ${isHi ? 'font-devanagari' : ''}`}
            >
              {isHi ? activeDomainMeta.descriptionHi : activeDomainMeta.description}
            </p>
          </div>

          {/* Mobile Shelf vs List Switcher */}
          <div className="flex items-center gap-2 shrink-0">
            <div
              className={`md:hidden inline-flex rounded-xl border p-0.5 ${
                isVedicModern
                  ? 'border-[#D8CEBC] bg-[#F3EDE0]'
                  : 'border-white/[0.12] bg-[#0B0F1A]'
              }`}
            >
              <button
                type="button"
                onClick={() => setMobileViewMode('shelf')}
                aria-label={t('Bookshelf View', 'शेल्फ़ दृश्य')}
                className={`flex h-8 w-8 items-center justify-center rounded-lg transition ${
                  mobileViewMode === 'shelf'
                    ? isVedicModern
                      ? 'bg-[#154734] text-[#FBF9F4]'
                      : 'bg-[#F2B84B] text-[#140D04]'
                    : isVedicModern
                      ? 'text-[#5C564D]'
                      : 'text-[#8E9BB2]'
                }`}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setMobileViewMode('list')}
                aria-label={t('List View', 'सूची दृश्य')}
                className={`flex h-8 w-8 items-center justify-center rounded-lg transition ${
                  mobileViewMode === 'list'
                    ? isVedicModern
                      ? 'bg-[#154734] text-[#FBF9F4]'
                      : 'bg-[#F2B84B] text-[#140D04]'
                    : isVedicModern
                      ? 'text-[#5C564D]'
                      : 'text-[#8E9BB2]'
                }`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>

            <p
              className={`hidden md:block font-mono text-xs uppercase tracking-wider ${
                isVedicModern ? 'text-[#6E6659]' : 'text-[#9DAAC0]'
              }`}
            >
              {t('Showing', 'प्रदर्शित')}{' '}
              <span className={`font-bold ${isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF8EC]'}`}>
                {filteredBooks.length}
              </span>{' '}
              {t('Complete Volumes', 'पूर्ण अध्ययन ग्रन्थ')}
            </p>
          </div>
        </div>

        {filteredBooks.length === 0 ? (
          <div
            className={
              isVedicModern
                ? 'rounded-2xl sm:rounded-3xl border border-[#D8CEBC] bg-[#FBF9F4] p-8 sm:p-12 text-center'
                : 'rounded-2xl sm:rounded-3xl border border-white/[0.1] bg-[#0A0E18]/80 p-8 sm:p-12 text-center'
            }
          >
            <p
              className={`text-lg ${
                isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF8EC]'
              } ${isHi ? 'font-devanagari' : 'font-display'}`}
            >
              {t('No matching volumes found', 'कोई अध्ययन ग्रन्थ नहीं मिला')}
            </p>
            <p
              className={`mt-1 text-sm ${
                isVedicModern ? 'text-[#5C564D]' : 'text-[#8B98B0]'
              } ${isHi ? 'font-devanagari' : ''}`}
            >
              {t(
                'Try searching with a different keyword or select All Learning Books.',
                'कृपया अन्य शब्द से खोजें अथवा समस्त ज्ञान पुस्तकें चुनें।'
              )}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedDomain('all');
              }}
              className={
                isVedicModern
                  ? 'mt-4 rounded-xl border border-[#154734] bg-[#154734] px-4 py-2 text-xs font-semibold text-[#FBF9F4] hover:bg-[#103829]'
                  : 'mt-4 rounded-xl border border-[#F2B84B]/40 bg-[#F2B84B]/12 px-4 py-2 text-xs font-semibold text-[#FFE099]'
              }
            >
              {t('Reset Filters', 'फ़िल्टर रीसेट करें')}
            </button>
          </div>
        ) : (
          <>
            {/* MOBILE ANDROID VIEW (< md): Play Books / Kindle Shelves OR Clean List Rows */}
            <div className="md:hidden">
              {mobileViewMode === 'shelf' && selectedDomain === 'all' && !searchQuery.trim() ? (
                <div className="space-y-4">
                  {LEARNING_BOOK_DOMAINS.filter((d) => d.id !== 'all').map((domain) => {
                    const domainBooks = LEARNING_BOOKS.filter((b) => b.domain === domain.id);
                    if (domainBooks.length === 0) return null;
                    return (
                      <div key={domain.id} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <h3
                            className={`text-[13.5px] font-bold tracking-tight ${
                              isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF8EC]'
                            } ${isHi ? 'font-devanagari' : 'font-display'}`}
                          >
                            {isHi ? domain.labelHi : domain.label}
                          </h3>
                          <button
                            type="button"
                            onClick={() => setSelectedDomain(domain.id)}
                            className={`text-xs font-semibold ${
                              isVedicModern ? 'text-[#154734]' : 'text-[#82E2FF]'
                            }`}
                          >
                            {t('See all', 'सभी देखें')}
                          </button>
                        </div>

                        <div className="android-shelf-rail -mx-3 px-3 pb-1">
                          {domainBooks.map((rawBook) => {
                            const book = customBookCovers[rawBook.id]
                              ? {...rawBook, coverImageUrl: customBookCovers[rawBook.id]}
                              : rawBook;
                            const pos = savedPositions[book.id];
                            const hasProg = pos && pos.scrollPercent > 0;
                            const completedCount = book.chapters.filter((ch) => Boolean(completedChapters[ch.id])).length;

                            return (
                              <button
                                key={book.id}
                                type="button"
                                onClick={() =>
                                  hasProg
                                    ? handleOpenBook(book, pos.chapterIndex, pos.scrollPercent)
                                    : handleOpenBook(book, -1, 0)
                                }
                                className="android-shelf-item flex w-[118px] flex-col text-left active:scale-[0.97] transition-transform"
                              >
                                {/* Book Cover Spine Plate */}
                                <div
                                  className={`relative aspect-[2/3] w-full overflow-hidden rounded-xl border shadow-md ${
                                    isVedicModern
                                      ? 'border-[#C9B38C] bg-[#1C1B18]'
                                      : 'border-white/[0.16] bg-[#080C17]'
                                  }`}
                                >
                                  <div
                                    aria-hidden="true"
                                    className="absolute inset-y-0 left-0 z-10 w-2 border-r border-white/20"
                                    style={{
                                      background: `linear-gradient(180deg, ${book.accentColor}90 0%, #090D18 55%, ${book.secondaryColor}90 100%)`,
                                    }}
                                  />
                                  <ResilientImage
                                    src={book.coverImageUrl}
                                    alt={book.coverImageAlt}
                                    className="h-full w-full object-cover opacity-80"
                                  />
                                  <div
                                    aria-hidden="true"
                                    className="absolute inset-0 bg-gradient-to-t from-[#050811] via-[#050811]/35 to-transparent"
                                  />
                                  <div className="absolute inset-x-2.5 bottom-2 z-10">
                                    <span
                                      className="inline-block rounded px-1 py-0.5 font-mono text-[8.5px] font-bold"
                                      style={{
                                        backgroundColor: 'rgba(6,10,20,0.82)',
                                        color: book.accentColor,
                                      }}
                                    >
                                      {book.chapters.length} {t('Ch', 'अ.')}
                                    </span>
                                    <p
                                      className={`mt-1 line-clamp-2 text-[12px] leading-snug font-bold text-[#FFF8EC] ${
                                        isHi ? 'font-devanagari' : 'font-display'
                                      }`}
                                    >
                                      {isHi ? book.titleHi : book.title}
                                    </p>
                                  </div>
                                  {hasProg ? (
                                    <div className="absolute inset-x-0 bottom-0 z-20 h-1 bg-black/50">
                                      <div
                                        className="h-full"
                                        style={{
                                          width: `${Math.max(8, pos.scrollPercent)}%`,
                                          backgroundColor: book.accentColor,
                                        }}
                                      />
                                    </div>
                                  ) : null}
                                </div>

                                <p
                                  className={`mt-1 truncate text-[10.5px] font-medium ${
                                    isVedicModern ? 'text-[#595247]' : 'text-[#9AA8C0]'
                                  }`}
                                >
                                  {completedCount > 0
                                    ? `${completedCount}/${book.chapters.length} ${t('read', 'पठित')}`
                                    : isHi
                                      ? book.readTimeHi
                                      : book.readTime}
                                </p>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-2">
                  {filteredBooks.map((rawBook) => {
                    const book = customBookCovers[rawBook.id]
                      ? {...rawBook, coverImageUrl: customBookCovers[rawBook.id]}
                      : rawBook;
                    const pos = savedPositions[book.id];
                    const hasProg = pos && pos.chapterIndex >= 0;
                    const isSavedBook = Boolean(bookmarkedBooks[book.id]);

                    return (
                      <div
                        key={book.id}
                        className={`flex items-stretch overflow-hidden rounded-xl border transition-transform active:scale-[0.985] ${
                          isVedicModern
                            ? 'border-[#D8CEBC] bg-[#FBF9F4] shadow-[0_2px_8px_rgba(28,25,21,0.04)]'
                            : 'border-white/[0.12] bg-[#080C17]/92 shadow-[0_4px_14px_rgba(0,0,0,0.4)]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            hasProg
                              ? handleOpenBook(book, pos.chapterIndex, pos.scrollPercent)
                              : handleOpenBook(book, -1, 0)
                          }
                          className="flex min-w-0 flex-1 items-center gap-2.5 p-2 text-left"
                        >
                          <div className="relative h-[84px] w-[60px] shrink-0 overflow-hidden rounded-lg border border-black/20">
                            <div
                              aria-hidden="true"
                              className="absolute inset-y-0 left-0 z-10 w-1.5"
                              style={{backgroundColor: book.accentColor}}
                            />
                            <ResilientImage
                              src={book.coverImageUrl}
                              alt={book.coverImageAlt}
                              className="h-full w-full object-cover"
                            />
                          </div>

                          <div className="min-w-0 flex-1 space-y-0.5">
                            <p
                              className="truncate font-mono text-[9.5px] font-bold uppercase tracking-wider"
                              style={{color: isVedicModern ? '#8A6529' : book.accentColor}}
                            >
                              {isHi ? book.domainLabelHi : book.domainLabel} · {book.chapters.length}{' '}
                              {t('Ch', 'अध्याय')}
                            </p>
                            <h3
                              className={`line-clamp-2 text-[15px] leading-snug font-bold ${
                                isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF8EC]'
                              } ${isHi ? 'font-devanagari' : 'font-display'}`}
                            >
                              {isHi ? book.titleHi : book.title}
                            </h3>
                            <p
                              className={`line-clamp-1 text-[11.5px] ${
                                isVedicModern ? 'text-[#5C564D]' : 'text-[#A8B4CA]'
                              }`}
                            >
                              {isHi ? book.subtitleHi : book.subtitle}
                            </p>
                            {hasProg ? (
                              <div className="flex items-center gap-2 pt-0.5">
                                <div className="h-1 flex-1 overflow-hidden rounded-full bg-black/15">
                                  <div
                                    className="h-full rounded-full"
                                    style={{
                                      width: `${Math.max(8, pos.scrollPercent)}%`,
                                      backgroundColor: isVedicModern ? '#154734' : book.accentColor,
                                    }}
                                  />
                                </div>
                                <span className="font-mono text-[10px] font-semibold">
                                  {pos.scrollPercent}%
                                </span>
                              </div>
                            ) : (
                              <p
                                className={`text-[10.5px] ${
                                  isVedicModern ? 'text-[#6E6659]' : 'text-[#8B98B0]'
                                }`}
                              >
                                {isHi ? book.readTimeHi : book.readTime}
                              </p>
                            )}
                          </div>
                        </button>

                        <div
                          className={`flex shrink-0 flex-col items-center justify-center gap-0.5 border-l px-1 ${
                            isVedicModern ? 'border-[#E2D9C8]' : 'border-white/[0.08]'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => handleToggleBookmark(book.id)}
                            aria-label={t('Bookmark volume', 'ग्रन्थ सहेजें')}
                            className={`flex h-9 w-9 items-center justify-center rounded-lg transition active:scale-90 ${
                              isSavedBook
                                ? isVedicModern
                                  ? 'bg-[#154734]/12 text-[#154734]'
                                  : 'bg-[#F2B84B]/20 text-[#FFE099]'
                                : isVedicModern
                                  ? 'text-[#6E6659]'
                                  : 'text-[#8E9AB0]'
                            }`}
                          >
                            <BookMarked className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleOpenBook(book, -1, 0)}
                            aria-label={t('Open book', 'खोलें')}
                            className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                              isVedicModern ? 'text-[#154734]' : 'text-[#F2B84B]'
                            }`}
                          >
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* DESKTOP HARDCOVER GRID (>= md) */}
            <div className="hidden md:grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredBooks.map((rawBook) => {
                const book = customBookCovers[rawBook.id]
                  ? {...rawBook, coverImageUrl: customBookCovers[rawBook.id]}
                  : rawBook;
                const completedCount = book.chapters.filter((ch) =>
                  Boolean(completedChapters[ch.id])
                ).length;
                return (
                  <LearningBookCard
                    key={book.id}
                    book={book}
                    language={language}
                    isVedicModern={isVedicModern}
                    isBookmarked={Boolean(bookmarkedBooks[book.id])}
                    completedChaptersCount={completedCount}
                    savedPosition={savedPositions[book.id]}
                    onOpenBook={handleOpenBook}
                    onToggleBookmark={handleToggleBookmark}
                  />
                );
              })}
            </div>
          </>
        )}
      </section>

      {/* Full-Viewport Premium Digital Book Reading Chamber */}
      <AnimatePresence>
        {activeBookState && (
          <BookReadingChamber
            key={activeBookState.book.id}
            book={activeBookState.book}
            initialChapterIndex={activeBookState.chapterIndex}
            initialScrollPercent={activeBookState.scrollPercent}
            completedChapters={completedChapters}
            reflectionNotes={reflectionNotes}
            passageBookmarks={passageBookmarks}
            onClose={handleCloseBook}
            onSavePosition={handleSavePosition}
            onToggleChapterComplete={handleToggleChapterComplete}
            onReflectionChange={handleReflectionChange}
            onTogglePassageBookmark={handleTogglePassageBookmark}
            onRemovePassageBookmark={handleRemovePassageBookmark}
          />
        )}
      </AnimatePresence>
    </div>
  );
});
