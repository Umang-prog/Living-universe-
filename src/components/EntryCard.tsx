import {memo} from 'react';
import {ArrowUpRight, Bookmark, ChevronRight, Columns2} from 'lucide-react';
import type {ArchiveEntry} from '../types/universe';
import {useLanguage} from '../context/LanguageContext';
import {useTheme} from '../context/ThemeContext';
import {CyberVedicFrame} from './HudFrame';
import {ResilientImage} from './ResilientImage';

interface EntryCardProps {
  entry: ArchiveEntry;
  index?: number;
  isSaved: boolean;
  onOpen: (entry: ArchiveEntry) => void;
  onOpenDualLens?: (entry: ArchiveEntry) => void;
  onToggleSave: (entryId: string, realm: ArchiveEntry['realm']) => void;
  className?: string;
  /** 'auto' renders sleek horizontal Android list-cards on <sm screens and vertical media cards on sm:+; 'shelf' keeps vertical cover card for horizontal swipe shelves */
  layoutMode?: 'auto' | 'shelf';
}

export const EntryCard = memo(function EntryCard({
  entry,
  isSaved,
  onOpen,
  onOpenDualLens,
  onToggleSave,
  className = '',
  layoutMode = 'auto',
}: EntryCardProps) {
  const {language, t} = useLanguage();
  const {isVedicModern} = useTheme();
  const isVanmaya = entry.realm === 'vanmaya';
  const tone = isVanmaya ? 'gold' : 'cyan';
  const isRowOnMobile = layoutMode === 'auto';

  const displayTitle = language === 'hi' && entry.titleHi ? entry.titleHi : entry.title;
  const displaySubtitle = language === 'hi' && entry.subtitleHi ? entry.subtitleHi : entry.subtitle;

  const verseCount = isVanmaya
    ? Math.max(entry.verses?.length || 0, entry.verseCount || 0)
    : 0;
  const kickerText = isVanmaya
    ? `${language === 'hi' ? entry.granthHi : entry.granth}${
        verseCount > 0
          ? language === 'hi'
            ? ` · ${verseCount} मन्त्र/श्लोक`
            : ` · ${verseCount} Verses`
          : ''
      }`
    : `${language === 'hi' && entry.disciplineHi ? entry.disciplineHi : entry.discipline} · ${entry.metricValue}`;

  const categoryText =
    language === 'hi' && entry.categoryLabelHi ? entry.categoryLabelHi : entry.categoryLabel;

  // Compact Native Android List-Card View on <sm when layoutMode === 'auto'
  const mobileListRow = isRowOnMobile ? (
    <div
      className={`card-contain sm:hidden relative flex w-full items-stretch overflow-hidden rounded-xl border backdrop-blur-md transition-transform active:scale-[0.99] ${
        isVedicModern
          ? 'border-[var(--vm-border,#D8CBB4)] bg-[var(--vm-surface,#FCFAF4)]/94 shadow-[0_2px_8px_rgba(28,25,21,0.05)]'
          : isVanmaya
            ? 'atmo-card-dark-gold border-[#F2B84B]/26 bg-[#0B0F19]/84'
            : 'atmo-card-dark-cyan border-[#38D4FF]/26 bg-[#080E1A]/84'
      }`}
    >
      <button
        type="button"
        onClick={() => onOpen(entry)}
        className="flex min-w-0 flex-1 items-center gap-2.5 p-2 text-left"
      >
        <div
          className={`relative h-[68px] w-[68px] shrink-0 overflow-hidden rounded-lg border ${
            isVedicModern
              ? 'border-[var(--vm-border,#D8CBB4)] bg-[var(--vm-surface-2,#F2EADB)]'
              : 'border-white/10 bg-[#050811]'
          }`}
        >
          <ResilientImage
            src={entry.imageUrl}
            alt={entry.imageAlt}
            objectPosition={entry.imageFocus || 'center'}
            fallbackTitle={entry.title}
            className="h-full w-full object-cover"
          />
          <span
            className={`absolute bottom-1 left-1 rounded px-1 py-0.5 font-mono text-[8.5px] font-bold leading-none ${
              isVedicModern
                ? 'bg-[#1C160E]/80 text-[#FFFDF7]'
                : isVanmaya
                  ? 'bg-[#090D16]/85 text-[#FFE099]'
                  : 'bg-[#060C16]/85 text-[#9CEBFF]'
            }`}
          >
            {entry.indexLabel}
          </span>
        </div>

        <div className="min-w-0 flex-1 space-y-0.5">
          <div className="flex items-center gap-1.5 text-[10px] font-semibold">
            <span
              className={`truncate ${
                isVedicModern
                  ? isVanmaya
                    ? 'text-[var(--vm-gold,#9A6B22)]'
                    : 'text-[var(--vm-accent,#134633)]'
                  : isVanmaya
                    ? 'text-[#F5C96B]'
                    : 'text-[#6EE0FF]'
              }`}
            >
              {categoryText}
            </span>
            {verseCount > 0 ? (
              <>
                <span className="opacity-45">·</span>
                <span className="shrink-0 opacity-75">
                  {verseCount} {t('verses', 'मन्त्र')}
                </span>
              </>
            ) : null}
          </div>

          <h3
            className={`line-clamp-2 font-display text-[15.5px] leading-[1.2] font-bold ${
              isVedicModern ? 'text-[var(--vm-ink,#1C1915)]' : 'text-[#FFF8EC]'
            }`}
          >
            {displayTitle}
          </h3>

          <p
            className={`line-clamp-1 text-[11px] ${
              isVedicModern ? 'text-[var(--vm-ink-muted,#595247)]' : 'text-[#A8B4CA]'
            }`}
          >
            {displaySubtitle}
          </p>
        </div>
      </button>

      {/* Right Action Column */}
      <div
        className={`flex shrink-0 flex-col items-center justify-center gap-0.5 border-l px-1 py-1 ${
          isVedicModern ? 'border-[var(--vm-border,#D8CBB4)]/60' : 'border-white/[0.06]'
        }`}
      >
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(entry.id, entry.realm);
          }}
          aria-label={isSaved ? t('Remove bookmark', 'बुकमार्क हटाएं') : t('Save', 'सहेजें')}
          className={`flex h-9 w-9 items-center justify-center rounded-lg transition active:scale-90 ${
            isSaved
              ? isVedicModern
                ? isVanmaya
                  ? 'bg-[var(--vm-gold-soft,rgba(154,107,34,0.14))] text-[var(--vm-gold,#9A6B22)]'
                  : 'bg-[var(--vm-accent-soft,rgba(19,70,51,0.12))] text-[var(--vm-accent,#134633)]'
                : isVanmaya
                  ? 'bg-[#F2B84B]/18 text-[#FFE099]'
                  : 'bg-[#38D4FF]/18 text-[#B8F0FF]'
              : isVedicModern
                ? 'text-[var(--vm-ink-muted,#595247)]'
                : 'text-[#8E9AB0]'
          }`}
        >
          <Bookmark className="h-3.5 w-3.5" fill={isSaved ? 'currentColor' : 'none'} />
        </button>

        {onOpenDualLens ? (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenDualLens(entry);
            }}
            aria-label={t('Compare in Dual-Lens', 'द्वि-दृष्टि में तुलना करें')}
            title={t('Dual-Lens', 'द्वि-दृष्टि')}
            className={`flex h-9 w-9 items-center justify-center rounded-lg transition active:scale-90 ${
              isVedicModern
                ? 'text-[var(--vm-accent,#134633)] hover:bg-black/[0.04]'
                : isVanmaya
                  ? 'text-[#F5C96B] hover:bg-[#F2B84B]/12'
                  : 'text-[#82E2FF] hover:bg-[#38D4FF]/12'
            }`}
          >
            <Columns2 className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onOpen(entry)}
            aria-label={t('Open', 'खोलें')}
            className={`flex h-9 w-9 items-center justify-center rounded-lg ${
              isVedicModern ? 'text-[var(--vm-ink-muted,#595247)]' : 'text-[#8E9AB0]'
            }`}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  ) : null;

  if (isVedicModern) {
    return (
      <>
        {mobileListRow}
        <article
          className={`vedic-modern-card-surface group relative ${
            isRowOnMobile ? 'hidden sm:flex' : 'flex'
          } w-full flex-col overflow-hidden rounded-2xl border transition-colors duration-150 card-contain active:scale-[0.99] sm:active:scale-100 ${
            isVanmaya
              ? 'border-[var(--vm-border,#D8CBB4)] hover:border-[var(--vm-gold,#9A6B22)]'
              : 'border-[var(--vm-border,#D8CBB4)] hover:border-[var(--vm-accent,#134633)]'
          } ${className}`}
        >
          <div className="hidden sm:block pointer-events-none">
            <CyberVedicFrame tone={tone} activeTrails={false} corners="standard" />
          </div>

          <button
            type="button"
            onClick={() => onOpen(entry)}
            className="relative z-10 flex flex-1 flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--vm-accent,#134633)]"
          >
            <div className="relative aspect-[16/9] sm:aspect-[16/10] w-full overflow-hidden border-b border-[var(--vm-border,#D8CBB4)] bg-[var(--vm-surface-2,#F2EADB)]">
              <ResilientImage
                src={entry.imageUrl}
                alt={entry.imageAlt}
                objectPosition={entry.imageFocus || 'center'}
                fallbackTitle={entry.title}
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#1C160E]/58 via-[#1C160E]/10 to-transparent"
              />
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute right-2.5 bottom-2 text-[10px] font-semibold tracking-wider text-[#FFFDF7] drop-shadow-[0_1px_6px_rgba(0,0,0,0.75)] sm:right-3 sm:bottom-2.5 sm:text-[11px] ${
                  isVanmaya ? 'font-devanagari' : 'font-mono'
                }`}
              >
                {isVanmaya
                  ? verseCount > 0
                    ? `${verseCount} मन्त्र/श्लोक`
                    : 'वाङ्मय'
                  : entry.indexLabel}
              </span>
            </div>

            <div className="flex flex-1 flex-col px-3 pt-2.5 pb-2 sm:px-5 sm:pt-4 sm:pb-3">
              <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[10px] text-[var(--vm-ink-muted,#595247)] sm:text-xs">
                <span
                  className={`font-mono tabular-nums font-semibold ${
                    isVanmaya ? 'text-[var(--vm-gold,#9A6B22)]' : 'text-[var(--vm-accent,#134633)]'
                  }`}
                >
                  {entry.indexLabel}
                </span>
                <span aria-hidden="true" className="text-[var(--vm-border-strong,#B89862)]">
                  ·
                </span>
                <span className="truncate max-w-[125px] sm:max-w-none">{categoryText}</span>
              </div>

              <h3 className="mt-1 sm:mt-2 font-display text-base sm:text-2xl leading-snug font-bold text-[var(--vm-ink,#1C1915)] text-balance line-clamp-2">
                {displayTitle}
              </h3>

              <p className="mt-1 sm:mt-1.5 line-clamp-2 text-[11.5px] sm:text-xs leading-relaxed text-[var(--vm-ink-muted,#595247)]">
                {displaySubtitle}
              </p>

              <p
                className={`mt-1.5 sm:mt-2.5 truncate font-mono text-[10px] sm:text-[11px] tabular-nums ${
                  isVanmaya ? 'text-[var(--vm-gold,#9A6B22)]' : 'text-[var(--vm-accent,#134633)]'
                }`}
              >
                {kickerText}
              </p>
            </div>
          </button>

          <div className="relative z-10 mt-auto flex items-center justify-between border-t border-[var(--vm-border,#D8CBB4)]/80 bg-[var(--vm-surface-2,#F2EADB)]/55 px-3.5 py-1.5 sm:px-5 sm:py-2">
            <button
              type="button"
              onClick={() => onOpen(entry)}
              className={`inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap text-xs font-semibold tracking-wide transition-colors ${
                isVanmaya
                  ? 'text-[var(--vm-gold,#9A6B22)] hover:text-[var(--vm-ink,#1C1915)]'
                  : 'text-[var(--vm-accent,#134633)] hover:text-[var(--vm-ink,#1C1915)]'
              }`}
            >
              <span>
                {isVanmaya ? t('Study Granth', 'ग्रन्थ खोलें') : t('Read Brief', 'विवरण पढ़ें')}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
            </button>

            <div className="flex items-center gap-1">
              {onOpenDualLens && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenDualLens(entry);
                  }}
                  aria-label={t('Compare in Dual-Lens', 'द्वि-दृष्टि में तुलना करें')}
                  title={t('Compare in Dual-Lens', 'द्वि-दृष्टि में तुलना करें')}
                  className="inline-flex min-h-[38px] items-center gap-1 rounded-xl px-2 text-[11px] font-semibold text-[var(--vm-ink-muted,#595247)] transition-colors hover:bg-[var(--vm-surface-2,#F2EADB)] hover:text-[var(--vm-accent,#134633)]"
                >
                  <Columns2 className="h-3.5 w-3.5 shrink-0" />
                  <span className="hidden sm:inline">{t('Dual', 'द्वि-दृष्टि')}</span>
                </button>
              )}

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleSave(entry.id, entry.realm);
                }}
                aria-label={isSaved ? t('Remove bookmark', 'हटाएं') : t('Save', 'सहेजें')}
                aria-pressed={isSaved}
                className={`inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl transition-colors ${
                  isSaved
                    ? isVanmaya
                      ? 'bg-[var(--vm-gold-soft,rgba(154,107,34,0.14))] text-[var(--vm-gold,#9A6B22)]'
                      : 'bg-[var(--vm-accent-soft,rgba(19,70,51,0.12))] text-[var(--vm-accent,#134633)]'
                    : 'text-[var(--vm-ink-muted,#595247)] hover:bg-[var(--vm-surface-2,#F2EADB)]'
                }`}
              >
                <Bookmark className="h-4 w-4" fill={isSaved ? 'currentColor' : 'none'} />
              </button>
            </div>
          </div>
        </article>
      </>
    );
  }

  return (
    <>
      {mobileListRow}
      <article
        className={`group relative ${
          isRowOnMobile ? 'hidden sm:flex' : 'flex'
        } w-full flex-col overflow-hidden rounded-2xl border bg-[#0A0E18]/84 backdrop-blur-md transition-all duration-200 card-contain active:scale-[0.99] sm:active:scale-100 ${
          isVanmaya
            ? 'atmo-card-dark-gold border-[#F2B84B]/32 sm:hover:border-[#F2B84B]/80'
            : 'atmo-card-dark-cyan border-[#38D4FF]/32 sm:hover:border-[#38D4FF]/80'
        } ${className}`}
      >
        <div className="hidden sm:block pointer-events-none absolute inset-0 z-10">
          <CyberVedicFrame tone={tone} activeTrails={false} corners="standard" />
        </div>

        <button
          type="button"
          onClick={() => onOpen(entry)}
          className="relative z-10 flex flex-1 flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#F2B84B]"
        >
          <div className="relative aspect-[16/9] sm:aspect-[16/10] w-full overflow-hidden bg-[#060810]">
            <ResilientImage
              src={entry.imageUrl}
              alt={entry.imageAlt}
              objectPosition={entry.imageFocus || 'center'}
              fallbackTitle={entry.title}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0A0E18] via-[#0A0E18]/32 to-transparent"
            />

            <span
              aria-hidden="true"
              className={`pointer-events-none absolute right-2.5 bottom-2 sm:right-3.5 sm:bottom-2.5 text-[10px] sm:text-xs font-medium tracking-wider opacity-90 drop-shadow-[0_0_8px_rgba(0,0,0,0.8)] ${
                isVanmaya
                  ? 'font-devanagari text-[#FFE099]'
                  : 'font-mono text-[#9CEBFF]'
              }`}
            >
              {isVanmaya
                ? verseCount > 0
                  ? `${verseCount} मन्त्र/श्लोक`
                  : 'वाङ्मय'
                : entry.indexLabel}
            </span>
          </div>

          <div className="flex flex-1 flex-col px-3 pt-2.5 pb-2 sm:px-5 sm:pt-4 sm:pb-3">
            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[10px] sm:text-xs text-[#9FAAC0]">
              <span
                className={`font-mono tabular-nums font-semibold ${
                  isVanmaya ? 'text-[#F5C96B]' : 'text-[#6EE0FF]'
                }`}
              >
                {entry.indexLabel}
              </span>
              <span aria-hidden="true" className="text-[#F2B84B]/70">
                ◇
              </span>
              <span className="truncate max-w-[125px] sm:max-w-none">{categoryText}</span>
            </div>

            <h3 className="mt-1 sm:mt-2 font-display text-base sm:text-2xl leading-snug font-semibold text-[#FFF8EC] text-balance line-clamp-2">
              {displayTitle}
            </h3>

            <p className="mt-1 sm:mt-1.5 line-clamp-2 text-[11.5px] sm:text-xs leading-relaxed text-[#C2CCE0]">
              {displaySubtitle}
            </p>

            <p
              className={`mt-1.5 sm:mt-2.5 truncate font-mono text-[10px] sm:text-[11px] tabular-nums ${
                isVanmaya ? 'text-[#DFB974]' : 'text-[#7DCFF0]'
              }`}
            >
              {kickerText}
            </p>
          </div>
        </button>

        <div className="relative z-10 mt-auto flex items-center justify-between border-t border-white/[0.08] px-3.5 py-1.5 sm:px-5 sm:py-2">
          <button
            type="button"
            onClick={() => onOpen(entry)}
            className={`inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap text-xs font-semibold tracking-wide transition-colors ${
              isVanmaya
                ? 'text-[#F7D184] hover:text-[#FFF8EC]'
                : 'text-[#82E2FF] hover:text-[#FFF8EC]'
            }`}
          >
            <span>
              {isVanmaya ? t('Study Granth', 'ग्रन्थ खोलें') : t('Read Brief', 'विवरण पढ़ें')}
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
          </button>

          <div className="flex items-center gap-1">
            {onOpenDualLens && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenDualLens(entry);
                }}
                aria-label={t('Compare in Dual-Lens', 'द्वि-दृष्टि में तुलना करें')}
                title={t('Compare in Dual-Lens', 'द्वि-दृष्टि में तुलना करें')}
                className={`inline-flex min-h-[38px] items-center gap-1 rounded-xl px-2 text-[11px] font-semibold transition-colors ${
                  isVanmaya
                    ? 'text-[#C8D3E6] hover:bg-[#F2B84B]/14 hover:text-[#FFE099]'
                    : 'text-[#C8D3E6] hover:bg-[#38D4FF]/14 hover:text-[#B8F0FF]'
                }`}
              >
                <Columns2 className="h-3.5 w-3.5 shrink-0" />
                <span className="hidden sm:inline">{t('Dual', 'द्वि-दृष्टि')}</span>
              </button>
            )}

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleSave(entry.id, entry.realm);
              }}
              aria-label={isSaved ? t('Remove bookmark', 'हटाएं') : t('Save', 'सहेजें')}
              aria-pressed={isSaved}
              className={`inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl transition-colors ${
                isSaved
                  ? isVanmaya
                    ? 'bg-[#F2B84B]/16 text-[#FFE099]'
                    : 'bg-[#38D4FF]/16 text-[#B8F0FF]'
                  : 'text-[#8E9AB0] hover:bg-white/[0.07]'
              }`}
            >
              <Bookmark className="h-4 w-4" fill={isSaved ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>
      </article>
    </>
  );
});
