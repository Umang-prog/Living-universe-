import {memo, useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {
  ArrowLeft,
  Atom,
  Bookmark,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Columns2,
  Copy,
  Eye,
  FileText,
  FlaskConical,
  Languages,
  List,
  Loader2,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Repeat,
  RotateCcw,
  Search,
  Share2,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import type {ArchiveEntry, RealmType, SacredVerse, VanmayaEntry} from '../types/universe';
import {MobileBottomSheet} from './MobileBottomSheet';
import {useLanguage} from '../context/LanguageContext';
import {useTheme} from '../context/ThemeContext';
import {useSacredTts} from '../hooks/useSacredTts';
import {useLowGlareMode} from '../hooks/useLowGlareMode';
import {CitationShareMenu} from './reader/CitationShareMenu';
import {useAtmosphericParallax} from '../hooks/useAtmosphericParallax';
import {useEdgeBackGesture} from '../hooks/useEdgeBackGesture';
import {useReaderScrollPhysics} from '../hooks/useReaderScrollPhysics';
import {EdgeBackGestureOverlay} from './EdgeBackGestureOverlay';
import {VirtualizedMantraList} from './VirtualizedMantraList';
import {
  getLastReadingSession,
  saveLastReadingSession,
} from '../utils/readingSession';
import {
  AnnotatedScienceText,
  AutoGlossaryPopover,
  FullGlossaryModal,
} from './AutoGlossaryPopover';
import type {GlossaryTerm} from '../data/scienceGlossary';
import {
  loadRigvedaMandala1Verses,
  loadRigvedaMandalaVerses,
  RIGVEDA_MANDALA1_ID,
  RIGVEDA_SAMHITA_ID,
  RIGVEDA_MANDALAS,
} from '../data/rigveda';
import {
  ATHARVAVEDA_SAMHITA_ID,
  loadShaunakaIndex,
  loadShaunakaKandaVerses,
  type ShaunakaIndexData,
} from '../data/atharvaveda/shaunaka';
import {
  ATHARVAVEDA_PAIPPALADA_SAMHITA_ID,
  loadPaippaladaIndex,
  loadPaippaladaKandaVerses,
  type PaippaladaIndexData,
} from '../data/atharvaveda/paippalada';
import {
  UPANISHADS_COMPLETE_ID,
  UPANISHAD_ENTRIES,
  UPANISHAD_VERSES_MAP,
  loadUpanishadVerses,
} from '../data/upanishads';
import {
  ATHARVAVEDA_SAMHITA_ENTRIES,
  VEDAS_ARANYAKAS_COMPLETE_ID,
  VEDAS_SUB_ENTRIES,
  VEDAS_VERSES_MAP,
  loadVedasSubEntryVerses,
} from '../data/vedas';
import {
  DARSANA_GITAS_COMPLETE_ID,
  DARSANA_SUB_ENTRIES,
  DARSANA_VERSES_MAP,
  BHAGAVAD_GITA_ID,
  VASISTHA_GITA_ID,
  loadBhagavadGitaVerses,
  loadVasisthaGitaVerses,
} from '../data/darsanaGitas';
import {
  BRAHMANA_ARANYAKA_COMPLETE_ID,
  BRAHMANA_ARANYAKA_SUB_ENTRIES,
  BRAHMANA_ARANYAKA_VERSES_MAP,
} from '../data/brahmanaAranyaka';
import {
  VEDANGAS_COMPLETE_ID,
  VEDANGAS_SUB_ENTRIES,
  VEDANGAS_VERSES_MAP,
} from '../data/vedangas';
import {
  SHAD_DARSHANA_COMPLETE_ID,
  SHAD_DARSHANA_SUB_ENTRIES,
  SHAD_DARSHANA_VERSES_MAP,
} from '../data/shadDarshana';
import {
  SUTRA_LITERATURE_COMPLETE_ID,
  SUTRA_SUB_ENTRIES,
  SUTRA_LITERATURE_VERSES_MAP,
} from '../data/sutraLiterature';
import {
  ITIHASA_COMPLETE_ID,
  ITIHASA_SUB_ENTRIES,
  ITIHASA_VERSES_MAP,
} from '../data/itihasa';
import {
  VASISTHA_CHAPTERS,
  type VasisthaChapterMeta,
} from '../data/gita/vasisthaChapters';
import {
  YOGA_TANTRA_COMPLETE_ID,
  YOGA_TANTRA_SUB_ENTRIES,
  YOGA_TANTRA_VERSES_MAP,
} from '../data/yogaTantra';
import {VasisthaChapterArt} from './VasisthaChapterArt';
import {RigvedaMandalaArt} from './RigvedaMandalaArt';
import {VanmayaTopicArt} from './VanmayaTopicArt';
import {CyberVedicFrame, SacredMandalaCrest, SectionCalligraphyDivider} from './HudFrame';
import {ResilientImage} from './ResilientImage';
import {SubstrateLayer} from './SubstrateLayer';
import {BrushStrokeReveal} from './BrushStrokeReveal';
import {PadaByPadaBlock} from './PadaByPadaBlock';
import {PadachedaBlock} from './PadachedaBlock';
import {MantraDualReferenceMeta} from './MantraDualReferenceMeta';
import {VedicSvaraLegend, VedicSvaraText} from './VedicSvaraText';
import {hasVedicSvaras} from '../utils/vedicSvara';
import {getResponsiveImageProps} from '../utils/responsiveImage';

function mergeVanmayaSubEntry(
  baseEntry: ArchiveEntry,
  sub: VanmayaEntry,
  verses: SacredVerse[],
  language: 'en' | 'hi'
): VanmayaEntry {
  return {
    ...(baseEntry as VanmayaEntry),
    id: sub.id,
    title: language === 'hi' ? sub.titleHi : sub.title,
    titleHi: sub.titleHi,
    subtitle: sub.subtitle,
    subtitleHi: sub.subtitleHi,
    imageUrl: sub.imageUrl,
    imageAlt: sub.imageAlt,
    imageFocus: sub.imageFocus,
    artVariant: sub.artVariant,
    tradition: sub.tradition,
    traditionHi: sub.traditionHi,
    granth: sub.granth,
    granthHi: sub.granthHi,
    era: sub.era,
    readTime: sub.readTime,
    indexLabel: sub.indexLabel,
    verseCount: sub.verseCount,
    folioTitle: sub.folioTitle,
    folioTitleHi: sub.folioTitleHi,
    chapterNumber: sub.chapterNumber,
    verifiedSource: sub.verifiedSource,
    verifiedSourceHi: sub.verifiedSourceHi,
    sanskritDevanagari: sub.sanskritDevanagari,
    sanskritTransliteration: sub.sanskritTransliteration,
    translation: sub.translation,
    translationHi: sub.translationHi,
    keyTerm: sub.keyTerm,
    keyTermHi: sub.keyTermHi,
    keyTermMeaning: sub.keyTermMeaning,
    keyTermMeaningHi: sub.keyTermMeaningHi,
    essay: sub.essay,
    essayHi: sub.essayHi,
    concepts: sub.concepts,
    conceptsHi: sub.conceptsHi,
    contemplation: sub.contemplation,
    contemplationHi: sub.contemplationHi,
    verses,
  };
}

interface ChamberScale {
  sanskrit: string;
  translit: string;
  hindi: string;
  prose: string;
}

interface MantraVerseCardProps {
  verse: SacredVerse;
  globalIndex: number;
  renderIdx: number;
  sourceTitle: string;
  language: 'en' | 'hi';
  isSupported: boolean;
  isReciting: boolean;
  mantraLayoutMode: 'pada' | 'continuous';
  showTranslit: boolean;
  showSvaras: boolean;
  showPadacheda: boolean;
  chamberScale: ChamberScale;
  isVedicModern: boolean;
  onSpeakVerseSanskrit: (verse: SacredVerse, globalIndex: number) => void;
  onSpeakVerseWithMeaning: (verse: SacredVerse, globalIndex: number) => void;
  onSpeakPada: (sa: string, arth: string) => void;
  onSpeakWord: (word: string) => void;
  t: (en: string, hi: string) => string;
}

const MantraVerseCard = memo(function MantraVerseCard({
  verse,
  globalIndex,
  renderIdx,
  sourceTitle,
  language,
  isSupported,
  isReciting,
  mantraLayoutMode,
  showTranslit,
  showSvaras,
  showPadacheda,
  chamberScale,
  isVedicModern,
  onSpeakVerseSanskrit,
  onSpeakVerseWithMeaning,
  onSpeakPada,
  onSpeakWord,
  t,
}: MantraVerseCardProps) {
  const [copiedCitation, setCopiedCitation] = useState(false);

  const buildCitationText = useCallback(() => {
    const refLabel =
      verse.samavedaRef ||
      verse.rigvedaSourceRef ||
      verse.verseNumber ||
      `#${globalIndex + 1}`;
    const meaningText =
      verse.hindiStatus === 'unresolved'
        ? verse.translation || ''
        : language === 'hi'
          ? verse.translationHi || verse.translation
          : verse.translation || verse.translationHi;
    return [
      verse.sanskritDevanagari?.trim() ? `॥ ${verse.sanskritDevanagari.trim()} ॥` : '',
      meaningText
        ? language === 'hi'
          ? `भावार्थ: ${meaningText.trim()}`
          : `Meaning: ${meaningText.trim()}`
        : '',
      `— ${sourceTitle} (${refLabel})`,
    ]
      .filter(Boolean)
      .join('\n\n');
  }, [verse, globalIndex, language, sourceTitle]);

  const handleCopyCitation = useCallback(async () => {
    const text = buildCitationText();
    try {
      await navigator.clipboard.writeText(text);
      setCopiedCitation(true);
      navigator.vibrate?.(8);
      window.setTimeout(() => setCopiedCitation(false), 1800);
    } catch {
      // Fallback copy
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        setCopiedCitation(true);
        window.setTimeout(() => setCopiedCitation(false), 1800);
      } finally {
        document.body.removeChild(ta);
      }
    }
  }, [buildCitationText]);

  const handleShareCitation = useCallback(async () => {
    const text = buildCitationText();
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: `${sourceTitle} · ${verse.verseNumber || `#${globalIndex + 1}`}`,
          text,
        });
        return;
      } catch (err) {
        if ((err as {name?: string})?.name === 'AbortError') return;
      }
    }
    await handleCopyCitation();
  }, [buildCitationText, sourceTitle, verse.verseNumber, globalIndex, handleCopyCitation]);

  return (
    <BrushStrokeReveal index={renderIdx}>
      <blockquote
        data-mantra-index={globalIndex}
        className={`verse-contain relative -mx-4 overflow-hidden rounded-none border-x-0 border-t-0 border-b px-4 py-6 transition-colors duration-150 sm:mx-0 sm:rounded-2xl sm:border sm:px-9 sm:py-8 ${
          isReciting
            ? isVedicModern
              ? 'border-[#8A6529] bg-[#F7F1E2] shadow-[0_0_0_1px_rgba(138,101,41,0.28)]'
              : 'border-[#F2B84B]/65 bg-[#19130A]/90 shadow-[0_0_24px_-6px_rgba(242,184,75,0.3)]'
            : isVedicModern
              ? 'vedic-modern-card-surface border-[var(--vm-border,#D8CBB4)] sm:hover:border-[var(--vm-gold,#9A6B22)]/70'
              : 'border-[#F2B84B]/18 bg-[#0E0B07]/72 sm:hover:border-[#F2B84B]/36'
        }`}
      >
        {isVedicModern && (
          <span
            aria-hidden="true"
            className="vedic-archival-hairline pointer-events-none absolute inset-x-10 top-0 h-[1.5px] opacity-60"
          />
        )}
        {/* Quiet Unboxed Verse Colophon & Audio Triggers */}
        <div
          className={`mb-5 border-b pb-3 ${
            isVedicModern ? 'border-[var(--vm-border,#D8CBB4)]' : 'border-[#F2B84B]/12'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div
              className={`flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-1 text-xs ${
                isVedicModern ? 'text-[#5C564D]' : 'text-[#DFC48C]'
              }`}
            >
              <span
                className={`font-mono tabular-nums font-bold ${
                  isVedicModern ? 'text-[#8A6529]' : 'text-[#F2B84B]'
                }`}
              >
                {globalIndex + 1}.
              </span>
              {!(verse.samavedaRef || verse.rigvedaSourceRef) && (
                <span
                  className={`font-devanagari text-sm font-bold ${
                    isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF0C9]'
                  }`}
                >
                  ॥ {verse.verseNumber} ॥
                </span>
              )}
              {verse.section && (
                <>
                  {!(verse.samavedaRef || verse.rigvedaSourceRef) && (
                    <span aria-hidden="true" className="opacity-50">
                      ·
                    </span>
                  )}
                  <span
                    className={`font-devanagari text-xs ${
                      verse.samavedaRef || verse.rigvedaSourceRef ? 'font-semibold' : ''
                    } ${isVedicModern ? 'text-[#5C564D]' : 'text-[#CBB58A]'}`}
                  >
                    {language === 'hi' ? verse.section : verse.sectionEn || verse.section}
                  </span>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {isSupported && Boolean(verse.sanskritDevanagari?.trim()) && (
                <>
                  <button
                    type="button"
                    onClick={() => onSpeakVerseSanskrit(verse, globalIndex)}
                    className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-xl border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                      isVedicModern
                        ? 'border-[#C9B38C] bg-[#F3EDE0] text-[#8A6529] hover:bg-[#EAE1CE]'
                        : 'border-[#F2B84B]/26 bg-[#F2B84B]/10 text-[#FFE39F] hover:bg-[#F2B84B]/20'
                    }`}
                    title={t('Recite original Sanskrit mantra', 'मूल संस्कृत मन्त्र का सस्वर पाठ सुनें')}
                  >
                    <Volume2 className={`h-3.5 w-3.5 ${isVedicModern ? 'text-[#8A6529]' : 'text-[#F2B84B]'}`} />
                    <span>{t('Sanskrit', 'संस्कृत')}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSpeakVerseWithMeaning(verse, globalIndex)}
                    className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-xl border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                      isVedicModern
                        ? 'border-[#D8CEBC] bg-[#FBF9F4] text-[#2A2620] hover:bg-[#EFE8DA]'
                        : 'border-white/[0.12] bg-white/[0.04] text-[#EFE7D6] hover:bg-white/[0.12]'
                    }`}
                    title={
                      language === 'hi'
                        ? 'मन्त्र एवं प्रामाणिक हिन्दी भावार्थ सुनें'
                        : 'Listen to Mantra and English meaning'
                    }
                  >
                    <Play className={`h-3 w-3 ${isVedicModern ? 'text-[#8A6529]' : 'text-[#F2B84B]'}`} />
                    <span>{t('+ Meaning', '+ अर्थ')}</span>
                  </button>
                </>
              )}

              <CitationShareMenu
                copied={copiedCitation}
                isVedicModern={isVedicModern}
                isVanmaya
                compact
                copyLabel={t('Cite', 'उद्धरण')}
                copiedLabel={t('Copied', 'कॉपी')}
                shareLabel={t('Share Mantra', 'मन्त्र साझा करें')}
                onCopy={() => void handleCopyCitation()}
                onShare={() => void handleShareCitation()}
              />
            </div>
          </div>

          <MantraDualReferenceMeta
            verse={verse}
            language={language}
            variant="card"
            isVedicModern={isVedicModern}
          />

          {(verse.rishi || verse.devata || verse.chandas) && (
            <div
              className={`mt-2 flex flex-wrap items-center gap-x-3 gap-y-0.5 font-devanagari text-[11px] ${
                isVedicModern ? 'text-[#6E6557]' : 'text-[#C9B387]/85'
              }`}
            >
              {verse.rishi && (
                <span>
                  <strong className={isVedicModern ? 'text-[#8A6529]' : 'text-[#E5B85C]'}>
                    {t('Ṛṣi: ', 'ऋषि: ')}
                  </strong>
                  {verse.rishi}
                </span>
              )}
              {verse.devata && (
                <span>
                  <strong className={isVedicModern ? 'text-[#8A6529]' : 'text-[#E5B85C]'}>
                    {t('Devatā: ', 'देवता: ')}
                  </strong>
                  {verse.devata}
                </span>
              )}
              {verse.chandas && (
                <span>
                  <strong className={isVedicModern ? 'text-[#8A6529]' : 'text-[#E5B85C]'}>
                    {t('Chandas: ', 'छन्द: ')}
                  </strong>
                  {verse.chandas}
                </span>
              )}
            </div>
          )}
        </div>

        <div className="chant-cadence-surface">
          {mantraLayoutMode === 'pada' && verse.hindiStatus !== 'unresolved' ? (
            <>
              <PadaByPadaBlock
                verse={verse}
                language={language}
                showTranslit={showTranslit}
                showSvaras={showSvaras}
                chamberScale={chamberScale}
                isSpeechSupported={isSupported}
                onSpeakPada={onSpeakPada}
              />

              {verse.hindiSource && verse.hindiStatus === 'verified' && (
                <p
                  className={`mt-3 font-devanagari text-[11px] ${
                    isVedicModern ? 'text-[#5E5443]' : 'text-[#A9C2B3]/80'
                  }`}
                >
                  {language === 'hi' ? 'सत्यापित हिन्दी स्रोत: ' : 'Verified Hindi Source: '}
                  {verse.hindiSource}
                </p>
              )}

              {/* Padacheda (Word-by-Word Separation & Etymology) beneath line-by-line arth */}
              {showPadacheda && (
                <PadachedaBlock
                  verse={verse}
                  language={language}
                  showTranslit={showTranslit}
                  showSvaras={showSvaras}
                  chamberScale={chamberScale}
                  isSpeechSupported={isSupported}
                  onSpeakWord={onSpeakWord}
                />
              )}
            </>
          ) : (
            <>
              {/* Centered Sacred Devanagari Mantra (No Inner Box) */}
              <div className="mx-auto max-w-[65ch] py-1 text-center">
                <p
                  className={`font-bhojpatra-sa font-semibold whitespace-pre-line tracking-wide ${
                    isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF5DA]'
                  } ${chamberScale.sanskrit}`}
                >
                  <VedicSvaraText
                    text={verse.sanskritDevanagari}
                    enabled={showSvaras}
                    language={language}
                  />
                </p>
                {showTranslit && verse.sanskritTransliteration && (
                  <p
                    className={`mt-3.5 font-pothi-en italic whitespace-pre-line ${
                      isVedicModern ? 'text-[#5E5443]' : 'text-[#CDB88D]/85'
                    } ${chamberScale.translit}`}
                  >
                    {verse.sanskritTransliteration}
                  </p>
                )}
              </div>

              {/* Clean Hairline Divider + Authentic Meaning (No Box-in-Box) */}
              <div
                className={`mx-auto mt-6 max-w-[65ch] border-t pt-5 text-left ${
                  isVedicModern ? 'border-[#D8CEBC]' : 'border-[#F2B84B]/14'
                }`}
              >
                <p
                  className={`font-devanagari text-xs font-semibold tracking-wide ${
                    isVedicModern ? 'text-[#8A6529]' : 'text-[#E5B85C]'
                  }`}
                >
                  {language === 'hi' ? 'भावार्थ' : 'Meaning'}
                </p>
                {verse.hindiStatus === 'unresolved' ? (
                  <div className="mt-2 space-y-2.5">
                    <p
                      className={`font-devanagari text-sm italic ${
                        isVedicModern ? 'text-[#6E6557]' : 'text-[#CDB88D]/90'
                      }`}
                    >
                      {language === 'hi'
                        ? 'हिन्दी अर्थ: असत्यापित / सत्यापनाधीन (Unresolved) — इस मन्त्र का प्रामाणिक मुद्रित हिन्दी पाठ स्पष्ट रूप से सत्यापित नहीं हो सका; अनुमानित अर्थ नहीं जोड़ा गया है।'
                        : 'Hindi meaning: Unresolved — verified primary printed Hindi text could not be confirmed without ambiguity for this mantra (no guessed translation inserted).'}
                    </p>
                    {verse.translation && (
                      <p
                        className={`font-pothi-en text-sm leading-relaxed ${
                          isVedicModern ? 'text-[#3A352D]' : 'text-[#E6DEC8]/90'
                        }`}
                      >
                        <span
                          className={`mr-1.5 font-sans text-[11px] font-semibold uppercase tracking-wide ${
                            isVedicModern ? 'text-[#154734]' : 'text-[#E5B85C]'
                          }`}
                        >
                          {language === 'hi' ? 'अंग्रेज़ी संदर्भ (Reference):' : 'English Reference:'}
                        </span>
                        {verse.translation}
                      </p>
                    )}
                  </div>
                ) : (
                  <>
                    <p
                      className={`mt-2 ${
                        language === 'hi' ? 'font-devanagari' : 'font-pothi-en'
                      } ${isVedicModern ? 'text-[#2A2620]' : 'text-[#F2EAD9]'} ${chamberScale.hindi}`}
                    >
                      {language === 'hi'
                        ? verse.translationHi || verse.translation
                        : verse.translation || verse.translationHi}
                    </p>
                    {verse.hindiSource && (
                      <p
                        className={`mt-2 font-devanagari text-[11px] ${
                          isVedicModern ? 'text-[#5E5443]' : 'text-[#A9C2B3]/80'
                        }`}
                      >
                        {language === 'hi' ? 'स्रोत: ' : 'Source: '}
                        {verse.hindiSource}
                      </p>
                    )}
                  </>
                )}
              </div>

              {/* Padacheda (Word-by-Word Separation & Etymology) */}
              {showPadacheda && (
                <PadachedaBlock
                  verse={verse}
                  language={language}
                  showTranslit={showTranslit}
                  showSvaras={showSvaras}
                  chamberScale={chamberScale}
                  isSpeechSupported={isSupported}
                  onSpeakWord={onSpeakWord}
                />
              )}
            </>
          )}
        </div>
      </blockquote>
    </BrushStrokeReveal>
  );
});

interface EntryReaderProps {
  entry: ArchiveEntry;
  onClose: () => void;
  isSaved: boolean;
  onToggleSave: (entryId: string, realm: RealmType) => void;
  relatedEntries: ArchiveEntry[];
  onSelectRelated: (entry: ArchiveEntry) => void;
  onOpenDualLens?: (entry: ArchiveEntry) => void;
  onResolvedArtworkChange?: (imageUrl: string | null) => void;
  initialVedaSubId?: string | null;
  initialAtharvaSamhita?: 'shaunaka' | 'paippalada' | null;
  initialAtharvaKandaNum?: number | null;
}

export const EntryReader = memo(function EntryReader({
  entry,
  onClose,
  isSaved,
  onToggleSave,
  relatedEntries,
  onSelectRelated,
  onOpenDualLens,
  onResolvedArtworkChange,
  initialVedaSubId = null,
  initialAtharvaSamhita = null,
  initialAtharvaKandaNum = null,
}: EntryReaderProps) {
  const {language, setLanguage, t} = useLanguage();
  const {isVedicModern} = useTheme();
  const {isLowGlare, toggleLowGlare} = useLowGlareMode();
  const [isBookMode, setIsBookMode] = useState(false);
  const {
    isLoading,
    isPlaying,
    isPaused,
    activeSegment,
    isSupported,
    speed,
    voiceMode,
    voiceError,
    canRetryWithDevice,
    speak,
    playWithDeviceVoice,
    pause,
    resume,
    stop,
    setSpeed,
  } = useSacredTts();

  const isVanmaya = entry.realm === 'vanmaya';
  const {backdropX, backdropY, heroX, heroY, foregroundX, foregroundY} =
    useAtmosphericParallax(!isBookMode && !isVedicModern);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const readerContentRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const scrollRafRef = useRef<number>(0);
  const lastScrollTopRef = useRef<number>(0);
  const scrollDirAccumRef = useRef<number>(0);
  const sessionSaveTimerRef = useRef<number>(0);
  const hasRestoredSessionRef = useRef<boolean>(false);
  const verseSwipeRef = useRef<{x: number; y: number; time: number} | null>(null);

  const [isImmersiveMode, setIsImmersiveMode] = useState(false);
  const [selectedSectionKey, setSelectedSectionKey] = useState<string | 'all'>('all');
  const [selectedVerseFilter, setSelectedVerseFilter] = useState<number | 'all'>('all');
  const [showAllPillStrip, setShowAllPillStrip] = useState(false);
  const [sectionSearchQuery, setSectionSearchQuery] = useState('');
  const [mantraJumpQuery, setMantraJumpQuery] = useState('');
  const [autoPlayNextMantra, setAutoPlayNextMantra] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem('living_universe_auto_next_mantra_v1');
      return saved === null ? true : saved === '1';
    } catch {
      return true;
    }
  });
  const toggleAutoPlayNextMantra = useCallback(() => {
    setAutoPlayNextMantra((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem('living_universe_auto_next_mantra_v1', next ? '1' : '0');
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);
  const [chamberFontSize, setChamberFontSize] = useState<'normal' | 'large' | 'xlarge'>('normal');
  const [mantraLayoutMode, setMantraLayoutMode] = useState<'pada' | 'continuous'>('pada');
  const [showTranslit, setShowTranslit] = useState(true);
  const [showPadacheda, setShowPadacheda] = useState(true);
  const [showSvaras, setShowSvaras] = useState(true);
  const [isAutoGlossaryActive, setIsAutoGlossaryActive] = useState(true);
  const [activeGlossaryTerm, setActiveGlossaryTerm] = useState<GlossaryTerm | null>(null);
  const [isFullGlossaryOpen, setIsFullGlossaryOpen] = useState(false);
  const [isMobileControlsSheetOpen, setIsMobileControlsSheetOpen] = useState(false);
  const [isMobileIndexSheetOpen, setIsMobileIndexSheetOpen] = useState(false);
  const [mobileIndexTab, setMobileIndexTab] = useState<'sections' | 'verses'>('sections');

  const handleSelectGlossaryTerm = useCallback((term: GlossaryTerm) => {
    setActiveGlossaryTerm(term);
  }, []);
  const [lazyVerses, setLazyVerses] = useState<SacredVerse[] | null>(null);
  const [isLoadingVerses, setIsLoadingVerses] = useState(false);
  const [selectedMandalaNum, setSelectedMandalaNum] = useState<number | null>(null);
  const [mandalaVerses, setMandalaVerses] = useState<SacredVerse[] | null>(null);
  const [isLoadingMandala, setIsLoadingMandala] = useState(false);
  const [shaunakaIndex, setShaunakaIndex] = useState<ShaunakaIndexData | null>(null);
  const [isLoadingShaunakaIndex, setIsLoadingShaunakaIndex] = useState(false);
  const [paippaladaIndex, setPaippaladaIndex] = useState<PaippaladaIndexData | null>(null);
  const [isLoadingPaippaladaIndex, setIsLoadingPaippaladaIndex] = useState(false);
  const [selectedAtharvaKandaNum, setSelectedAtharvaKandaNum] = useState<number | null>(
    initialAtharvaKandaNum,
  );
  const [atharvaKandaVerses, setAtharvaKandaVerses] = useState<SacredVerse[] | null>(null);
  const [isLoadingAtharvaKanda, setIsLoadingAtharvaKanda] = useState(false);
  const [gitaVerses, setGitaVerses] = useState<SacredVerse[] | null>(null);
  const [isLoadingGita, setIsLoadingGita] = useState(false);
  const [vasisthaVerses, setVasisthaVerses] = useState<SacredVerse[] | null>(null);
  const [isLoadingVasistha, setIsLoadingVasistha] = useState(false);

  const [selectedUpanishadId, setSelectedUpanishadId] = useState<string | null>(null);
  const isUpanishadsComplete = entry.realm === 'vanmaya' && entry.id === UPANISHADS_COMPLETE_ID;

  const isVedasComplete = entry.realm === 'vanmaya' && entry.id === VEDAS_ARANYAKAS_COMPLETE_ID;
  const normalizedInitialVedaSubId =
    initialVedaSubId === ATHARVAVEDA_PAIPPALADA_SAMHITA_ID
      ? ATHARVAVEDA_SAMHITA_ID
      : initialVedaSubId;
  const resolvedInitialAtharvaSamhita: 'shaunaka' | 'paippalada' | null =
    initialAtharvaSamhita ??
    (initialVedaSubId === ATHARVAVEDA_PAIPPALADA_SAMHITA_ID ||
    entry.id === ATHARVAVEDA_PAIPPALADA_SAMHITA_ID
      ? 'paippalada'
      : initialAtharvaKandaNum !== null
        ? 'shaunaka'
        : null);

  const [selectedVedasSubId, setSelectedVedasSubId] = useState<string | null>(
    normalizedInitialVedaSubId,
  );
  const [selectedAtharvaSamhita, setSelectedAtharvaSamhita] = useState<
    'shaunaka' | 'paippalada' | null
  >(resolvedInitialAtharvaSamhita);
  const [vedaSubVerses, setVedaSubVerses] = useState<SacredVerse[] | null>(null);
  const [isLoadingVedaSub, setIsLoadingVedaSub] = useState(false);

  const isRigvedaSamhita =
    (entry.realm === 'vanmaya' && entry.id === RIGVEDA_SAMHITA_ID) ||
    (isVedasComplete && selectedVedasSubId === RIGVEDA_SAMHITA_ID);

  const isAtharvavedaGroup =
    (entry.realm === 'vanmaya' &&
      (entry.id === ATHARVAVEDA_SAMHITA_ID ||
        entry.id === ATHARVAVEDA_PAIPPALADA_SAMHITA_ID)) ||
    (isVedasComplete &&
      (selectedVedasSubId === ATHARVAVEDA_SAMHITA_ID ||
        selectedVedasSubId === ATHARVAVEDA_PAIPPALADA_SAMHITA_ID));

  const isAtharvavedaShaunaka =
    isAtharvavedaGroup && selectedAtharvaSamhita === 'shaunaka';

  const isAtharvavedaPaippalada =
    isAtharvavedaGroup && selectedAtharvaSamhita === 'paippalada';

  const isAtharvavedaSamhita = isAtharvavedaShaunaka || isAtharvavedaPaippalada;
  const activeAtharvaSubId = isAtharvavedaPaippalada
    ? ATHARVAVEDA_PAIPPALADA_SAMHITA_ID
    : ATHARVAVEDA_SAMHITA_ID;

  const isBrahmanaAranyakaComplete =
    entry.realm === 'vanmaya' && entry.id === BRAHMANA_ARANYAKA_COMPLETE_ID;
  const [selectedBrahmanaSubId, setSelectedBrahmanaSubId] = useState<string | null>(null);

  const isVedangasComplete = entry.realm === 'vanmaya' && entry.id === VEDANGAS_COMPLETE_ID;
  const [selectedVedangaSubId, setSelectedVedangaSubId] = useState<string | null>(null);

  const isShadDarshanaComplete = entry.realm === 'vanmaya' && entry.id === SHAD_DARSHANA_COMPLETE_ID;
  const [selectedDarshanaSchoolId, setSelectedDarshanaSchoolId] = useState<string | null>(null);

  const isSutraComplete = entry.realm === 'vanmaya' && entry.id === SUTRA_LITERATURE_COMPLETE_ID;
  const [selectedSutraSubId, setSelectedSutraSubId] = useState<string | null>(null);

  const isItihasaComplete = entry.realm === 'vanmaya' && entry.id === ITIHASA_COMPLETE_ID;
  const [selectedItihasaSubId, setSelectedItihasaSubId] = useState<string | null>(null);

  const isDarsanaGitasComplete = entry.realm === 'vanmaya' && entry.id === DARSANA_GITAS_COMPLETE_ID;
  const [selectedDarsanaSubId, setSelectedDarsanaSubId] = useState<string | null>(null);

  const isYogaTantraComplete = entry.realm === 'vanmaya' && entry.id === YOGA_TANTRA_COMPLETE_ID;
  const [selectedYogaTantraSubId, setSelectedYogaTantraSubId] = useState<string | null>(null);

  const isBhagavadGitaSelected =
    (isItihasaComplete && selectedItihasaSubId === BHAGAVAD_GITA_ID) ||
    (isDarsanaGitasComplete && selectedDarsanaSubId === BHAGAVAD_GITA_ID) ||
    entry.id === BHAGAVAD_GITA_ID;

  const isVasisthaGitaSelected =
    (isItihasaComplete && selectedItihasaSubId === VASISTHA_GITA_ID) ||
    (isDarsanaGitasComplete && selectedDarsanaSubId === VASISTHA_GITA_ID) ||
    entry.id === VASISTHA_GITA_ID;
  const [selectedVasisthaChapterKey, setSelectedVasisthaChapterKey] = useState<string | null>(null);

  const activeVasisthaChapterMeta: VasisthaChapterMeta | null = useMemo(() => {
    if (!isVasisthaGitaSelected || !selectedVasisthaChapterKey || selectedVasisthaChapterKey === '__ALL__') {
      return null;
    }
    return VASISTHA_CHAPTERS.find((c) => c.section === selectedVasisthaChapterKey) || null;
  }, [isVasisthaGitaSelected, selectedVasisthaChapterKey]);

  const handleBack = () => {
    if (selectedMandalaNum !== null) {
      setSelectedMandalaNum(null);
    } else if (selectedAtharvaKandaNum !== null) {
      setSelectedAtharvaKandaNum(null);
    } else if (selectedAtharvaSamhita !== null) {
      setSelectedAtharvaSamhita(null);
    } else if (selectedUpanishadId !== null) {
      setSelectedUpanishadId(null);
    } else if (selectedVedasSubId !== null) {
      setSelectedVedasSubId(null);
    } else if (selectedBrahmanaSubId !== null) {
      setSelectedBrahmanaSubId(null);
    } else if (selectedVedangaSubId !== null) {
      setSelectedVedangaSubId(null);
    } else if (selectedDarshanaSchoolId !== null) {
      setSelectedDarshanaSchoolId(null);
    } else if (selectedSutraSubId !== null) {
      setSelectedSutraSubId(null);
    } else if (selectedVasisthaChapterKey !== null) {
      setSelectedVasisthaChapterKey(null);
    } else if (selectedItihasaSubId !== null) {
      setSelectedItihasaSubId(null);
    } else if (selectedDarsanaSubId !== null) {
      setSelectedDarsanaSubId(null);
    } else if (selectedYogaTantraSubId !== null) {
      setSelectedYogaTantraSubId(null);
    } else {
      onClose();
    }
  };

  useEffect(() => {
    if (!isBhagavadGitaSelected || (gitaVerses && gitaVerses.length > 0)) {
      return;
    }
    let cancelled = false;
    setIsLoadingGita(true);
    loadBhagavadGitaVerses()
      .then((loaded) => {
        if (!cancelled) {
          setGitaVerses(loaded);
          setIsLoadingGita(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setIsLoadingGita(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [isBhagavadGitaSelected, gitaVerses]);

  useEffect(() => {
    if (!isVasisthaGitaSelected || (vasisthaVerses && vasisthaVerses.length > 0)) {
      return;
    }
    let cancelled = false;
    setIsLoadingVasistha(true);
    loadVasisthaGitaVerses()
      .then((loaded) => {
        if (!cancelled) {
          setVasisthaVerses(loaded);
          setIsLoadingVasistha(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setIsLoadingVasistha(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [isVasisthaGitaSelected, vasisthaVerses]);

  useEffect(() => {
    if (!selectedUpanishadId) {
      setLazyVerses(null);
      setIsLoadingVerses(false);
      return;
    }
    let cancelled = false;
    setIsLoadingVerses(true);
    loadUpanishadVerses(selectedUpanishadId)
      .then((loaded) => {
        if (!cancelled) {
          setLazyVerses(loaded);
          setIsLoadingVerses(false);
        }
      })
      .catch(() => {
        if (!cancelled) setIsLoadingVerses(false);
      });
    return () => {
      cancelled = true;
    };
  }, [selectedUpanishadId]);

  const activeVedaCorpusSubId = useMemo(() => {
    if (
      isVedasComplete &&
      selectedVedasSubId &&
      selectedVedasSubId !== RIGVEDA_SAMHITA_ID &&
      selectedVedasSubId !== ATHARVAVEDA_SAMHITA_ID &&
      selectedVedasSubId !== ATHARVAVEDA_PAIPPALADA_SAMHITA_ID
    ) {
      return selectedVedasSubId;
    }
    if (
      entry.realm === 'vanmaya' &&
      (entry.id === 'vanmaya-yajurveda' ||
        entry.id === 'vanmaya-krishna-yajurveda' ||
        entry.id === 'vanmaya-samaveda')
    ) {
      return entry.id;
    }
    return null;
  }, [isVedasComplete, selectedVedasSubId, entry.realm, entry.id]);

  useEffect(() => {
    if (!activeVedaCorpusSubId) {
      setVedaSubVerses(null);
      setIsLoadingVedaSub(false);
      return;
    }
    let cancelled = false;
    setIsLoadingVedaSub(true);
    loadVedasSubEntryVerses(activeVedaCorpusSubId)
      .then((loaded) => {
        if (!cancelled) {
          setVedaSubVerses(loaded);
          setIsLoadingVedaSub(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setIsLoadingVedaSub(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [activeVedaCorpusSubId]);

  const needsLazyLoad =
    entry.realm === 'vanmaya' &&
    entry.id === RIGVEDA_MANDALA1_ID &&
    (!entry.verses || entry.verses.length === 0);

  useEffect(() => {
    if (!needsLazyLoad) {
      setLazyVerses(null);
      setIsLoadingVerses(false);
      return;
    }
    let cancelled = false;
    setIsLoadingVerses(true);
    loadRigvedaMandala1Verses()
      .then((loaded) => {
        if (!cancelled) {
          setLazyVerses(loaded);
          setIsLoadingVerses(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setIsLoadingVerses(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [needsLazyLoad, entry.id]);

  useEffect(() => {
    if (selectedMandalaNum === null) {
      setMandalaVerses(null);
      setIsLoadingMandala(false);
      return;
    }
    let cancelled = false;
    setIsLoadingMandala(true);
    loadRigvedaMandalaVerses(selectedMandalaNum)
      .then((loaded) => {
        if (!cancelled) {
          setMandalaVerses(loaded);
          setIsLoadingMandala(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setIsLoadingMandala(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [selectedMandalaNum]);

  const activeMandalaInfo = useMemo(() => {
    if (!isRigvedaSamhita || selectedMandalaNum === null) {
      return null;
    }
    return RIGVEDA_MANDALAS.find((m) => m.mandalaNumber === selectedMandalaNum) || null;
  }, [isRigvedaSamhita, selectedMandalaNum]);

  useEffect(() => {
    if (!isAtharvavedaShaunaka || shaunakaIndex) {
      return;
    }
    let cancelled = false;
    setIsLoadingShaunakaIndex(true);
    loadShaunakaIndex()
      .then((loaded) => {
        if (!cancelled) {
          setShaunakaIndex(loaded);
          setIsLoadingShaunakaIndex(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setIsLoadingShaunakaIndex(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [isAtharvavedaShaunaka, shaunakaIndex]);

  useEffect(() => {
    if (!isAtharvavedaPaippalada || paippaladaIndex) {
      return;
    }
    let cancelled = false;
    setIsLoadingPaippaladaIndex(true);
    loadPaippaladaIndex()
      .then((loaded) => {
        if (!cancelled) {
          setPaippaladaIndex(loaded);
          setIsLoadingPaippaladaIndex(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setIsLoadingPaippaladaIndex(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [isAtharvavedaPaippalada, paippaladaIndex]);

  useEffect(() => {
    if (!isAtharvavedaSamhita || selectedAtharvaKandaNum === null) {
      setAtharvaKandaVerses(null);
      setIsLoadingAtharvaKanda(false);
      return;
    }
    let cancelled = false;
    setIsLoadingAtharvaKanda(true);
    const loader = isAtharvavedaPaippalada
      ? loadPaippaladaKandaVerses(selectedAtharvaKandaNum)
      : loadShaunakaKandaVerses(selectedAtharvaKandaNum);
    loader
      .then((loaded) => {
        if (!cancelled) {
          setAtharvaKandaVerses(loaded);
          setIsLoadingAtharvaKanda(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setIsLoadingAtharvaKanda(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [isAtharvavedaSamhita, isAtharvavedaPaippalada, selectedAtharvaKandaNum]);

  const activeAtharvaIndex = isAtharvavedaPaippalada ? paippaladaIndex : shaunakaIndex;
  const isLoadingAtharvaIndex = isAtharvavedaPaippalada
    ? isLoadingPaippaladaIndex
    : isLoadingShaunakaIndex;

  const activeAtharvaKandaInfo = useMemo(() => {
    if (!isAtharvavedaSamhita || selectedAtharvaKandaNum === null || !activeAtharvaIndex) {
      return null;
    }
    return activeAtharvaIndex.kandas.find((k) => k.kandaNumber === selectedAtharvaKandaNum) || null;
  }, [isAtharvavedaSamhita, selectedAtharvaKandaNum, activeAtharvaIndex]);

  const resolvedEntry: ArchiveEntry = useMemo(() => {
    if (isRigvedaSamhita && mandalaVerses && mandalaVerses.length > 0) {
      const mandalaInfo = activeMandalaInfo;
      return {
        ...entry,
        title: mandalaInfo ? mandalaInfo.titleEn : entry.title,
        titleHi: mandalaInfo ? mandalaInfo.titleHi : entry.titleHi,
        subtitle: mandalaInfo ? mandalaInfo.descriptionEn : entry.subtitle,
        subtitleHi: mandalaInfo ? mandalaInfo.descriptionHi : entry.subtitleHi,
        tradition: mandalaInfo ? mandalaInfo.rishiTraditionEn : entry.tradition,
        traditionHi: mandalaInfo ? mandalaInfo.rishiTraditionHi : entry.traditionHi,
        granth: mandalaInfo ? `Ṛgveda Maṇḍala ${mandalaInfo.mandalaNumber}` : entry.granth,
        granthHi: mandalaInfo ? `ऋग्वेद मण्डल ${mandalaInfo.mandalaNumber}` : entry.granthHi,
        readTime: mandalaInfo
          ? `${mandalaInfo.suktaCount} Sūktas · ${mandalaInfo.mantraCount} Mantras`
          : entry.readTime,
        indexLabel: mandalaInfo
          ? `M·${String(mandalaInfo.mandalaNumber).padStart(2, '0')}`
          : entry.indexLabel,
        imageUrl: mandalaInfo?.imageUrl || entry.imageUrl,
        imageAlt: mandalaInfo?.imageAlt || entry.imageAlt,
        verses: mandalaVerses,
      };
    }
    if (isAtharvavedaSamhita && atharvaKandaVerses && atharvaKandaVerses.length > 0) {
      const kandaInfo = activeAtharvaKandaInfo;
      const atharvaSub = ATHARVAVEDA_SAMHITA_ENTRIES.find((s) => s.id === activeAtharvaSubId);
      const base = atharvaSub ? mergeVanmayaSubEntry(entry, atharvaSub, atharvaKandaVerses, language) : entry;
      const recensionEn = isAtharvavedaPaippalada ? 'Atharvaveda Paippalāda' : 'Atharvaveda Śaunaka';
      const recensionHi = isAtharvavedaPaippalada ? 'अथर्ववेद पैप्पलाद संहिता' : 'अथर्ववेद शौनक संहिता';
      return {
        ...base,
        id: `${activeAtharvaSubId}-kanda-${selectedAtharvaKandaNum}`,
        title: kandaInfo ? kandaInfo.titleEn : base.title,
        titleHi: kandaInfo ? kandaInfo.titleHi : base.titleHi,
        subtitle: kandaInfo
          ? `${kandaInfo.descriptionEn} · ${kandaInfo.verifiedHindiCount}/${kandaInfo.mantraCount} verified Hindi`
          : base.subtitle,
        subtitleHi: kandaInfo
          ? `${kandaInfo.descriptionHi} · ${kandaInfo.verifiedHindiCount}/${kandaInfo.mantraCount} सत्यापित हिन्दी अर्थ`
          : base.subtitleHi,
        granth: kandaInfo ? `${recensionEn} · Kāṇḍa ${kandaInfo.kandaNumber}` : base.granth,
        granthHi: kandaInfo ? `${recensionHi} · काण्ड ${kandaInfo.kandaNumber}` : base.granthHi,
        readTime: kandaInfo
          ? `${kandaInfo.suktaCount} Sūktas · ${kandaInfo.mantraCount} Mantras`
          : base.readTime,
        indexLabel: kandaInfo
          ? `K·${String(kandaInfo.kandaNumber).padStart(2, '0')}`
          : base.indexLabel,
        verses: atharvaKandaVerses,
        verseCount: atharvaKandaVerses.length,
      };
    }
    if (isAtharvavedaSamhita) {
      const atharvaSub = ATHARVAVEDA_SAMHITA_ENTRIES.find((s) => s.id === activeAtharvaSubId);
      if (atharvaSub) {
        return mergeVanmayaSubEntry(entry, atharvaSub, [], language);
      }
    }
    if (isUpanishadsComplete && selectedUpanishadId !== null) {
      const upan = UPANISHAD_ENTRIES.find((u) => u.id === selectedUpanishadId);
      const verses = lazyVerses || UPANISHAD_VERSES_MAP[selectedUpanishadId] || [];
      if (upan) {
        return mergeVanmayaSubEntry(entry, upan, verses, language);
      }
    }
    if (isVedasComplete && selectedVedasSubId !== null) {
      const sub = VEDAS_SUB_ENTRIES.find((s) => s.id === selectedVedasSubId);
      const verses =
        vedaSubVerses && vedaSubVerses.length > 0
          ? vedaSubVerses
          : VEDAS_VERSES_MAP[selectedVedasSubId] || [];
      if (sub) {
        return mergeVanmayaSubEntry(entry, sub, verses, language);
      }
    }
    if (isBrahmanaAranyakaComplete && selectedBrahmanaSubId !== null) {
      const sub = BRAHMANA_ARANYAKA_SUB_ENTRIES.find((s) => s.id === selectedBrahmanaSubId);
      const verses = BRAHMANA_ARANYAKA_VERSES_MAP[selectedBrahmanaSubId] || [];
      if (sub) {
        return mergeVanmayaSubEntry(entry, sub, verses, language);
      }
    }
    if (isVedangasComplete && selectedVedangaSubId !== null) {
      const sub = VEDANGAS_SUB_ENTRIES.find((s) => s.id === selectedVedangaSubId);
      const verses = VEDANGAS_VERSES_MAP[selectedVedangaSubId] || [];
      if (sub) {
        return mergeVanmayaSubEntry(entry, sub, verses, language);
      }
    }
    if (isShadDarshanaComplete && selectedDarshanaSchoolId !== null) {
      const sub = SHAD_DARSHANA_SUB_ENTRIES.find((s) => s.id === selectedDarshanaSchoolId);
      const verses = SHAD_DARSHANA_VERSES_MAP[selectedDarshanaSchoolId] || [];
      if (sub) {
        return mergeVanmayaSubEntry(entry, sub, verses, language);
      }
    }
    if (isSutraComplete && selectedSutraSubId !== null) {
      const sub = SUTRA_SUB_ENTRIES.find((s) => s.id === selectedSutraSubId);
      const verses = SUTRA_LITERATURE_VERSES_MAP[selectedSutraSubId] || [];
      if (sub) {
        return mergeVanmayaSubEntry(entry, sub, verses, language);
      }
    }
    if (isItihasaComplete && selectedItihasaSubId !== null) {
      const sub = ITIHASA_SUB_ENTRIES.find((s) => s.id === selectedItihasaSubId);
      const allItihasaVerses =
        selectedItihasaSubId === BHAGAVAD_GITA_ID && gitaVerses && gitaVerses.length > 0
          ? gitaVerses
          : selectedItihasaSubId === VASISTHA_GITA_ID && vasisthaVerses && vasisthaVerses.length > 0
            ? vasisthaVerses
            : ITIHASA_VERSES_MAP[selectedItihasaSubId] || [];
      const verses =
        selectedItihasaSubId === VASISTHA_GITA_ID && activeVasisthaChapterMeta && vasisthaVerses && vasisthaVerses.length > 0
          ? allItihasaVerses.filter((v) => v.section === activeVasisthaChapterMeta.section)
          : allItihasaVerses;
      if (sub) {
        const merged = mergeVanmayaSubEntry(entry, sub, verses, language);
        if (selectedItihasaSubId === VASISTHA_GITA_ID && activeVasisthaChapterMeta) {
          return {
            ...merged,
            title: language === 'hi' ? activeVasisthaChapterMeta.titleHi : activeVasisthaChapterMeta.title,
            titleHi: activeVasisthaChapterMeta.titleHi,
            subtitle: activeVasisthaChapterMeta.subtitle,
            subtitleHi: activeVasisthaChapterMeta.subtitleHi,
            imageUrl: activeVasisthaChapterMeta.imageUrl || sub.imageUrl,
            imageAlt: activeVasisthaChapterMeta.imageAlt,
            tradition: activeVasisthaChapterMeta.prakarana,
            traditionHi: activeVasisthaChapterMeta.prakaranaHi,
            readTime: activeVasisthaChapterMeta.readTime,
            indexLabel: activeVasisthaChapterMeta.indexLabel,
            verseCount: verses.length || activeVasisthaChapterMeta.verseCount,
          };
        }
        return {
          ...merged,
          verseCount:
            selectedItihasaSubId === BHAGAVAD_GITA_ID && gitaVerses
              ? gitaVerses.length
              : selectedItihasaSubId === VASISTHA_GITA_ID && vasisthaVerses
                ? vasisthaVerses.length
                : sub.verseCount,
        };
      }
    }
    if (isDarsanaGitasComplete && selectedDarsanaSubId !== null) {
      const sub = DARSANA_SUB_ENTRIES.find((s) => s.id === selectedDarsanaSubId);
      const allDarsanaVerses =
        selectedDarsanaSubId === BHAGAVAD_GITA_ID && gitaVerses && gitaVerses.length > 0
          ? gitaVerses
          : selectedDarsanaSubId === VASISTHA_GITA_ID && vasisthaVerses && vasisthaVerses.length > 0
            ? vasisthaVerses
            : DARSANA_VERSES_MAP[selectedDarsanaSubId] || [];
      const verses =
        selectedDarsanaSubId === VASISTHA_GITA_ID && activeVasisthaChapterMeta && vasisthaVerses && vasisthaVerses.length > 0
          ? allDarsanaVerses.filter((v) => v.section === activeVasisthaChapterMeta.section)
          : allDarsanaVerses;
      if (sub) {
        const merged = mergeVanmayaSubEntry(entry, sub, verses, language);
        if (selectedDarsanaSubId === VASISTHA_GITA_ID && activeVasisthaChapterMeta) {
          return {
            ...merged,
            title: language === 'hi' ? activeVasisthaChapterMeta.titleHi : activeVasisthaChapterMeta.title,
            titleHi: activeVasisthaChapterMeta.titleHi,
            subtitle: activeVasisthaChapterMeta.subtitle,
            subtitleHi: activeVasisthaChapterMeta.subtitleHi,
            imageUrl: activeVasisthaChapterMeta.imageUrl || sub.imageUrl,
            imageAlt: activeVasisthaChapterMeta.imageAlt,
            tradition: activeVasisthaChapterMeta.prakarana,
            traditionHi: activeVasisthaChapterMeta.prakaranaHi,
            readTime: activeVasisthaChapterMeta.readTime,
            indexLabel: activeVasisthaChapterMeta.indexLabel,
            verseCount: verses.length || activeVasisthaChapterMeta.verseCount,
          };
        }
        return {
          ...merged,
          verseCount:
            selectedDarsanaSubId === BHAGAVAD_GITA_ID && gitaVerses
              ? gitaVerses.length
              : selectedDarsanaSubId === VASISTHA_GITA_ID && vasisthaVerses
                ? vasisthaVerses.length
                : sub.verseCount,
        };
      }
    }
    if (isYogaTantraComplete && selectedYogaTantraSubId !== null) {
      const sub = YOGA_TANTRA_SUB_ENTRIES.find((s) => s.id === selectedYogaTantraSubId);
      const verses = YOGA_TANTRA_VERSES_MAP[selectedYogaTantraSubId] || [];
      if (sub) {
        return mergeVanmayaSubEntry(entry, sub, verses, language);
      }
    }
    if (entry.id === BHAGAVAD_GITA_ID && gitaVerses && gitaVerses.length > 0) {
      return {...entry, verses: gitaVerses, verseCount: gitaVerses.length};
    }
    if (entry.id === VASISTHA_GITA_ID && vasisthaVerses && vasisthaVerses.length > 0) {
      if (activeVasisthaChapterMeta) {
        const chapterVerses = vasisthaVerses.filter(
          (v) => v.section === activeVasisthaChapterMeta.section
        );
        return {
          ...entry,
          title: language === 'hi' ? activeVasisthaChapterMeta.titleHi : activeVasisthaChapterMeta.title,
          titleHi: activeVasisthaChapterMeta.titleHi,
          subtitle: activeVasisthaChapterMeta.subtitle,
          subtitleHi: activeVasisthaChapterMeta.subtitleHi,
          imageUrl: activeVasisthaChapterMeta.imageUrl || entry.imageUrl,
          imageAlt: activeVasisthaChapterMeta.imageAlt || entry.imageAlt,
          tradition: activeVasisthaChapterMeta.prakarana,
          traditionHi: activeVasisthaChapterMeta.prakaranaHi,
          readTime: activeVasisthaChapterMeta.readTime,
          indexLabel: activeVasisthaChapterMeta.indexLabel,
          verses: chapterVerses,
          verseCount: chapterVerses.length,
        };
      }
      return {...entry, verses: vasisthaVerses, verseCount: vasisthaVerses.length};
    }
    if (entry.realm === 'vanmaya' && vedaSubVerses && vedaSubVerses.length > 0) {
      return {...entry, verses: vedaSubVerses};
    }
    if (entry.realm === 'vanmaya' && lazyVerses && lazyVerses.length > 0) {
      return {...entry, verses: lazyVerses};
    }
    return entry;
  }, [
    entry,
    lazyVerses,
    vedaSubVerses,
    mandalaVerses,
    atharvaKandaVerses,
    gitaVerses,
    vasisthaVerses,
    isRigvedaSamhita,
    selectedMandalaNum,
    activeMandalaInfo,
    isAtharvavedaSamhita,
    isAtharvavedaPaippalada,
    activeAtharvaSubId,
    selectedAtharvaKandaNum,
    activeAtharvaKandaInfo,
    isUpanishadsComplete,
    selectedUpanishadId,
    isVedasComplete,
    selectedVedasSubId,
    isBrahmanaAranyakaComplete,
    selectedBrahmanaSubId,
    isVedangasComplete,
    selectedVedangaSubId,
    isShadDarshanaComplete,
    selectedDarshanaSchoolId,
    isSutraComplete,
    selectedSutraSubId,
    isItihasaComplete,
    selectedItihasaSubId,
    isDarsanaGitasComplete,
    selectedDarsanaSubId,
    activeVasisthaChapterMeta,
    isYogaTantraComplete,
    selectedYogaTantraSubId,
    language,
  ]);

  useEffect(() => {
    onResolvedArtworkChange?.(resolvedEntry.imageUrl || entry.imageUrl || null);
  }, [resolvedEntry.imageUrl, entry.imageUrl, onResolvedArtworkChange]);

  useEffect(() => {
    return () => {
      onResolvedArtworkChange?.(null);
    };
  }, [onResolvedArtworkChange]);

  useReaderScrollPhysics({
    scrollRef,
    contentRef: readerContentRef,
    enabled: true,
    resetKey: `${entry.id}:${resolvedEntry.id}:${selectedSectionKey}:${selectedVerseFilter}`,
  });

  const displayTitle =
    language === 'hi' && resolvedEntry.titleHi
      ? resolvedEntry.titleHi
      : resolvedEntry.title;
  const displaySubtitle =
    language === 'hi' && resolvedEntry.subtitleHi
      ? resolvedEntry.subtitleHi
      : resolvedEntry.subtitle;

  const isBhagavadGitaActive =
    resolvedEntry.id === BHAGAVAD_GITA_ID ||
    selectedItihasaSubId === BHAGAVAD_GITA_ID ||
    selectedDarsanaSubId === BHAGAVAD_GITA_ID ||
    entry.id === BHAGAVAD_GITA_ID;

  const isVasisthaGitaActive =
    resolvedEntry.id === VASISTHA_GITA_ID ||
    selectedItihasaSubId === VASISTHA_GITA_ID ||
    selectedDarsanaSubId === VASISTHA_GITA_ID ||
    entry.id === VASISTHA_GITA_ID;

  const vanmayaResolved =
    resolvedEntry.realm === 'vanmaya' ? (resolvedEntry as VanmayaEntry) : null;
  const vanmayaEntry =
    entry.realm === 'vanmaya' ? (entry as VanmayaEntry) : null;

  const activeVerses = useMemo(() => {
    return resolvedEntry.realm === 'vanmaya' && resolvedEntry.verses
      ? resolvedEntry.verses
      : [];
  }, [resolvedEntry]);

  const hasSvaraAccents = useMemo(() => {
    if (!isVanmaya) return false;
    if (activeVerses.length > 0) {
      return activeVerses.some(
        (v) => hasVedicSvaras(v.sanskritDevanagari) || hasVedicSvaras(v.anvayaHi)
      );
    }
    const single = resolvedEntry.realm === 'vanmaya' ? resolvedEntry : null;
    return hasVedicSvaras(single?.sanskritDevanagari);
  }, [isVanmaya, activeVerses, resolvedEntry]);

  const verseSections = useMemo(() => {
    if (activeVerses.length === 0) {
      return [];
    }
    const map = new Map<
      string,
      {key: string; labelHi: string; labelEn: string; indices: number[]}
    >();
    activeVerses.forEach((v, idx) => {
      const key = v.section || 'मुख्य पाठ';
      const existing = map.get(key);
      if (existing) {
        existing.indices.push(idx);
      } else {
        map.set(key, {
          key,
          labelHi: v.section || 'मुख्य पाठ',
          labelEn: v.sectionEn || v.section || 'Main Text',
          indices: [idx],
        });
      }
    });
    return Array.from(map.values());
  }, [activeVerses]);

  const hasMultipleSections = verseSections.length > 1;
  const isLargeSectionCollection = verseSections.length > 15;
  const allowShowAllSections = activeVerses.length <= 150;

  const filteredSectionsForSearch = useMemo(() => {
    const q = sectionSearchQuery.trim().toLowerCase();
    if (!q) return [];
    const devDigits = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
    const qDev = q.replace(/[0-9]/g, (d) => devDigits[Number(d)] || d);
    return verseSections
      .filter(
        (sec, idx) =>
          sec.labelEn.toLowerCase().includes(q) ||
          sec.labelHi.toLowerCase().includes(q) ||
          sec.labelHi.includes(qDev) ||
          String(idx + 1) === q
      )
      .slice(0, 12);
  }, [sectionSearchQuery, verseSections]);

  const activeSectionIndices = useMemo(() => {
    if (activeVerses.length === 0) {
      return [];
    }
    if (!hasMultipleSections) {
      return activeVerses.map((_, i) => i);
    }
    if (selectedSectionKey === 'all') {
      if (!allowShowAllSections && verseSections.length > 0) {
        return verseSections[0].indices;
      }
      return activeVerses.map((_, i) => i);
    }
    const found = verseSections.find((s) => s.key === selectedSectionKey);
    return found ? found.indices : verseSections[0]?.indices || [];
  }, [
    activeVerses,
    hasMultipleSections,
    selectedSectionKey,
    verseSections,
    allowShowAllSections,
  ]);

  const visibleVerseItems = useMemo(() => {
    if (activeVerses.length === 0) {
      return [];
    }
    if (selectedVerseFilter !== 'all') {
      const v = activeVerses[selectedVerseFilter] || activeVerses[0];
      const actualIdx = activeVerses[selectedVerseFilter] ? selectedVerseFilter : 0;
      return [{verse: v, globalIndex: actualIdx}];
    }
    return activeSectionIndices.map((idx) => ({
      verse: activeVerses[idx],
      globalIndex: idx,
    }));
  }, [activeVerses, selectedVerseFilter, activeSectionIndices]);

  const isShowingSubCollectionHub = Boolean(
    (isUpanishadsComplete && selectedUpanishadId === null) ||
      (isRigvedaSamhita && selectedMandalaNum === null) ||
      (isAtharvavedaGroup && (selectedAtharvaSamhita === null || selectedAtharvaKandaNum === null)) ||
      (isVedasComplete && selectedVedasSubId === null) ||
      (isBrahmanaAranyakaComplete && selectedBrahmanaSubId === null) ||
      (isVedangasComplete && selectedVedangaSubId === null) ||
      (isShadDarshanaComplete && selectedDarshanaSchoolId === null) ||
      (isSutraComplete && selectedSutraSubId === null) ||
      (isItihasaComplete && selectedItihasaSubId === null) ||
      (isDarsanaGitasComplete && selectedDarsanaSubId === null) ||
      (isYogaTantraComplete && selectedYogaTantraSubId === null) ||
      (isVasisthaGitaActive && selectedVasisthaChapterKey === null)
  );

  useEffect(() => {
    setShowAllPillStrip(false);
    scrollDirAccumRef.current = 0;
  }, [resolvedEntry.id, selectedSectionKey, selectedVerseFilter]);

  const getVerseItemKey = useCallback(
    (item: {verse: SacredVerse; globalIndex: number}) => item.verse.id,
    [],
  );

  const estimatedMantraHeight = useMemo(() => {
    let base = mantraLayoutMode === 'pada' ? 390 : 300;
    if (showPadacheda) base += 125;
    if (showTranslit) base += 42;
    if (chamberFontSize === 'large') base += 55;
    if (chamberFontSize === 'xlarge') base += 110;
    return base;
  }, [mantraLayoutMode, showPadacheda, showTranslit, chamberFontSize]);

  const mantraListLayoutKey = `${resolvedEntry.id}:${selectedSectionKey}:${selectedVerseFilter}:${mantraLayoutMode}:${showPadacheda ? 1 : 0}:${showTranslit ? 1 : 0}:${showSvaras ? 1 : 0}:${chamberFontSize}:${language}`;

  const filteredMantraIndices = useMemo(() => {
    const raw = mantraJumpQuery.trim().toLowerCase();
    if (!raw) return activeSectionIndices;
    const devDigits = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
    const qDev = raw.replace(/[0-9]/g, (d) => devDigits[Number(d)] || d);
    const numericOnly = raw.replace(/^#/, '');
    const isNum = /^\d+$/.test(numericOnly);
    return activeSectionIndices.filter((globalIdx) => {
      const v = activeVerses[globalIdx];
      if (!v) return false;
      if (isNum) {
        const oneBased = String(globalIdx + 1);
        if (oneBased === numericOnly || oneBased.startsWith(numericOnly)) return true;
      }
      const vNum = (v.verseNumber || '').toLowerCase();
      if (vNum.includes(numericOnly) || vNum.includes(qDev)) return true;
      if (v.sanskritDevanagari?.toLowerCase().includes(raw)) return true;
      if (v.sanskritTransliteration?.toLowerCase().includes(raw)) return true;
      if (v.translation?.toLowerCase().includes(raw)) return true;
      if (v.translationHi?.toLowerCase().includes(raw)) return true;
      return false;
    });
  }, [mantraJumpQuery, activeSectionIndices, activeVerses]);

  const pillStripIndices = useMemo(() => {
    const source = mantraJumpQuery.trim() ? filteredMantraIndices : activeSectionIndices;
    if (showAllPillStrip || source.length <= 72) {
      return source;
    }
    if (selectedVerseFilter !== 'all') {
      const pos = source.indexOf(selectedVerseFilter);
      if (pos >= 0) {
        const start = Math.max(0, Math.min(pos - 24, source.length - 64));
        return source.slice(start, start + 64);
      }
    }
    return source.slice(0, 64);
  }, [activeSectionIndices, filteredMantraIndices, mantraJumpQuery, selectedVerseFilter, showAllPillStrip]);

  const activeSectionIndicesRef = useRef(activeSectionIndices);
  activeSectionIndicesRef.current = activeSectionIndices;
  const activeVersesRef = useRef(activeVerses);
  activeVersesRef.current = activeVerses;
  const autoPlayNextRef = useRef(autoPlayNextMantra);
  autoPlayNextRef.current = autoPlayNextMantra;
  const selectedVerseFilterRef = useRef(selectedVerseFilter);
  selectedVerseFilterRef.current = selectedVerseFilter;
  const languageRef = useRef(language);
  languageRef.current = language;
  const speakRef = useRef(speak);
  speakRef.current = speak;

  const playVerseAtGlobalIndex = useCallback(
    (globalIdx: number, mode: 'sanskrit' | 'meaning') => {
      const verses = activeVersesRef.current;
      const verse = verses[globalIdx];
      if (!verse) return;

      const secIndices = activeSectionIndicesRef.current;
      const pos = secIndices.indexOf(globalIdx);
      const nextGlobalIdx =
        pos >= 0 && pos + 1 < secIndices.length ? secIndices[pos + 1] : null;

      if (selectedVerseFilterRef.current !== 'all' && selectedVerseFilterRef.current !== globalIdx) {
        setSelectedVerseFilter(globalIdx);
        scrollRef.current?.scrollTo({top: 160, behavior: 'smooth'});
      } else {
        window.requestAnimationFrame(() => {
          const card = scrollRef.current?.querySelector(
            `[data-mantra-index="${globalIdx}"]`,
          );
          if (card instanceof HTMLElement) {
            card.scrollIntoView({behavior: 'smooth', block: 'center'});
          }
        });
      }

      const lang = languageRef.current;
      const segmentKey =
        mode === 'sanskrit'
          ? `mantra-sa-${globalIdx}`
          : `mantra-meaning-${globalIdx}`;
      const hiMeaning =
        verse.hindiStatus === 'unresolved' || !verse.translationHi
          ? 'हिन्दी अर्थ सत्यापनाधीन है।'
          : verse.translationHi;
      const speechText =
        mode === 'sanskrit'
          ? verse.sanskritDevanagari
          : lang === 'hi'
            ? `${verse.sanskritDevanagari}। भावार्थ: ${hiMeaning}`
            : `${verse.sanskritDevanagari}. Meaning: ${verse.translation || verse.translationHi}`;
      const speechLang =
        mode === 'sanskrit' ? 'sa' : lang === 'hi' ? 'hi' : 'en';

      speakRef.current(speechText, speechLang, segmentKey, {
        onEnded: () => {
          if (autoPlayNextRef.current && nextGlobalIdx !== null) {
            playVerseAtGlobalIndex(nextGlobalIdx, mode);
          }
        },
      });
    },
    [],
  );

  const handleSpeakPada = useCallback(
    (sa: string, arth: string) => {
      speak(
        language === 'hi' ? `${sa}। अर्थ: ${arth}` : `${sa}. Meaning: ${arth}`,
        language === 'hi' ? 'hi' : 'en',
        language === 'hi' ? 'hindi' : 'english'
      );
    },
    [speak, language]
  );

  const handleSpeakWord = useCallback(
    (word: string) => {
      speak(word, 'sa', 'sanskrit');
    },
    [speak]
  );

  const handleSpeakVerseSanskrit = useCallback(
    (_verse: SacredVerse, globalIndex: number) => {
      playVerseAtGlobalIndex(globalIndex, 'sanskrit');
    },
    [playVerseAtGlobalIndex]
  );

  const handleSpeakVerseWithMeaning = useCallback(
    (_verse: SacredVerse, globalIndex: number) => {
      playVerseAtGlobalIndex(globalIndex, 'meaning');
    },
    [playVerseAtGlobalIndex]
  );

  const handleCloseGlossaryPopover = useCallback(() => {
    setActiveGlossaryTerm(null);
  }, []);

  const handleOpenFullGlossary = useCallback(() => {
    setIsFullGlossaryOpen(true);
  }, []);

  const handleCloseFullGlossary = useCallback(() => {
    setIsFullGlossaryOpen(false);
  }, []);

  const chamberScale = useMemo(
    () =>
      ({
        normal: {
          sanskrit: 'text-[18.5px] sm:text-2xl md:text-[27px] leading-[1.9]',
          translit: 'text-[13.5px] sm:text-[17px] leading-[1.76] sm:leading-[1.8]',
          hindi: 'text-[13.5px] sm:text-[16.5px] leading-[1.84] sm:leading-[1.9]',
          prose: 'text-[14.5px] sm:text-[17px] leading-[1.82] sm:leading-[1.9]',
        },
        large: {
          sanskrit: 'text-[21px] sm:text-3xl md:text-[32px] leading-[1.96]',
          translit: 'text-[15px] sm:text-[19px] leading-[1.8] sm:leading-[1.85]',
          hindi: 'text-[15px] sm:text-[18.5px] leading-[1.9] sm:leading-[1.95]',
          prose: 'text-[16px] sm:text-[19px] leading-[1.88] sm:leading-[1.95]',
        },
        xlarge: {
          sanskrit: 'text-[24px] sm:text-4xl md:text-[38px] leading-[2.0]',
          translit: 'text-[17px] sm:text-[22px] leading-[1.86] sm:leading-[1.9]',
          hindi: 'text-[17px] sm:text-[21px] leading-[1.95] sm:leading-[2.0]',
          prose: 'text-[18px] sm:text-[21.5px] leading-[1.95] sm:leading-[2.0]',
        },
      })[chamberFontSize],
    [chamberFontSize]
  );

  useEffect(() => {
    setSelectedVasisthaChapterKey(null);
  }, [entry.id, selectedDarsanaSubId, selectedItihasaSubId]);

  const prevVedasSubIdRef = useRef<string | null>(normalizedInitialVedaSubId);
  const prevAtharvaSamhitaRef = useRef<'shaunaka' | 'paippalada' | null>(
    resolvedInitialAtharvaSamhita,
  );

  useEffect(() => {
    prevVedasSubIdRef.current = normalizedInitialVedaSubId;
    prevAtharvaSamhitaRef.current = resolvedInitialAtharvaSamhita;
    setSelectedUpanishadId(null);
    setSelectedVedasSubId(normalizedInitialVedaSubId);
    setSelectedAtharvaSamhita(resolvedInitialAtharvaSamhita);
    setSelectedBrahmanaSubId(null);
    setSelectedVedangaSubId(null);
    setSelectedDarshanaSchoolId(null);
    setSelectedSutraSubId(null);
    setSelectedItihasaSubId(null);
    setSelectedDarsanaSubId(null);
    setSelectedYogaTantraSubId(null);
    setSelectedMandalaNum(null);
    setSelectedAtharvaKandaNum(initialAtharvaKandaNum);
  }, [
    entry.id,
    normalizedInitialVedaSubId,
    resolvedInitialAtharvaSamhita,
    initialAtharvaKandaNum,
  ]);

  useEffect(() => {
    if (prevVedasSubIdRef.current !== selectedVedasSubId) {
      prevVedasSubIdRef.current = selectedVedasSubId;
      const nextSamhita =
        selectedVedasSubId === ATHARVAVEDA_PAIPPALADA_SAMHITA_ID ? 'paippalada' : null;
      prevAtharvaSamhitaRef.current = nextSamhita;
      setSelectedAtharvaSamhita(nextSamhita);
      setSelectedAtharvaKandaNum(null);
      setSelectedMandalaNum(null);
    }
  }, [selectedVedasSubId]);

  useEffect(() => {
    if (prevAtharvaSamhitaRef.current !== selectedAtharvaSamhita) {
      prevAtharvaSamhitaRef.current = selectedAtharvaSamhita;
      setSelectedAtharvaKandaNum(null);
    }
  }, [selectedAtharvaSamhita]);

  useEffect(() => {
    stop();
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = 'scaleX(0)';
    }
    setSelectedVerseFilter('all');
    setSectionSearchQuery('');
    setMantraJumpQuery('');
    if (activeVerses.length > 24 && verseSections.length > 1) {
      setSelectedSectionKey(verseSections[0].key);
    } else {
      setSelectedSectionKey('all');
    }
    scrollRef.current?.scrollTo({top: 0, behavior: 'smooth'});
  }, [entry.id, resolvedEntry.id, activeVerses.length, verseSections, stop]);

  const handleToggleTts = useCallback(() => {
    if (isLoading) {
      stop();
    } else if (isPlaying) {
      pause();
    } else if (isPaused) {
      resume();
    } else {
      if (resolvedEntry.realm === 'vanmaya') {
        if (activeVerses.length > 0) {
          const startGlobalIdx =
            selectedVerseFilter !== 'all'
              ? selectedVerseFilter
              : activeSectionIndices[0] ?? 0;
          playVerseAtGlobalIndex(startGlobalIdx, 'meaning');
        } else {
          const meaning =
            language === 'hi'
              ? resolvedEntry.translationHi || resolvedEntry.translation
              : resolvedEntry.translation || resolvedEntry.translationHi;
          const sanskrit = resolvedEntry.sanskritDevanagari || '';
          if (!sanskrit.trim() && !meaning.trim()) {
            return;
          }
          const textToSpeak = `${sanskrit}। ${meaning}`;
          speak(textToSpeak, language === 'hi' ? 'hi' : 'en', 'sanskrit');
        }
      } else if (language === 'hi') {
        const principle = resolvedEntry.primaryPrincipleHi || resolvedEntry.primaryPrinciple;
        const obs = resolvedEntry.keyObservationHi || resolvedEntry.keyObservation;
        speak(`${displayTitle}। ${principle}। ${obs}`, 'hi', 'hindi');
      } else {
        const textToSpeak = `${resolvedEntry.title}. ${resolvedEntry.primaryPrinciple}. ${resolvedEntry.keyObservation}`;
        speak(textToSpeak, 'en', 'english');
      }
    }
  }, [
    isLoading,
    isPlaying,
    isPaused,
    stop,
    pause,
    resume,
    resolvedEntry,
    activeVerses.length,
    activeSectionIndices,
    selectedVerseFilter,
    playVerseAtGlobalIndex,
    language,
    speak,
    displayTitle,
  ]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isMobileControlsSheetOpen) {
          setIsMobileControlsSheetOpen(false);
        } else if (isMobileIndexSheetOpen) {
          setIsMobileIndexSheetOpen(false);
        } else if (isBookMode) {
          setIsBookMode(false);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, isBookMode, isMobileControlsSheetOpen, isMobileIndexSheetOpen]);

  // Auto-save reading session & restore scroll position if returning to the same entry
  useEffect(() => {
    const existing = getLastReadingSession();
    const isSameEntry =
      existing &&
      existing.kind === 'entry' &&
      existing.entryId === entry.id &&
      !hasRestoredSessionRef.current;

    if (isSameEntry) {
      hasRestoredSessionRef.current = true;
      if (
        existing.sectionKey &&
        existing.sectionKey !== 'all' &&
        verseSections.some((s) => s.key === existing.sectionKey)
      ) {
        setSelectedSectionKey(existing.sectionKey);
      }
      if (existing.scrollPercent > 4) {
        const timer = window.setTimeout(() => {
          const el = scrollRef.current;
          if (!el) return;
          const maxScroll = el.scrollHeight - el.clientHeight;
          if (maxScroll > 0) {
            el.scrollTo({
              top: (existing.scrollPercent / 100) * maxScroll,
              behavior: 'auto',
            });
          }
        }, 90);
        return () => window.clearTimeout(timer);
      }
    } else {
      const currentSec = verseSections.find((s) => s.key === selectedSectionKey);
      saveLastReadingSession({
        kind: 'entry',
        entryId: entry.id,
        resolvedEntryId: resolvedEntry.id,
        realm: entry.realm,
        title: resolvedEntry.title || entry.title,
        titleHi: resolvedEntry.titleHi || entry.titleHi || resolvedEntry.title || entry.title,
        subtitle: resolvedEntry.subtitle || entry.subtitle,
        subtitleHi: resolvedEntry.subtitleHi || entry.subtitleHi,
        sectionKey: selectedSectionKey,
        sectionLabel: currentSec?.labelEn,
        sectionLabelHi: currentSec?.labelHi,
        verseFilter: selectedVerseFilter,
        scrollPercent: 5,
        updatedAt: Date.now(),
      });
    }
  }, [
    entry.id,
    entry.realm,
    entry.title,
    entry.titleHi,
    entry.subtitle,
    entry.subtitleHi,
    resolvedEntry.id,
    resolvedEntry.title,
    resolvedEntry.titleHi,
    resolvedEntry.subtitle,
    resolvedEntry.subtitleHi,
    selectedSectionKey,
    selectedVerseFilter,
    verseSections,
  ]);

  const handleScroll = useCallback(() => {
    if (scrollRafRef.current) return;
    scrollRafRef.current = window.requestAnimationFrame(() => {
      scrollRafRef.current = 0;
      const el = scrollRef.current;
      const bar = progressBarRef.current;
      if (!el) return;
      const scrollTop = el.scrollTop;
      const maxScroll = el.scrollHeight - el.clientHeight;
      const progress = maxScroll <= 0 ? 0 : Math.min(1, Math.max(0, scrollTop / maxScroll));
      if (bar) {
        bar.style.transform = `scaleX(${progress})`;
      }

      // 120Hz-invariant cumulative directional scroll auto-immersive mode
      const deltaY = scrollTop - lastScrollTopRef.current;
      lastScrollTopRef.current = scrollTop;
      if (scrollTop < 64) {
        scrollDirAccumRef.current = 0;
        setIsImmersiveMode((prev) => (prev ? false : prev));
      } else if (deltaY !== 0) {
        // Reset accumulator on direction reversal so 60Hz and 120Hz feel identical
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

      // Debounced session progress save (zero mid-scroll localStorage blocking)
      if (sessionSaveTimerRef.current) {
        window.clearTimeout(sessionSaveTimerRef.current);
      }
      sessionSaveTimerRef.current = window.setTimeout(() => {
        sessionSaveTimerRef.current = 0;
        const pct = Math.max(1, Math.min(100, Math.round(progress * 100)));
        const currentSec = verseSections.find((s) => s.key === selectedSectionKey);
        saveLastReadingSession({
          kind: 'entry',
          entryId: entry.id,
          resolvedEntryId: resolvedEntry.id,
          realm: entry.realm,
          title: resolvedEntry.title || entry.title,
          titleHi:
            resolvedEntry.titleHi || entry.titleHi || resolvedEntry.title || entry.title,
          subtitle: resolvedEntry.subtitle || entry.subtitle,
          subtitleHi: resolvedEntry.subtitleHi || entry.subtitleHi,
          sectionKey: selectedSectionKey,
          sectionLabel: currentSec?.labelEn,
          sectionLabelHi: currentSec?.labelHi,
          verseFilter: selectedVerseFilter,
          scrollPercent: pct,
          updatedAt: Date.now(),
        });
      }, 220);
    });
  }, [
    entry.id,
    entry.realm,
    entry.title,
    entry.titleHi,
    entry.subtitle,
    entry.subtitleHi,
    resolvedEntry.id,
    resolvedEntry.title,
    resolvedEntry.titleHi,
    resolvedEntry.subtitle,
    resolvedEntry.subtitleHi,
    selectedSectionKey,
    selectedVerseFilter,
    verseSections,
  ]);

  const handleCanvasTapForImmersive = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (isShowingSubCollectionHub) return;
      if (window.getSelection()?.toString()) return;
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (
        target.closest(
          'button, a, input, select, textarea, [role="button"], [data-glossary-term="true"]',
        )
      ) {
        return;
      }
      setIsImmersiveMode((prev) => !prev);
    },
    [isShowingSubCollectionHub],
  );

  const hubHeadingCls = isVedicModern
    ? 'font-display text-2xl font-bold text-[var(--vm-ink,#1C1915)] sm:text-3xl'
    : 'font-display text-2xl font-bold text-[#FFF8EC] sm:text-3xl';
  const hubSubtitleCls = isVedicModern
    ? 'mt-1.5 text-sm text-[var(--vm-ink-muted,#595247)] max-w-xl mx-auto'
    : 'mt-1.5 text-sm text-[#D5DFEE] max-w-xl mx-auto';
  const hubCardCls = isVedicModern
    ? 'vedic-modern-card-surface group relative flex flex-row sm:flex-col items-stretch overflow-hidden rounded-2xl border border-[var(--vm-border,#D8CBB4)] text-left transition-all sm:hover:border-[var(--vm-gold,#9A6B22)] active:scale-[0.985]'
    : 'group relative flex flex-row sm:flex-col items-stretch overflow-hidden rounded-2xl border border-[#F2B84B]/30 bg-[#120D07]/90 text-left transition-all sm:hover:border-[#F2B84B] sm:hover:shadow-[0_16px_45px_rgba(242,184,75,0.28)] active:scale-[0.985]';
  const hubImgWrapCls = isVedicModern
    ? 'relative w-24 min-h-[94px] shrink-0 sm:w-full sm:aspect-[16/9] overflow-hidden bg-[var(--vm-surface-2,#F2EADB)]'
    : 'relative w-24 min-h-[94px] shrink-0 sm:w-full sm:aspect-[16/9] overflow-hidden bg-[#0A0704]';
  const hubImgScrimCls = isVedicModern
    ? 'absolute inset-0 bg-gradient-to-t from-[#1C160E]/50 via-transparent to-transparent'
    : 'absolute inset-0 bg-gradient-to-t from-[#120D07] via-[#120D07]/40 to-transparent';
  const hubIdxBadgeCls = isVedicModern
    ? 'inline-flex h-6 sm:h-7 px-2 sm:px-2.5 items-center justify-center rounded-lg sm:rounded-xl border border-[var(--vm-border-strong,#B89862)]/70 bg-[var(--vm-surface,#FCFAF4)]/96 font-mono text-[10px] sm:text-xs font-bold text-[var(--vm-gold,#9A6B22)] shadow-xs'
    : 'inline-flex h-6 sm:h-7 px-2 sm:px-2.5 items-center justify-center rounded-lg sm:rounded-xl border border-[#F2B84B]/40 bg-[#120D07]/92 font-mono text-[10px] sm:text-xs font-bold text-[#FFE39F] shadow';
  const hubTimeBadgeCls = isVedicModern
    ? 'hidden sm:inline-flex rounded-xl border border-[var(--vm-border,#D8CBB4)] bg-[var(--vm-surface,#FCFAF4)]/96 px-2.5 py-1 font-mono text-[11px] font-semibold text-[var(--vm-ink-muted,#595247)]'
    : 'hidden sm:inline-flex rounded-xl border border-[#F2B84B]/30 bg-[#120D07]/92 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#D5C088]';
  const hubCardTitleCls = isVedicModern
    ? 'font-display text-base sm:text-lg font-bold leading-snug text-[var(--vm-ink,#1C1915)] sm:group-hover:text-[var(--vm-accent,#134633)]'
    : 'font-display text-base sm:text-lg font-bold leading-snug text-[#FFF8EC] sm:group-hover:text-[#FFE29E]';
  const hubCardTradCls = isVedicModern
    ? 'mt-0.5 sm:mt-1 font-devanagari text-[11px] sm:text-xs font-medium text-[var(--vm-gold,#9A6B22)] line-clamp-1'
    : 'mt-0.5 sm:mt-1 font-devanagari text-[11px] sm:text-xs text-[#E5D7BE] line-clamp-1';
  const hubCardSubCls = isVedicModern
    ? 'mt-1 sm:mt-2 text-xs text-[var(--vm-ink-muted,#595247)] line-clamp-2'
    : 'mt-1 sm:mt-2 text-xs text-[#B8AF9F] line-clamp-2';
  const hubBackBtnCls = isVedicModern
    ? 'inline-flex items-center gap-2 rounded-xl border border-[var(--vm-border-strong,#B89862)]/70 bg-[var(--vm-surface-2,#F2EADB)] px-3.5 py-1.5 text-xs font-semibold text-[var(--vm-gold,#9A6B22)] transition-colors hover:border-[var(--vm-gold,#9A6B22)]'
    : 'inline-flex items-center gap-2 rounded-xl border border-[#F2B84B]/40 bg-[#F2B84B]/15 px-3.5 py-1.5 text-xs font-semibold text-[#FFE39F] transition-colors hover:bg-[#F2B84B]/26';

  const {
    pillRef: edgePillRef,
    edgeTouchProps,
  } = useEdgeBackGesture({
    enabled:
      !isBookMode &&
      !isMobileIndexSheetOpen &&
      !isMobileControlsSheetOpen &&
      !isFullGlossaryOpen,
    onBack: handleBack,
  });

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={entry.title}
      initial={{opacity: 0, y: 18}}
      animate={{opacity: 1, y: 0}}
      exit={{opacity: 0, y: 14}}
      transition={{duration: 0.2, ease: [0.22, 1, 0.36, 1]}}
      {...edgeTouchProps}
      className={
        isVedicModern
          ? 'vedic-modern-paper fixed inset-0 z-50 flex flex-col text-[var(--vm-ink,#1C1915)]'
          : 'fixed inset-0 z-50 flex flex-col bg-[#05070D]/[0.94] sm:bg-[#05070D]/72 sm:backdrop-blur-sm'
      }
    >
      <EdgeBackGestureOverlay pillRef={edgePillRef} tone={isVanmaya ? 'gold' : 'cyan'} />
      {/* Low-Glare Warm Eye-Comfort Veil (non-blocking, compositor-only) */}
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
      {/* Ambient Topic / Chapter Animated AI Background behind Reading Chamber with Atmospheric Parallax */}
      {!isVedicModern && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <motion.div
            style={{x: backdropX, y: backdropY}}
            className="absolute -inset-7 will-change-transform"
          >
            <AnimatePresence mode="sync">
              <motion.div
                key={
                  activeVasisthaChapterMeta?.imageUrl ||
                  activeMandalaInfo?.imageUrl ||
                  resolvedEntry.imageUrl ||
                  entry.imageUrl
                }
                initial={{opacity: 0}}
                animate={{opacity: 0.44}}
                exit={{opacity: 0}}
                transition={{duration: 0.75, ease: 'easeOut'}}
                className="absolute inset-0"
              >
                <img
                  {...getResponsiveImageProps(
                    activeVasisthaChapterMeta?.imageUrl ||
                      activeMandalaInfo?.imageUrl ||
                      resolvedEntry.imageUrl ||
                      entry.imageUrl,
                    '100vw',
                  )}
                  alt=""
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover animate-camera-drift"
                />
              </motion.div>
            </AnimatePresence>
          </motion.div>
          <div
            className="absolute inset-0"
            style={{
              background: isVanmaya
                ? 'radial-gradient(ellipse at 50% 25%, rgba(16, 11, 5, 0.36) 0%, rgba(5, 7, 13, 0.72) 100%)'
                : 'radial-gradient(ellipse at 50% 25%, rgba(6, 14, 26, 0.36) 0%, rgba(5, 7, 13, 0.72) 100%)',
            }}
          />
        </div>
      )}

      {/* Floating Pill to Exit Distraction-Free Immersive Mode */}
      {isImmersiveMode && (
        <button
          type="button"
          onClick={() => setIsImmersiveMode(false)}
          aria-label={t('Exit Fullscreen Reading', 'टूलबार दिखाएँ')}
          className={`fixed top-[calc(0.75rem+var(--safe-top))] right-3 z-50 inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[11px] font-semibold shadow-lg transition active:scale-95 ${
            isVedicModern
              ? 'border-[#C9B38C] bg-[#FBF9F4]/[0.97] text-[#1C1B18]'
              : 'border-white/20 bg-[#05070D]/[0.96] text-[#FFF8EC]'
          }`}
        >
          <Minimize2 className="h-3.5 w-3.5" />
          <span>{t('Controls', 'टूलबार')}</span>
        </button>
      )}

      {/* Compact Sticky Cyber-Vedic Reader Header with Live Scroll Progress Laser (GPU-only transform hide on mobile) */}
      <header
        className={`fixed inset-x-0 top-0 z-30 shrink-0 border-b pt-[var(--safe-top)] sm:relative sm:inset-auto sm:backdrop-blur-xl transition-transform duration-200 will-change-transform ${
          isImmersiveMode
            ? 'pointer-events-none -translate-y-full opacity-0 sm:-mt-14'
            : 'translate-y-0 opacity-100'
        } ${
          isVedicModern
            ? 'border-[#D8CEBC] bg-[#FBF9F4]/[0.98] sm:bg-[#FBF9F4]/95'
            : 'border-white/[0.1] bg-[#05070D]/[0.97] sm:bg-[#05070D]/88'
        }`}
      >
        {/* Live Reading Depth Laser (1:1 120Hz GPU scaleX without transition lag) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] ${
            isVedicModern ? 'bg-[#E2D9C8]' : 'bg-white/[0.05]'
          }`}
        >
          <div
            ref={progressBarRef}
            className={`h-full will-change-transform ${
              isVedicModern
                ? isVanmaya
                  ? 'bg-[#8A6529]'
                  : 'bg-[#154734]'
                : isVanmaya
                  ? 'bg-gradient-to-r from-[#F2B84B] via-[#FFE29E] to-[#38D4FF] shadow-[0_0_12px_rgba(242,184,75,0.9)]'
                  : 'bg-gradient-to-r from-[#38D4FF] via-[#A6EEFF] to-[#F2B84B] shadow-[0_0_12px_rgba(56,212,255,0.9)]'
            }`}
            style={{
              transform: 'scaleX(0)',
              transformOrigin: '0% 50%',
            }}
          />
        </div>

        {/* Native Android Material 3 Reader Top App Bar (< sm) */}
        <div className="flex h-[44px] items-center justify-between gap-1 px-1.5 sm:hidden">
          <button
            type="button"
            onClick={handleBack}
            aria-label={t('Back', 'वापस')}
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors active:scale-95 ${
              isVedicModern ? 'text-[#1C1B18] active:bg-black/10' : 'text-[#FFF8EC] active:bg-white/10'
            }`}
          >
            <ArrowLeft className="h-[19px] w-[19px]" />
          </button>

          <div className="min-w-0 flex-1 px-1 text-left">
            <p
              className={`truncate font-display text-[13.5px] font-bold leading-tight ${
                isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF8EC]'
              }`}
            >
              {displayTitle}
            </p>
            <p
              className={`truncate text-[10.5px] leading-tight mt-0.5 ${
                isVedicModern ? 'text-[#5C564D]' : 'text-[#9BA8BE]'
              }`}
            >
              {resolvedEntry.indexLabel || entry.indexLabel}
              {!isShowingSubCollectionHub && activeVerses.length > 0 && hasMultipleSections && selectedSectionKey !== 'all'
                ? ` · ${
                    language === 'hi'
                      ? verseSections.find((s) => s.key === selectedSectionKey)?.labelHi || ''
                      : verseSections.find((s) => s.key === selectedSectionKey)?.labelEn || ''
                  }`
                : !isShowingSubCollectionHub && activeVerses.length > 0
                  ? ` · ${activeVerses.length} ${t('Mantras', 'मन्त्र')}`
                  : ''}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-0.5">
            {onOpenDualLens && (
              <button
                type="button"
                onClick={() => onOpenDualLens(resolvedEntry)}
                aria-label={t('Open Dual-Lens Reader (Vāṇmaya & Science)', 'द्वि-दृष्टि पठन (वाङ्मय व विज्ञान)')}
                title={t('Dual-Lens: Vāṇmaya ↔ Science', 'द्वि-दृष्टि: वाङ्मय ↔ विज्ञान')}
                className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors active:scale-95 ${
                  isVedicModern
                    ? isVanmaya
                      ? 'text-[#154734] active:bg-black/10'
                      : 'text-[#8A6529] active:bg-black/10'
                    : isVanmaya
                      ? 'text-[#82E2FF] active:bg-white/10'
                      : 'text-[#F5C96B] active:bg-white/10'
                }`}
              >
                <Columns2 className="h-[17px] w-[17px]" />
              </button>
            )}

            <button
              type="button"
              onClick={() => setIsImmersiveMode(true)}
              aria-label={t('Distraction-Free Fullscreen', 'पूर्ण स्क्रीन पठन')}
              title={t('Distraction-Free Fullscreen', 'पूर्ण स्क्रीन पठन')}
              className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors active:scale-95 ${
                isVedicModern ? 'text-[#4E4940] active:bg-black/10' : 'text-[#CBD5E1] active:bg-white/10'
              }`}
            >
              <Maximize2 className="h-4 w-4" />
            </button>

            {!isShowingSubCollectionHub && activeVerses.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setMobileIndexTab(hasMultipleSections ? 'sections' : 'verses');
                  setIsMobileIndexSheetOpen(true);
                }}
                aria-label={t('Section & Mantra Index', 'सूक्त व मन्त्र सूची')}
                className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors active:scale-95 ${
                  isVedicModern
                    ? 'text-[#8A6529] active:bg-black/10'
                    : isVanmaya
                      ? 'text-[#F2B84B] active:bg-white/10'
                      : 'text-[#38D4FF] active:bg-white/10'
                }`}
              >
                <List className="h-[17px] w-[17px]" />
              </button>
            )}

            <button
              type="button"
              onClick={() => setIsMobileControlsSheetOpen(true)}
              aria-label={t('Reading Controls & Audio', 'पठन सेटिंग्स व श्रवण पाठ')}
              className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors active:scale-95 ${
                isVedicModern ? 'text-[#1C1B18] active:bg-black/10' : 'text-[#E2E8F0] active:bg-white/10'
              }`}
            >
              <SlidersHorizontal className="h-[17px] w-[17px]" />
            </button>

            <button
              type="button"
              onClick={() => onToggleSave(entry.id, entry.realm)}
              aria-label={isSaved ? t('Remove bookmark', 'बुकमार्क हटाएं') : t('Save entry', 'प्रविष्टि सहेजें')}
              aria-pressed={isSaved}
              className={`flex h-9 w-9 items-center justify-center rounded-full transition-colors active:scale-95 ${
                isVedicModern
                  ? isSaved
                    ? isVanmaya
                      ? 'text-[#8A6529]'
                      : 'text-[#154734]'
                    : 'text-[#4E4940] active:bg-black/10'
                  : isSaved
                    ? isVanmaya
                      ? 'text-[#F2B84B]'
                      : 'text-[#38D4FF]'
                    : 'text-[#B4C0D2] active:bg-white/10'
              }`}
            >
              <Bookmark className="h-[17px] w-[17px]" fill={isSaved ? 'currentColor' : 'none'} />
            </button>
          </div>
        </div>

        {/* Desktop Reader Header (sm:+) */}
        <div className="mx-auto hidden sm:flex h-[52px] max-w-4xl items-center justify-between gap-2 px-6">
          <motion.button
            type="button"
            whileTap={{scale: 0.9}}
            onClick={handleBack}
            aria-label={t('Back to archive', 'संग्रह पर वापस जाएं')}
            className={`inline-flex h-10 px-2.5 shrink-0 items-center justify-center gap-1.5 rounded-xl text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#F2B84B] ${
              isVedicModern
                ? 'text-[#4E4940] hover:bg-[#EFE8DA] hover:text-[#1C1B18]'
                : 'text-[#D9E0EE] hover:bg-white/[0.08] hover:text-[#FFF8EC]'
            }`}
          >
            <ArrowLeft className="h-5 w-5 shrink-0" />
            <span className="whitespace-nowrap">{t('Back', 'वापस')}</span>
          </motion.button>

          <p
            className={`min-w-0 flex-1 truncate text-center font-display text-xl font-bold px-1 ${
              isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF8EC]'
            }`}
          >
            {displayTitle}
          </p>

          <div className="flex items-center gap-2 shrink-0">
            {onOpenDualLens && (
              <button
                type="button"
                onClick={() => onOpenDualLens(resolvedEntry)}
                title={t('Toggle Vāṇmaya & Science Perspectives', 'वाङ्मय व विज्ञान दृष्टिकोण तुलना')}
                className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border px-3 py-1 text-xs font-semibold transition whitespace-nowrap shrink-0 ${
                  isVedicModern
                    ? 'border-[#C9B38C] bg-[#F3EDE0] text-[#154734] hover:bg-[#EAE1CE]'
                    : 'border-[#F2B84B]/35 bg-[#F2B84B]/12 text-[#FFF0C4] hover:border-[#38D4FF]/50 hover:bg-[#38D4FF]/14 hover:text-[#D8F6FF]'
                }`}
              >
                <Columns2 className="h-3.5 w-3.5 shrink-0" />
                <span>{t('Dual-Lens', 'द्वि-दृष्टि')}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setIsImmersiveMode(true)}
              title={t('Distraction-Free Fullscreen Reading', 'पूर्ण स्क्रीन इमर्सिव पठन')}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border px-3 py-1 text-xs font-semibold transition whitespace-nowrap shrink-0 ${
                isVedicModern
                  ? 'border-[#D8CEBC] bg-[#F3EDE0] text-[#1C1B18] hover:bg-[#EAE1CE]'
                  : 'border-white/15 bg-white/[0.05] text-[#E2E8F0] hover:bg-white/[0.12]'
              }`}
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span>{t('Focus Mode', 'पूर्ण स्क्रीन')}</span>
            </button>

            <motion.button
              type="button"
              whileHover={{scale: 1.08}}
              whileTap={{scale: 0.85}}
              onClick={() => onToggleSave(entry.id, entry.realm)}
              aria-label={isSaved ? t('Remove bookmark', 'बुकमार्क हटाएं') : t('Save entry', 'प्रविष्टि सहेजें')}
              aria-pressed={isSaved}
              className={`inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl transition-colors focus-visible:outline-2 focus-visible:outline-[#F2B84B] ${
                isVedicModern
                  ? isSaved
                    ? isVanmaya
                      ? 'bg-[#8A6529] text-[#FBF9F4]'
                      : 'bg-[#154734] text-[#FBF9F4]'
                    : 'text-[#4E4940] hover:bg-[#EFE8DA] hover:text-[#1C1B18]'
                  : isSaved
                    ? isVanmaya
                      ? 'bg-[#F2B84B]/20 text-[#FFE099] shadow-[0_0_14px_rgba(242,184,75,0.3)]'
                      : 'bg-[#38D4FF]/20 text-[#B8F0FF] shadow-[0_0_14px_rgba(56,212,255,0.3)]'
                    : 'text-[#B4C0D2] hover:bg-white/[0.08] hover:text-[#FFF8EC]'
              }`}
            >
              <Bookmark
                className="h-[18px] w-[18px]"
                fill={isSaved ? 'currentColor' : 'none'}
              />
            </motion.button>
          </div>
        </div>
      </header>

      {/* Smooth Scrollable Reading Canvas */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        onClick={handleCanvasTapForImmersive}
        className="reader-scroll-container flex-1 pt-[calc(44px+var(--safe-top))] sm:pt-0"
      >
        {/* Holographic Cyber-Vedic Hero Banner */}
        <div
          className={`relative mx-auto max-w-4xl overflow-hidden sm:mt-6 sm:rounded-3xl sm:border ${
            isVedicModern
              ? isVanmaya
                ? 'sm:border-[#C9B38C] shadow-[0_12px_36px_rgba(28,27,24,0.1)]'
                : 'sm:border-[#B6C7BF] shadow-[0_12px_36px_rgba(28,27,24,0.1)]'
              : isVanmaya
                ? 'sm:border-[#F2B84B]/35'
                : 'sm:border-[#38D4FF]/35'
          }`}
        >
          <CyberVedicFrame
            tone={isVanmaya ? 'gold' : 'cyan'}
            activeTrails={!isVedicModern}
            corners="ornate"
          />

          <div className="relative h-36 w-full overflow-hidden sm:h-64">
            <motion.div
              style={{x: heroX, y: heroY}}
              className="absolute -inset-4 will-change-transform"
            >
              {activeVasisthaChapterMeta?.artVariant && !activeVasisthaChapterMeta.imageUrl ? (
                <VasisthaChapterArt
                  variant={activeVasisthaChapterMeta.artVariant}
                  className="h-full w-full"
                />
              ) : activeMandalaInfo?.artVariant && !activeMandalaInfo.imageUrl ? (
                <RigvedaMandalaArt
                  variant={activeMandalaInfo.artVariant}
                  className="h-full w-full"
                />
              ) : vanmayaResolved?.artVariant && !vanmayaResolved.imageUrl ? (
                <VanmayaTopicArt
                  variant={vanmayaResolved.artVariant}
                  className="h-full w-full"
                />
              ) : (
                <AnimatePresence mode="sync">
                  <motion.div
                    key={
                      activeVasisthaChapterMeta?.imageUrl ||
                      activeMandalaInfo?.imageUrl ||
                      resolvedEntry.imageUrl ||
                      entry.imageUrl
                    }
                    initial={{opacity: 0}}
                    animate={{opacity: 1}}
                    exit={{opacity: 0}}
                    transition={{duration: 0.55, ease: 'easeOut'}}
                    className="absolute inset-0 h-full w-full"
                  >
                    <ResilientImage
                      src={
                        activeVasisthaChapterMeta?.imageUrl ||
                        activeMandalaInfo?.imageUrl ||
                        resolvedEntry.imageUrl ||
                        entry.imageUrl
                      }
                      alt={
                        activeVasisthaChapterMeta?.imageAlt ||
                        activeMandalaInfo?.imageAlt ||
                        resolvedEntry.imageAlt ||
                        entry.imageAlt
                      }
                      objectPosition={resolvedEntry.imageFocus || entry.imageFocus || 'center'}
                      fallbackTitle={resolvedEntry.title || entry.title}
                      priority
                      className={`h-full w-full object-cover ${isVedicModern ? '' : 'animate-camera-drift'}`}
                    />
                  </motion.div>
                </AnimatePresence>
              )}
            </motion.div>

            {/* Tactile Substrate Layer (Bhojpatra, Tamrapatra, Ashma, or Quantum Matrix) */}
            {!isVedicModern && <SubstrateLayer entry={resolvedEntry} />}

            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background: isVedicModern
                  ? 'linear-gradient(180deg, rgba(28, 27, 24, 0.08) 0%, rgba(28, 27, 24, 0.54) 60%, rgba(24, 22, 18, 0.88) 100%)'
                  : isVanmaya
                    ? 'linear-gradient(180deg, rgba(16, 11, 5, 0.10) 0%, rgba(10, 8, 6, 0.56) 64%, #05070D 100%)'
                    : 'linear-gradient(180deg, rgba(5, 13, 25, 0.10) 0%, rgba(6, 10, 18, 0.56) 64%, #05070D 100%)',
              }}
            />

            {/* Floating Rotating Mandala Crest in Banner Corner with Subtle Counter-Parallax */}
            <motion.div
              style={{x: foregroundX, y: foregroundY}}
              className="pointer-events-none absolute top-3.5 right-3.5 opacity-80 will-change-transform sm:top-5 sm:right-5"
            >
              <SacredMandalaCrest
                size="sm"
                tone={isVanmaya ? 'gold' : 'cyan'}
              />
            </motion.div>

            <div className="absolute inset-x-0 bottom-0 px-4 pb-3 sm:px-8 sm:pb-6">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] sm:text-xs text-[#CBD4E5]">
                <span
                  className={`inline-flex items-center gap-1.5 font-mono tabular-nums font-semibold ${
                    isVanmaya ? 'text-[#F7D184]' : 'text-[#82E2FF]'
                  }`}
                >
                  {isVanmaya ? (
                    <BookOpen className="h-3.5 w-3.5 shrink-0" />
                  ) : (
                    <Atom className="h-3.5 w-3.5 shrink-0" />
                  )}
                  <span>
                    {isVanmaya ? t('Vāṇmaya', 'वाङ्मय') : t('Science', 'विज्ञान')} · {resolvedEntry.indexLabel || entry.indexLabel}
                  </span>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {language === 'hi' && (resolvedEntry.categoryLabelHi || entry.categoryLabelHi)
                    ? resolvedEntry.categoryLabelHi || entry.categoryLabelHi
                    : resolvedEntry.categoryLabel || entry.categoryLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{resolvedEntry.readTime || entry.readTime}</span>
              </div>

              <h1 className="mt-1 sm:mt-1.5 font-display text-[21px] leading-tight font-bold text-[#FFF8EC] text-balance sm:text-4xl">
                {displayTitle}
              </h1>
              {displaySubtitle ? (
                <p className="mt-0.5 sm:mt-1 line-clamp-1 text-[11.5px] text-[#D5DFEE] sm:text-sm">
                  {displaySubtitle}
                </p>
              ) : null}
            </div>
          </div>
        </div>

        {/* Pure Realm Reading Body */}
        <div
          ref={readerContentRef}
          className={`mx-auto max-w-3xl px-3.5 pt-3.5 sm:px-8 sm:pt-7 ${
            isShowingSubCollectionHub
              ? 'pb-10 sm:pb-16'
              : 'pb-[calc(5rem+env(safe-area-inset-bottom,0px))] sm:pb-16'
          }`}
        >
          {/* Mobile Voice Error Banner (inline only if audio error happens) */}
          {voiceError && (
            <div
              className={`mb-4 flex sm:hidden flex-wrap items-center justify-between gap-2 rounded-2xl border px-3.5 py-2 text-xs ${
                isVedicModern
                  ? 'border-[#C9B38C] bg-[#F3EDE0] text-[#7A561F]'
                  : 'border-amber-400/25 bg-amber-500/10 text-amber-200'
              }`}
            >
              <span className="min-w-0 flex-1">{voiceError}</span>
              {canRetryWithDevice && (
                <button
                  type="button"
                  onClick={playWithDeviceVoice}
                  className={`shrink-0 rounded-lg border px-2.5 py-1 font-semibold ${
                    isVedicModern
                      ? 'border-[#8A6529]/45 bg-[#FBF9F4] text-[#8A6529]'
                      : 'border-amber-300/35 bg-amber-400/15 text-amber-100'
                  }`}
                >
                  {t('Use Device Voice', 'डिवाइस वाणी चलाएँ')}
                </button>
              )}
            </div>
          )}

          {/* Unified Reading Chamber Toolbar (Desktop sm:+) — Mobile uses Sliders Bottom Sheet + Thumb Dock */}
          <div
            className={`hidden sm:block mb-6 rounded-2xl border px-4 py-2.5 ${
              isVedicModern
                ? isVanmaya
                  ? 'border-[#C9B38C] bg-[#FBF9F4] shadow-xs'
                  : 'border-[#C9D8D1] bg-[#FBF9F4] shadow-xs'
                : isVanmaya
                  ? 'border-[#F2B84B]/22 bg-[#0E0B07]/90'
                  : 'border-[#38D4FF]/22 bg-[#07101C]/90'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Languages
                  className={`h-4 w-4 shrink-0 ${
                    isVedicModern
                      ? isVanmaya
                        ? 'text-[#8A6529]'
                        : 'text-[#154734]'
                      : isVanmaya
                        ? 'text-[#F2B84B]'
                        : 'text-[#38D4FF]'
                  }`}
                />
                <div
                  className={`flex items-center gap-0.5 rounded-xl border p-0.5 text-xs font-semibold ${
                    isVedicModern
                      ? 'border-[#D8CEBC] bg-[#F3EDE0]'
                      : 'border-white/[0.1] bg-white/[0.03]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setLanguage('hi')}
                    className={`min-h-[32px] whitespace-nowrap rounded-lg px-2.5 py-0.5 font-devanagari transition-colors ${
                      language === 'hi'
                        ? isVedicModern
                          ? isVanmaya
                            ? 'bg-[#8A6529] font-bold text-[#FBF9F4]'
                            : 'bg-[#154734] font-bold text-[#FBF9F4]'
                          : isVanmaya
                            ? 'bg-[#F2B84B] font-bold text-[#140D04]'
                            : 'bg-[#38D4FF] font-bold text-[#04101C]'
                        : isVedicModern
                          ? 'text-[#4E4940] hover:text-[#1C1B18]'
                          : 'text-[#CBD5E1] hover:text-white'
                    }`}
                  >
                    हिन्दी
                  </button>
                  <button
                    type="button"
                    onClick={() => setLanguage('en')}
                    className={`min-h-[32px] whitespace-nowrap rounded-lg px-2.5 py-0.5 transition-colors ${
                      language === 'en'
                        ? isVedicModern
                          ? isVanmaya
                            ? 'bg-[#8A6529] font-bold text-[#FBF9F4]'
                            : 'bg-[#154734] font-bold text-[#FBF9F4]'
                          : isVanmaya
                            ? 'bg-[#F2B84B] font-bold text-[#140D04]'
                            : 'bg-[#38D4FF] font-bold text-[#04101C]'
                        : isVedicModern
                          ? 'text-[#4E4940] hover:text-[#1C1B18]'
                          : 'text-[#CBD5E1] hover:text-white'
                    }`}
                  >
                    English
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {isVanmaya ? (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <div
                      role="group"
                      aria-label={t('Mantra reading layout', 'मन्त्र पठन विन्यास')}
                      className={`flex items-center rounded-xl border p-0.5 text-[11px] font-semibold ${
                        isVedicModern
                          ? 'border-[#D8CEBC] bg-[#F3EDE0]'
                          : 'border-white/[0.1] bg-white/[0.03]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setMantraLayoutMode('pada')}
                        aria-pressed={mantraLayoutMode === 'pada'}
                        title={t(
                          'Line-by-line / Pāda-by-Pāda with adjacent literal arth',
                          'पाद-दर-पाद संस्कृत एवं संलग्न शाब्दिक अर्थ'
                        )}
                        className={`min-h-[28px] whitespace-nowrap rounded-lg px-2.5 py-0.5 transition-colors focus-visible:outline-2 focus-visible:outline-[#F2B84B] ${
                          mantraLayoutMode === 'pada'
                            ? isVedicModern
                              ? 'bg-[#8A6529] font-bold text-[#FBF9F4]'
                              : 'bg-[#F2B84B] font-bold text-[#140D04]'
                            : isVedicModern
                              ? 'text-[#4E4940] hover:text-[#1C1B18]'
                              : 'text-[#CBD5E1] hover:text-white'
                        }`}
                      >
                        {t('Pāda-Arth', 'पाद-अर्थ')}
                      </button>
                      <button
                        type="button"
                        onClick={() => setMantraLayoutMode('continuous')}
                        aria-pressed={mantraLayoutMode === 'continuous'}
                        title={t(
                          'Full mantra with complete meaning below',
                          'सम्पूर्ण मन्त्र एवं भावार्थ'
                        )}
                        className={`min-h-[28px] whitespace-nowrap rounded-lg px-2.5 py-0.5 transition-colors focus-visible:outline-2 focus-visible:outline-[#F2B84B] ${
                          mantraLayoutMode === 'continuous'
                            ? isVedicModern
                              ? 'bg-[#8A6529] font-bold text-[#FBF9F4]'
                              : 'bg-[#F2B84B] font-bold text-[#140D04]'
                            : isVedicModern
                              ? 'text-[#4E4940] hover:text-[#1C1B18]'
                              : 'text-[#CBD5E1] hover:text-white'
                        }`}
                      >
                        {t('Full', 'सम्पूर्ण')}
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowTranslit((prev) => !prev)}
                      aria-pressed={showTranslit}
                      title={t('Toggle Roman transliteration (IAST)', 'रोमन लिप्यन्तरण (IAST) दिखाएँ / छुपाएँ')}
                      className={`min-h-[32px] whitespace-nowrap rounded-xl border px-2.5 py-0.5 text-[11px] font-semibold transition-colors ${
                        showTranslit
                          ? isVedicModern
                            ? 'border-[#8A6529]/55 bg-[#EFE3CC] text-[#7A561F]'
                            : 'border-[#F2B84B]/40 bg-[#F2B84B]/15 text-[#FFE39F]'
                          : isVedicModern
                            ? 'border-[#D8CEBC] bg-[#F3EDE0] text-[#5C564D] hover:text-[#1C1B18]'
                            : 'border-white/[0.1] bg-white/[0.03] text-[#9DA8BC] hover:text-white'
                      }`}
                    >
                      {t('IAST', 'रोमन लिपि')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowPadacheda((prev) => !prev)}
                      aria-pressed={showPadacheda}
                      aria-label={t(
                        'Toggle Padacheda (word-by-word separation & etymology)',
                        'पदच्छेद (शब्द-विभाग एवं व्युत्पत्ति) दिखाएँ / छुपाएँ'
                      )}
                      title={t(
                        'Toggle Padacheda (word-by-word separation & etymology)',
                        'पदच्छेद (शब्द-विभाग एवं व्युत्पत्ति) दिखाएँ / छुपाएँ'
                      )}
                      className={`min-h-[32px] whitespace-nowrap rounded-xl border px-2.5 py-0.5 text-[11px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#F2B84B] ${
                        showPadacheda
                          ? isVedicModern
                            ? 'border-[#8A6529]/55 bg-[#EFE3CC] text-[#7A561F]'
                            : 'border-[#F2B84B]/45 bg-[#F2B84B]/18 text-[#FFE39F]'
                          : isVedicModern
                            ? 'border-[#D8CEBC] bg-[#F3EDE0] text-[#5C564D] hover:text-[#1C1B18]'
                            : 'border-white/[0.1] bg-white/[0.03] text-[#9DA8BC] hover:text-white'
                      }`}
                    >
                      {t('Padacheda', 'पदच्छेद')}
                    </button>
                    {hasSvaraAccents && (
                      <button
                        type="button"
                        onClick={() => setShowSvaras((prev) => !prev)}
                        aria-pressed={showSvaras}
                        aria-label={t(
                          'Toggle Vedic Svara pitch highlighting (Udātta, Anudātta, Svarita)',
                          'वैदिक स्वर चिह्नांकन (उदात्त, अनुदात्त, स्वरित) दिखाएँ / छुपाएँ'
                        )}
                        title={t(
                          'Toggle Vedic Svara pitch highlighting (Udātta, Anudātta, Svarita)',
                          'वैदिक स्वर चिह्नांकन (उदात्त, अनुदात्त, स्वरित) दिखाएँ / छुपाएँ'
                        )}
                        className={`min-h-[32px] whitespace-nowrap rounded-xl border px-2.5 py-0.5 text-[11px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#F2B84B] ${
                          showSvaras
                            ? isVedicModern
                              ? 'border-[#8A6529]/55 bg-[#EFE3CC] text-[#7A561F]'
                              : 'border-[#F2B84B]/45 bg-[#F2B84B]/18 text-[#FFE39F]'
                            : isVedicModern
                              ? 'border-[#D8CEBC] bg-[#F3EDE0] text-[#5C564D] hover:text-[#1C1B18]'
                              : 'border-white/[0.1] bg-white/[0.03] text-[#9DA8BC] hover:text-white'
                        }`}
                      >
                        {t('Svaras', 'स्वर')}
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setIsAutoGlossaryActive((prev) => !prev)}
                      aria-pressed={isAutoGlossaryActive}
                      title={t('Toggle Auto-Glossary pop-up definitions', 'ऑटो-ग्लोसरी पॉप-अप सक्रिय / निष्क्रिय करें')}
                      className={`min-h-[32px] flex items-center gap-1.5 whitespace-nowrap rounded-xl border px-2.5 py-0.5 text-[11px] font-semibold transition-all ${
                        isAutoGlossaryActive
                          ? isVedicModern
                            ? 'border-[#154734]/45 bg-[#E6EFEA] text-[#154734]'
                            : 'border-cyan-400/50 bg-cyan-400/18 text-cyan-200 shadow-sm shadow-cyan-500/20'
                          : isVedicModern
                            ? 'border-[#D8CEBC] bg-[#F3EDE0] text-[#5C564D] hover:text-[#1C1B18]'
                            : 'border-white/[0.1] bg-white/[0.03] text-[#9DA8BC] hover:text-white'
                      }`}
                    >
                      <BookOpen
                        className={`h-3.5 w-3.5 ${
                          isVedicModern ? 'text-[#154734]' : 'text-cyan-400'
                        }`}
                      />
                      <span>{t('Auto-Glossary', 'ऑटो-ग्लोसरी')}</span>
                      {isAutoGlossaryActive && (
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isVedicModern ? 'bg-[#154734]' : 'bg-cyan-400 animate-pulse'
                          }`}
                        />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsFullGlossaryOpen(true)}
                      title={t('Browse All Scientific Terms (45+)', 'समग्र शब्दावली सूची (४५+)')}
                      className={`min-h-[32px] flex items-center gap-1 rounded-xl border px-2.5 py-0.5 text-[11px] font-semibold transition-colors ${
                        isVedicModern
                          ? 'border-[#D8CEBC] bg-[#F3EDE0] text-[#4E4940] hover:border-[#154734]/45 hover:text-[#154734]'
                          : 'border-white/[0.1] bg-white/[0.03] text-[#A5B4CB] hover:border-cyan-400/40 hover:text-cyan-200'
                      }`}
                    >
                      <Search className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">{t('Terms', 'शब्दावली')}</span>
                    </button>
                  </div>
                )}

                <div
                  className={`flex items-center gap-0.5 rounded-xl border p-0.5 text-xs font-semibold ${
                    isVedicModern
                      ? 'border-[#D8CEBC] bg-[#F3EDE0]'
                      : 'border-white/[0.1] bg-white/[0.03]'
                  }`}
                >
                  {(['normal', 'large', 'xlarge'] as const).map((sz, i) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setChamberFontSize(sz)}
                      aria-label={
                        i === 0
                          ? t('Normal font size', 'सामान्य अक्षर आकार')
                          : i === 1
                            ? t('Large font size', 'बड़ा अक्षर आकार')
                            : t('Extra large font size', 'सबसे बड़ा अक्षर आकार')
                      }
                      className={`min-h-[32px] rounded-lg px-2.5 py-0.5 transition-colors ${
                        chamberFontSize === sz
                          ? isVedicModern
                            ? isVanmaya
                              ? 'bg-[#8A6529] font-bold text-[#FBF9F4]'
                              : 'bg-[#154734] font-bold text-[#FBF9F4]'
                            : isVanmaya
                              ? 'bg-[#F2B84B] font-bold text-[#140D04]'
                              : 'bg-[#38D4FF] font-bold text-[#04101C]'
                          : isVedicModern
                            ? 'text-[#4E4940] hover:text-[#1C1B18]'
                            : 'text-[#CBD5E1] hover:text-white'
                      }`}
                    >
                      {i === 0 ? 'A' : i === 1 ? 'A+' : 'A++'}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={toggleLowGlare}
                  aria-pressed={isLowGlare}
                  title={t('Toggle Low-Glare Warm Eye-Comfort Mode', 'नेत्र-सुकून (लो-ग्लेयर) पठन रूप')}
                  className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-xl border px-2.5 py-0.5 text-[11px] font-semibold transition-colors ${
                    isLowGlare
                      ? isVedicModern
                        ? 'border-[#8A6529] bg-[#8A6529] text-[#FBF9F4]'
                        : 'border-[#F2B84B]/55 bg-[#F2B84B]/20 text-[#FFE39F]'
                      : isVedicModern
                        ? 'border-[#D8CEBC] bg-[#F3EDE0] text-[#5C564D] hover:text-[#1C1B18]'
                        : 'border-white/[0.1] bg-white/[0.03] text-[#9DA8BC] hover:text-white'
                  }`}
                >
                  <Eye className="h-3.5 w-3.5 shrink-0" />
                  <span className="hidden lg:inline">{t('Low-Glare', 'मृदु दृष्टि')}</span>
                </button>
              </div>
            </div>

            {/* Integrated Compact Audio Recitation Controls */}
            {isSupported && (
              <div
                className={`mt-2.5 space-y-2 border-t pt-2.5 ${
                  isVedicModern ? 'border-[#E2D9C8]' : 'border-white/[0.08]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleToggleTts}
                      aria-label={
                        isLoading
                          ? t('Preparing scholar voice', 'विद्वान् वाणी तैयार हो रही है')
                          : isPlaying
                            ? t('Pause narration', 'वाचन रोकें')
                            : t('Start audio narration', 'ऑडियो वाचन शुरू करें')
                      }
                      className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl px-3 text-xs font-semibold transition-colors ${
                        isPlaying || isLoading
                          ? isVedicModern
                            ? isVanmaya
                              ? 'bg-[#8A6529] text-[#FBF9F4]'
                              : 'bg-[#154734] text-[#FBF9F4]'
                            : isVanmaya
                              ? 'bg-[#F2B84B] text-[#120B02]'
                              : 'bg-[#38D4FF] text-[#05121F]'
                          : isVedicModern
                            ? isVanmaya
                              ? 'border border-[#C9B38C] bg-[#F3EDE0] text-[#8A6529] hover:bg-[#EAE1CE]'
                              : 'border border-[#B6C7BF] bg-[#E8F0EC] text-[#154734] hover:bg-[#DCE8E2]'
                            : isVanmaya
                              ? 'border border-[#F2B84B]/35 bg-[#F2B84B]/12 text-[#FFE29E] hover:bg-[#F2B84B]/22'
                              : 'border border-[#38D4FF]/35 bg-[#38D4FF]/12 text-[#C8F2FF] hover:bg-[#38D4FF]/22'
                      }`}
                    >
                      {isLoading ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : isPlaying ? (
                        <Pause className="h-3.5 w-3.5" />
                      ) : (
                        <Play className="h-3.5 w-3.5" />
                      )}
                      <span className="whitespace-nowrap">
                        {isLoading
                          ? t('Preparing...', 'तैयार हो रहा है...')
                          : isPlaying
                            ? t('Pause', 'रोकें')
                            : isPaused
                              ? t('Resume', 'जारी रखें')
                              : t('Listen', 'श्रवण पाठ')}
                      </span>
                    </button>

                    <span
                      className={`truncate text-xs ${
                        isVedicModern ? 'text-[#5C564D]' : 'text-[#B8AF9F]'
                      }`}
                    >
                      {isLoading
                        ? t('Preparing calm Acharya voice...', 'गम्भीर एवं शान्त विद्वान् वाणी तैयार हो रही है...')
                        : isPlaying
                          ? voiceMode === 'device'
                            ? t('Calm Device Voice · Offline Scholar', 'शान्त ऑफ़लाइन विद्वान् वाणी...')
                            : isVanmaya
                              ? t('Acharya Voice · Calm & Grave Recitation', 'गम्भीर एवं शान्त आचार्य वाणी में पाठ...')
                              : t('Scholar Voice · Measured Composed Narration', 'गम्भीर एवं शान्त विद्वान् वाणी...')
                          : isVanmaya
                            ? t('Acharya Scholar Voice · Deep Calm Recitation', 'गम्भीर एवं शान्त आचार्य वाणी · मन्त्र व अर्थ')
                            : t('Scholar Baritone · Calm Measured Narration', 'गम्भीर एवं शान्त विद्वान् वाणी')}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    {activeVerses.length > 1 && (
                      <button
                        type="button"
                        onClick={toggleAutoPlayNextMantra}
                        aria-pressed={autoPlayNextMantra}
                        title={t(
                          'Continuously chant next mantra automatically',
                          'मन्त्र समाप्त होने पर अगला मन्त्र स्वतः प्रारम्भ करें',
                        )}
                        className={`inline-flex h-8 items-center gap-1 rounded-lg border px-2 text-[11px] font-semibold transition-colors ${
                          autoPlayNextMantra
                            ? isVedicModern
                              ? 'border-[#8A6529]/55 bg-[#EFE3CC] text-[#7A561F]'
                              : 'border-[#F2B84B]/45 bg-[#F2B84B]/18 text-[#FFE39F]'
                            : isVedicModern
                              ? 'border-[#D8CEBC] bg-[#F3EDE0] text-[#5C564D]'
                              : 'border-white/[0.1] bg-black/30 text-[#9DA8BC]'
                        }`}
                      >
                        <Repeat className="h-3 w-3 shrink-0" />
                        <span>{t('Auto-Next', 'निरन्तर')}</span>
                      </button>
                    )}

                    <div
                      className={`flex items-center rounded-lg border p-0.5 text-[11px] font-mono tabular-nums ${
                        isVedicModern
                          ? 'border-[#D8CEBC] bg-[#F3EDE0]'
                          : 'border-white/[0.1] bg-black/30'
                      }`}
                    >
                      {([0.8, 1.0, 1.2] as const).map((spd) => (
                        <button
                          key={spd}
                          type="button"
                          onClick={() => setSpeed(spd)}
                          className={`rounded px-2 py-0.5 transition-colors ${
                            speed === spd
                              ? isVedicModern
                                ? isVanmaya
                                  ? 'bg-[#8A6529] font-bold text-[#FBF9F4]'
                                  : 'bg-[#154734] font-bold text-[#FBF9F4]'
                                : isVanmaya
                                  ? 'bg-[#F2B84B] font-bold text-[#140E05]'
                                  : 'bg-[#38D4FF] font-bold text-[#04101C]'
                              : isVedicModern
                                ? 'text-[#5C564D] hover:text-[#1C1B18]'
                                : 'text-[#A09580] hover:text-[#FFE29E]'
                          }`}
                        >
                          {spd}x
                        </button>
                      ))}
                    </div>

                    {(isLoading || isPlaying || isPaused) && (
                      <button
                        type="button"
                        onClick={stop}
                        title={t('Stop Recitation', 'वाचन रोकें')}
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${
                          isVedicModern
                            ? 'border-red-600/35 bg-red-50 text-red-700 hover:bg-red-100'
                            : 'border-red-400/30 text-red-300 hover:bg-red-500/15'
                        }`}
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {voiceError && (
                  <div
                    className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3 py-1.5 text-[11px] ${
                      isVedicModern
                        ? 'border-[#C9B38C] bg-[#F3EDE0] text-[#7A561F]'
                        : 'border-amber-400/25 bg-amber-500/10 text-amber-200'
                    }`}
                  >
                    <span className="min-w-0 flex-1">{voiceError}</span>
                    {canRetryWithDevice && (
                      <button
                        type="button"
                        onClick={playWithDeviceVoice}
                        className={`shrink-0 rounded-lg border px-2.5 py-1 font-semibold ${
                          isVedicModern
                            ? 'border-[#8A6529]/45 bg-[#FBF9F4] text-[#8A6529] hover:bg-[#EFE8DA]'
                            : 'border-amber-300/35 bg-amber-400/15 text-amber-100 hover:bg-amber-400/25'
                        }`}
                      >
                        {t('Use Device Voice', 'डिवाइस वाणी चलाएँ')}
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {entry.realm === 'vanmaya' ? (
            <motion.article
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
              className="space-y-6"
            >
              {/* Quiet Unboxed Archival Metadata & Source Line */}
              <div
                className={`space-y-2 border-b pb-4 ${
                  isVedicModern ? 'border-[#E2D9C8]' : 'border-white/[0.08]'
                }`}
              >
                <div
                  className={`flex flex-wrap items-center justify-between gap-2 text-xs ${
                    isVedicModern ? 'text-[#5C564D]' : 'text-[#DFC48C]'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span>
                      {language === 'hi'
                        ? vanmayaResolved?.traditionHi || vanmayaEntry?.traditionHi
                        : vanmayaResolved?.tradition || vanmayaEntry?.tradition}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {language === 'hi'
                        ? vanmayaResolved?.granthHi || vanmayaEntry?.granthHi
                        : vanmayaResolved?.granth || vanmayaEntry?.granth}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{vanmayaResolved?.era || vanmayaEntry?.era}</span>
                  </div>
                  {(activeVerses.length > 0 ||
                      vanmayaResolved?.verseCount ||
                      vanmayaEntry?.verseCount) && (
                    <span
                      className={`font-mono text-xs tabular-nums font-semibold ${
                        isVedicModern ? 'text-[#8A6529]' : 'text-[#F5D28A]'
                      }`}
                    >
                      {isBhagavadGitaActive
                        ? t(
                            `18 Adhyāyas · ${activeVerses.length || 700} Ślokas`,
                            `१८ अध्याय · ${activeVerses.length || 700} श्लोक`
                          )
                        : isVasisthaGitaActive
                          ? activeVasisthaChapterMeta
                            ? t(
                                `Adhyāya ${activeVasisthaChapterMeta.chapterNumber} · ${activeVerses.length || activeVasisthaChapterMeta.verseCount} Ślokas`,
                                `अध्याय ${activeVasisthaChapterMeta.chapterNumber} · ${activeVerses.length || activeVasisthaChapterMeta.verseCount} श्लोक`
                              )
                            : t(
                                `10 Adhyāyas · ${activeVerses.length || 266} Ślokas`,
                                `१० अध्याय · ${activeVerses.length || 266} श्लोक`
                              )
                          : isLargeSectionCollection
                            ? t(
                                `${verseSections.length} Sūktas · ${activeVerses.length} Mantras`,
                                `${verseSections.length} सूक्त · ${activeVerses.length} मन्त्र`
                              )
                            : t(
                                `${
                                  activeVerses.length ||
                                  vanmayaResolved?.verseCount ||
                                  vanmayaEntry?.verseCount
                                } Mantras`,
                                `${
                                  activeVerses.length ||
                                  vanmayaResolved?.verseCount ||
                                  vanmayaEntry?.verseCount
                                } मन्त्र`
                              )}
                    </span>
                  )}
                </div>

                {(vanmayaResolved?.verifiedSource || vanmayaEntry?.verifiedSource) && (
                  <p
                    className={`flex items-start gap-1.5 font-devanagari text-xs leading-relaxed ${
                      isVedicModern ? 'text-[#2D4F3E]' : 'text-[#9DBBA8]'
                    }`}
                  >
                    <ShieldCheck
                      className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                        isVedicModern ? 'text-[#154734]' : 'text-emerald-400/85'
                      }`}
                    />
                    <span>
                      <strong
                        className={`font-semibold ${
                          isVedicModern ? 'text-[#154734]' : 'text-emerald-300/90'
                        }`}
                      >
                        {t('Verified Source: ', 'प्रामाणिक स्रोत: ')}
                      </strong>
                      {language === 'hi'
                        ? vanmayaResolved?.verifiedSourceHi || vanmayaEntry?.verifiedSourceHi
                        : vanmayaResolved?.verifiedSource || vanmayaEntry?.verifiedSource}
                    </span>
                  </p>
                )}
              </div>

              {/* Complete 108 Upaniṣads Explorer Grid */}
              {isUpanishadsComplete && selectedUpanishadId === null ? (
                <div className="space-y-6 py-2">
                  <div className="text-center">
                    <h2 className={hubHeadingCls}>
                      {t('Complete Upaniṣads — All 108 Canonical Texts', 'सम्पूर्ण उपनिषद् संग्रह — १०८ प्रामाणिक ग्रन्थ')}
                    </h2>
                    <p className={hubSubtitleCls}>
                      {t(
                        'Select any principal Upaniṣad to explore all its mantras, peace chants, and verified Hindi translations.',
                        'किसी भी मुख्य उपनिषद् का चयन करें और उसके सभी मन्त्रों, शान्तिपाठ व प्रामाणिक हिन्दी अर्थ का अध्ययन करें।'
                      )}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <AnimatePresence mode="popLayout">
                      {UPANISHAD_ENTRIES.map((upan) => (
                        <motion.button
                          key={upan.id}
                          type="button"
                          initial={{opacity: 0, y: 14}}
                          animate={{opacity: 1, y: 0}}
                          exit={{opacity: 0, y: -18, scale: 0.95}}
                          whileHover={{scale: 1.035, y: -5}}
                          whileTap={{scale: 0.97}}
                          transition={{duration: 0.28, ease: [0.22, 1, 0.36, 1]}}
                          onClick={() => setSelectedUpanishadId(upan.id)}
                          className={hubCardCls}
                        >
                          <CyberVedicFrame tone="gold" activeTrails={false} />
                          <div className={hubImgWrapCls}>
                            {upan.artVariant && !upan.imageUrl ? (
                              <VanmayaTopicArt
                                variant={upan.artVariant}
                                className="h-full w-full"
                              />
                            ) : (
                              <ResilientImage
                                src={upan.imageUrl}
                                alt={upan.imageAlt}
                                objectPosition={upan.imageFocus || 'center'}
                                fallbackTitle={upan.title}
                                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                              />
                            )}
                            <div
                              aria-hidden="true"
                              className={hubImgScrimCls}
                            />
                            <div className="absolute top-2 left-2 sm:top-3 sm:left-3 flex items-center gap-2">
                              <span className={hubIdxBadgeCls}>
                                {upan.indexLabel}
                              </span>
                              <span className={hubTimeBadgeCls}>
                                {upan.readTime}
                              </span>
                            </div>
                          </div>

                          <div className="relative z-10 p-3.5 sm:p-5 flex flex-col flex-1 min-w-0 justify-center">
                            <div className="flex items-center gap-1.5 mb-0.5 sm:hidden">
                              <span className="font-mono text-[10px] font-bold text-[#F2B84B]">{upan.indexLabel}</span>
                              <span className="text-[10px] opacity-60">· {upan.readTime}</span>
                            </div>
                            <h3 className={hubCardTitleCls}>
                              {language === 'hi' ? upan.titleHi : upan.title}
                            </h3>
                            <p className={hubCardTradCls}>
                              {language === 'hi' ? upan.traditionHi : upan.tradition}
                            </p>
                            <p className={hubCardSubCls}>
                              {language === 'hi' ? upan.subtitleHi : upan.subtitle}
                            </p>
                          </div>
                        </motion.button>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              ) : isRigvedaSamhita && selectedMandalaNum === null ? (
                <div className="space-y-6 py-2">
                  <div className="text-center">
                    <h2 className={hubHeadingCls}>
                      {t('Ṛgveda Saṁhitā — The Ten Mandalas (1–10)', 'ऋग्वेद संहिता — दसों मण्डल (मण्डल १ से १०)')}
                    </h2>
                    <p className={hubSubtitleCls}>
                      {t(
                        'Select any Mandala to explore all its Sūktas and verified Mantras with Sanskrit Svaras and Chaukhamba Hindi translations.',
                        'किसी भी मण्डल का चयन करें और उसके सभी सूक्तों, सस्वर मन्त्रों व प्रामाणिक चौखम्बा हिन्दी अर्थ का अध्ययन करें।'
                      )}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <AnimatePresence mode="popLayout">
                      {RIGVEDA_MANDALAS.map((m) => (
                        <motion.button
                          key={m.mandalaNumber}
                          type="button"
                          initial={{opacity: 0, y: 14}}
                          animate={{opacity: 1, y: 0}}
                          exit={{opacity: 0, y: -18, scale: 0.95}}
                          whileHover={{scale: 1.035, y: -5}}
                          whileTap={{scale: 0.97}}
                          transition={{duration: 0.28, ease: [0.22, 1, 0.36, 1]}}
                          onClick={() => {
                            setSelectedMandalaNum(m.mandalaNumber);
                            scrollRef.current?.scrollTo({top: 0, behavior: 'smooth'});
                          }}
                          className={hubCardCls}
                        >
                          <CyberVedicFrame tone="gold" activeTrails={false} />
                          <div className={hubImgWrapCls}>
                            {m.imageUrl ? (
                              <ResilientImage
                                src={m.imageUrl}
                                alt={m.imageAlt}
                                objectPosition="center"
                                fallbackTitle={m.titleEn}
                                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                              />
                            ) : (
                              <RigvedaMandalaArt
                                variant={m.artVariant || 'nasadiya-hiranyagarbha'}
                                className="h-full w-full"
                              />
                            )}
                            <div
                              aria-hidden="true"
                              className={hubImgScrimCls}
                            />
                            <div className="absolute top-2 left-2 sm:top-3 sm:left-3 flex items-center gap-2">
                              <span className={hubIdxBadgeCls}>
                                M·{String(m.mandalaNumber).padStart(2, '0')}
                              </span>
                              <span className={hubTimeBadgeCls}>
                                {m.suktaCount} Sūktas · {m.mantraCount} Mantras
                              </span>
                            </div>
                          </div>

                          <div className="relative z-10 p-3.5 sm:p-5 flex flex-col flex-1 min-w-0 justify-center">
                            <h3 className={hubCardTitleCls}>
                              {language === 'hi' ? m.titleHi : m.titleEn}
                            </h3>
                            <p className={hubCardTradCls}>
                              {language === 'hi' ? m.rishiTraditionHi : m.rishiTraditionEn}
                            </p>
                            <p className={hubCardSubCls}>
                              {language === 'hi' ? m.descriptionHi : m.descriptionEn}
                            </p>
                          </div>
                        </motion.button>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              ) : isAtharvavedaGroup && selectedAtharvaSamhita === null ? (
                <div className="space-y-6 py-2">
                  {isVedasComplete && selectedVedasSubId !== null && (
                    <button
                      type="button"
                      onClick={() => setSelectedVedasSubId(null)}
                      className={hubBackBtnCls}
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span>{t('← Back to 4 Vedas', '← चतुर्वेद पर वापस जाएँ')}</span>
                    </button>
                  )}

                  <div className="text-center">
                    <h2 className={hubHeadingCls}>
                      {t(
                        'Atharvaveda Saṁhitā — Both Surviving Recensions',
                        'अथर्ववेद संहिता — दोनों जीवित संहिताएँ'
                      )}
                    </h2>
                    <p className={hubSubtitleCls}>
                      {t(
                        'Select Śaunaka Saṁhitā (5,932 Mantras) or Paippalāda Saṁhitā (7,690 Mantras) to browse all 20 Kāṇḍas, Padapāṭha, and verified translations.',
                        'अथर्ववेद की दोनों जीवित २०-काण्डीय शाखाओं—शौनक संहिता (५,९३२ मन्त्र) एवं पैप्पलाद संहिता (७,६९० मन्त्र)—में से किसी एक का चयन करें।'
                      )}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <AnimatePresence mode="popLayout">
                      {ATHARVAVEDA_SAMHITA_ENTRIES.map((samhita) => {
                        const samhitaKey =
                          samhita.id === ATHARVAVEDA_PAIPPALADA_SAMHITA_ID
                            ? 'paippalada'
                            : 'shaunaka';
                        return (
                          <motion.button
                            key={samhita.id}
                            type="button"
                            initial={{opacity: 0, y: 14}}
                            animate={{opacity: 1, y: 0}}
                            exit={{opacity: 0, y: -18, scale: 0.95}}
                            whileHover={{scale: 1.035, y: -5}}
                            whileTap={{scale: 0.97}}
                            transition={{duration: 0.28, ease: [0.22, 1, 0.36, 1]}}
                            onClick={() => {
                              setSelectedAtharvaSamhita(samhitaKey);
                              scrollRef.current?.scrollTo({top: 0, behavior: 'smooth'});
                            }}
                            className={hubCardCls}
                          >
                            <CyberVedicFrame tone="gold" activeTrails={false} />
                            <div className={hubImgWrapCls}>
                              <ResilientImage
                                src={samhita.imageUrl}
                                alt={samhita.imageAlt}
                                objectPosition={samhita.imageFocus || 'center'}
                                fallbackTitle={samhita.title}
                                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                              />
                              <div
                                aria-hidden="true"
                                className={hubImgScrimCls}
                              />
                              <div className="absolute top-2 left-2 sm:top-3 sm:left-3 flex items-center gap-2">
                                <span className={hubIdxBadgeCls}>
                                  {samhita.indexLabel}
                                </span>
                                <span className={hubTimeBadgeCls}>
                                  {samhita.readTime}
                                </span>
                              </div>
                            </div>

                            <div className="relative z-10 p-3.5 sm:p-5 flex flex-col flex-1 min-w-0 justify-center">
                              <h3 className={hubCardTitleCls}>
                                {language === 'hi' ? samhita.titleHi : samhita.title}
                              </h3>
                              <p className={hubCardTradCls}>
                                {language === 'hi' ? samhita.traditionHi : samhita.tradition}
                              </p>
                              <p className={hubCardSubCls}>
                                {language === 'hi' ? samhita.subtitleHi : samhita.subtitle}
                              </p>
                            </div>
                          </motion.button>
                        );
                      })}
                    </AnimatePresence>
                  </div>
                </div>
              ) : isAtharvavedaSamhita && selectedAtharvaKandaNum === null ? (
                <div className="space-y-6 py-2">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedAtharvaSamhita(null)}
                      className={hubBackBtnCls}
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span>{t('← Back to Atharvaveda Saṁhitās', '← अथर्ववेद संहिताओं पर वापस जाएँ')}</span>
                    </button>

                    <div
                      role="tablist"
                      aria-label={t('Switch Atharvaveda Saṁhitā', 'अथर्ववेद संहिता चुनें')}
                      className={`inline-flex items-center rounded-xl border p-1 ${
                        isVedicModern
                          ? 'border-[var(--vm-border-strong,#B89862)]/60 bg-[var(--vm-surface-2,#F2EADB)]'
                          : 'border-[#F2B84B]/30 bg-[#120D07]/85'
                      }`}
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={selectedAtharvaSamhita === 'shaunaka'}
                        onClick={() => setSelectedAtharvaSamhita('shaunaka')}
                        className={`whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                          selectedAtharvaSamhita === 'shaunaka'
                            ? isVedicModern
                              ? 'bg-[var(--vm-accent,#134633)] text-[#FBF9F4]'
                              : 'bg-[#F2B84B] text-[#140D04]'
                            : isVedicModern
                              ? 'text-[var(--vm-ink-muted,#595247)] hover:text-[var(--vm-ink,#1C1915)]'
                              : 'text-[#D5C088] hover:text-[#FFF8EC]'
                        }`}
                      >
                        {t('Śaunaka · 5,932', 'शौनक · ५,९३२')}
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={selectedAtharvaSamhita === 'paippalada'}
                        onClick={() => setSelectedAtharvaSamhita('paippalada')}
                        className={`whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                          selectedAtharvaSamhita === 'paippalada'
                            ? isVedicModern
                              ? 'bg-[var(--vm-accent,#134633)] text-[#FBF9F4]'
                              : 'bg-[#F2B84B] text-[#140D04]'
                            : isVedicModern
                              ? 'text-[var(--vm-ink-muted,#595247)] hover:text-[var(--vm-ink,#1C1915)]'
                              : 'text-[#D5C088] hover:text-[#FFF8EC]'
                        }`}
                      >
                        {t('Paippalāda · 7,690', 'पैप्पलाद · ७,६९०')}
                      </button>
                    </div>
                  </div>

                  <div className="text-center">
                    <h2 className={hubHeadingCls}>
                      {isAtharvavedaPaippalada
                        ? t(
                            'Atharvaveda Paippalāda Saṁhitā — All 20 Kāṇḍas (1–20)',
                            'अथर्ववेद पैप्पलाद संहिता — सम्पूर्ण २० काण्ड (काण्ड १ से २०)'
                          )
                        : t(
                            'Atharvaveda Śaunaka Saṁhitā — All 20 Kāṇḍas (1–20)',
                            'अथर्ववेद शौनक संहिता — सम्पूर्ण २० काण्ड (काण्ड १ से २०)'
                          )}
                    </h2>
                    <p className={hubSubtitleCls}>
                      {activeAtharvaIndex
                        ? t(
                            `${activeAtharvaIndex.totalKandas} Kāṇḍas · ${activeAtharvaIndex.totalSuktas} Sūktas · ${activeAtharvaIndex.totalMantras.toLocaleString()} Sanskrit Mantras (${activeAtharvaIndex.verifiedHindiCount.toLocaleString()} source-verified Hindi · ${activeAtharvaIndex.unresolvedHindiCount.toLocaleString()} unresolved)`,
                            `${activeAtharvaIndex.totalKandas} काण्ड · ${activeAtharvaIndex.totalSuktas} सूक्त · ${activeAtharvaIndex.totalMantras.toLocaleString('en-IN')} मूल संस्कृत मन्त्र (${activeAtharvaIndex.verifiedHindiCount.toLocaleString('en-IN')} प्रामाणिक हिन्दी अर्थ · ${activeAtharvaIndex.unresolvedHindiCount.toLocaleString('en-IN')} असत्यापित)`
                          )
                        : t(
                            'Select any Kāṇḍa to explore all its Sūktas, verified Sanskrit Mantras, Padapāṭha, and audited Hindi meanings.',
                            'किसी भी काण्ड का चयन करें और उसके सभी सूक्तों, मूल संस्कृत मन्त्रों, पदपाठ एवं प्रामाणिक हिन्दी अर्थ का अध्ययन करें।'
                          )}
                    </p>
                  </div>

                  {isLoadingAtharvaIndex || !activeAtharvaIndex ? (
                    <div
                      className={`flex flex-col items-center justify-center gap-3 rounded-2xl border py-14 text-center ${
                        isVedicModern
                          ? 'border-[#D8CEBC] bg-[#FBF9F4]'
                          : 'border-[#F2B84B]/30 bg-[#120D07]/90'
                      }`}
                    >
                      <Loader2 className={`h-7 w-7 animate-spin ${isVedicModern ? 'text-[#8A6529]' : 'text-[#F2B84B]'}`} />
                      <p
                        className={`font-devanagari text-sm font-semibold ${
                          isVedicModern ? 'text-[#8A6529]' : 'text-[#FFE39F]'
                        }`}
                      >
                        {isAtharvavedaPaippalada
                          ? t(
                              'Loading Atharvaveda Paippalāda Saṁhitā (20 Kāṇḍas · 7,690 Mantras)...',
                              'अथर्ववेद पैप्पलाद संहिता (२० काण्ड · ७,६९० मन्त्र) लोड हो रही है...'
                            )
                          : t(
                              'Loading Atharvaveda Śaunaka Saṁhitā (20 Kāṇḍas · 5,932 Mantras)...',
                              'अथर्ववेद शौनक संहिता (२० काण्ड · ५,९३२ मन्त्र) लोड हो रही है...'
                            )}
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <AnimatePresence mode="popLayout">
                        {activeAtharvaIndex.kandas.map((k) => (
                          <motion.button
                            key={k.kandaNumber}
                            type="button"
                            initial={{opacity: 0, y: 12}}
                            animate={{opacity: 1, y: 0}}
                            exit={{opacity: 0, y: -14, scale: 0.96}}
                            whileHover={{scale: 1.02, y: -3}}
                            whileTap={{scale: 0.98}}
                            transition={{duration: 0.24, ease: [0.22, 1, 0.36, 1]}}
                            onClick={() => {
                              setSelectedAtharvaKandaNum(k.kandaNumber);
                              scrollRef.current?.scrollTo({top: 0, behavior: 'smooth'});
                            }}
                            className={
                              isVedicModern
                                ? 'vedic-modern-card-surface group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--vm-border,#D8CBB4)] p-4 sm:p-5 text-left transition-all sm:hover:border-[var(--vm-gold,#9A6B22)] active:scale-[0.985]'
                                : 'group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#F2B84B]/30 bg-[#120D07]/90 p-4 sm:p-5 text-left transition-all sm:hover:border-[#F2B84B] sm:hover:shadow-[0_14px_38px_rgba(242,184,75,0.22)] active:scale-[0.985]'
                            }
                          >
                            <CyberVedicFrame tone="gold" activeTrails={false} />
                            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 mb-3">
                              <span className={hubIdxBadgeCls}>
                                K·{String(k.kandaNumber).padStart(2, '0')}
                              </span>
                              <span
                                className={
                                  isVedicModern
                                    ? 'font-mono text-[11px] font-semibold text-[var(--vm-ink-muted,#595247)] tabular-nums'
                                    : 'font-mono text-[11px] font-semibold text-[#D5C088] tabular-nums'
                                }
                              >
                                {language === 'hi'
                                  ? `${k.suktaCount} सूक्त · ${k.mantraCount} मन्त्र`
                                  : `${k.suktaCount} Sūktas · ${k.mantraCount} Mantras`}
                              </span>
                            </div>

                            <div className="relative z-10 flex-1 min-w-0">
                              <h3 className={hubCardTitleCls}>
                                {language === 'hi' ? k.titleHi : k.titleEn}
                              </h3>
                              <p className={hubCardSubCls}>
                                {language === 'hi' ? k.descriptionHi : k.descriptionEn}
                              </p>
                            </div>

                            <div
                              className={`relative z-10 mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-2.5 text-[11px] ${
                                isVedicModern
                                  ? 'border-[#E6DEC8] text-[#5C564D]'
                                  : 'border-[#F2B84B]/15 text-[#BFA97E]'
                              }`}
                            >
                              <span className="font-devanagari">
                                {language === 'hi'
                                  ? `हिन्दी: ${k.verifiedHindiCount}/${k.mantraCount} सत्यापित`
                                  : `Hindi: ${k.verifiedHindiCount}/${k.mantraCount} verified`}
                                {k.unresolvedHindiCount > 0
                                  ? language === 'hi'
                                    ? ` · ${k.unresolvedHindiCount} असत्यापित`
                                    : ` · ${k.unresolvedHindiCount} unresolved`
                                  : ''}
                              </span>
                              <span className="font-mono text-[10px] opacity-80">
                                {language === 'hi'
                                  ? `पदपाठ ${k.verifiedPadapathaCount}`
                                  : `Padapāṭha ${k.verifiedPadapathaCount}`}
                              </span>
                            </div>
                          </motion.button>
                        ))}
                      </AnimatePresence>
                    </div>
                  )}
                </div>
              ) : isVedasComplete && selectedVedasSubId === null ? (
                <div className="space-y-6 py-2">
                  <div className="text-center">
                    <h2 className={hubHeadingCls}>
                      {t('4 Vedas — Ṛg, Śukla & Kṛṣṇa Yajur, Sāma & Atharvaveda', 'चतुर्वेद संहिता — ऋग्वेद, शुक्ल व कृष्ण यजुर्वेद, सामवेद व अथर्ववेद')}
                    </h2>
                    <p className={hubSubtitleCls}>
                      {t(
                        'Select any Veda below (Atharvaveda opens both Śaunaka and Paippalāda Saṁhitās inside) to explore mantras and verified translations.',
                        'ऋग्वेद (१० मण्डल), शुक्ल व कृष्ण यजुर्वेद, सामवेद अथवा अथर्ववेद (भीतर शौनक व पैप्पलाद दोनों संहिताएँ) का चयन करें।'
                      )}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <AnimatePresence mode="popLayout">
                      {VEDAS_SUB_ENTRIES.map((sub) => (
                        <motion.button
                          key={sub.id}
                          type="button"
                          initial={{opacity: 0, y: 14}}
                          animate={{opacity: 1, y: 0}}
                          exit={{opacity: 0, y: -18, scale: 0.95}}
                          whileHover={{scale: 1.035, y: -5}}
                          whileTap={{scale: 0.97}}
                          transition={{duration: 0.28, ease: [0.22, 1, 0.36, 1]}}
                          onClick={() => setSelectedVedasSubId(sub.id)}
                          className={hubCardCls}
                        >
                          <CyberVedicFrame tone="gold" activeTrails={false} />
                          <div className={hubImgWrapCls}>
                            {sub.artVariant && !sub.imageUrl ? (
                              <VanmayaTopicArt
                                variant={sub.artVariant}
                                className="h-full w-full"
                              />
                            ) : (
                              <ResilientImage
                                src={sub.imageUrl}
                                alt={sub.imageAlt}
                                objectPosition={sub.imageFocus || 'center'}
                                fallbackTitle={sub.title}
                                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                              />
                            )}
                            <div
                              aria-hidden="true"
                              className={hubImgScrimCls}
                            />
                            <div className="absolute top-2 left-2 sm:top-3 sm:left-3 flex items-center gap-2">
                              <span className={hubIdxBadgeCls}>
                                {sub.indexLabel}
                              </span>
                              <span className={hubTimeBadgeCls}>
                                {sub.readTime}
                              </span>
                            </div>
                          </div>

                          <div className="relative z-10 p-3.5 sm:p-5 flex flex-col flex-1 min-w-0 justify-center">
                            <h3 className={hubCardTitleCls}>
                              {language === 'hi' ? sub.titleHi : sub.title}
                            </h3>
                            <p className={hubCardTradCls}>
                              {language === 'hi' ? sub.traditionHi : sub.tradition}
                            </p>
                            <p className={hubCardSubCls}>
                              {language === 'hi' ? sub.subtitleHi : sub.subtitle}
                            </p>
                          </div>
                        </motion.button>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              ) : isBrahmanaAranyakaComplete && selectedBrahmanaSubId === null ? (
                <div className="space-y-6 py-2">
                  <div className="text-center">
                    <h2 className={hubHeadingCls}>
                      {t('Brāhmaṇa & Āraṇyaka Granth — Liturgical Expositions & Forest Wisdom', 'ब्राह्मण एवं आरण्यक ग्रन्थ — यज्ञ-मीमांसा व अरण्य-विद्या')}
                    </h2>
                    <p className={hubSubtitleCls}>
                      {t(
                        'Explore Aitareya, Śatapatha, Taittirīya, Pañcaviṁśa & Gopatha Brāhmaṇas alongside the Aitareya & Taittirīya Āraṇyakas.',
                        'ऐतरेय, शतपथ, तैत्तिरीय, पञ्चविंश व गोपथ ब्राह्मण तथा ऐतरेय व तैत्तिरीय आरण्यक का चयन करें।'
                      )}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <AnimatePresence mode="popLayout">
                      {BRAHMANA_ARANYAKA_SUB_ENTRIES.map((sub) => (
                        <motion.button
                          key={sub.id}
                          type="button"
                          initial={{opacity: 0, y: 14}}
                          animate={{opacity: 1, y: 0}}
                          exit={{opacity: 0, y: -18, scale: 0.95}}
                          whileHover={{scale: 1.035, y: -5}}
                          whileTap={{scale: 0.97}}
                          transition={{duration: 0.28, ease: [0.22, 1, 0.36, 1]}}
                          onClick={() => setSelectedBrahmanaSubId(sub.id)}
                          className={hubCardCls}
                        >
                          <CyberVedicFrame tone="gold" activeTrails={false} />
                          <div className={hubImgWrapCls}>
                            {sub.artVariant && !sub.imageUrl ? (
                              <VanmayaTopicArt
                                variant={sub.artVariant}
                                className="h-full w-full"
                              />
                            ) : (
                              <ResilientImage
                                src={sub.imageUrl}
                                alt={sub.imageAlt}
                                objectPosition={sub.imageFocus || 'center'}
                                fallbackTitle={sub.title}
                                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                              />
                            )}
                            <div
                              aria-hidden="true"
                              className={hubImgScrimCls}
                            />
                            <div className="absolute top-2 left-2 sm:top-3 sm:left-3 flex items-center gap-2">
                              <span className={hubIdxBadgeCls}>
                                {sub.indexLabel}
                              </span>
                              <span className={hubTimeBadgeCls}>
                                {sub.readTime}
                              </span>
                            </div>
                          </div>

                          <div className="relative z-10 p-3.5 sm:p-5 flex flex-col flex-1 min-w-0 justify-center">
                            <h3 className={hubCardTitleCls}>
                              {language === 'hi' ? sub.titleHi : sub.title}
                            </h3>
                            <p className={hubCardTradCls}>
                              {language === 'hi' ? sub.traditionHi : sub.tradition}
                            </p>
                            <p className={hubCardSubCls}>
                              {language === 'hi' ? sub.subtitleHi : sub.subtitle}
                            </p>
                          </div>
                        </motion.button>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              ) : isVedangasComplete && selectedVedangaSubId === null ? (
                <div className="space-y-6 py-2">
                  <div className="text-center">
                    <h2 className={hubHeadingCls}>
                      {t('Ṣaḍ Vedāṅgas — Six Limbs of Vedic Science', 'षड्वेदाङ्ग — शिक्षा, कल्प, व्याकरण, निरुक्त, छन्द एवं ज्योतिष')}
                    </h2>
                    <p className={hubSubtitleCls}>
                      {t(
                        'Arranged in Muṇḍaka Upaniṣad 1.1.5 order: Phonetics, Ritual Method, Grammar, Etymology, Prosody & Astronomy.',
                        'मुण्डकोपनिषद् १.१.५ क्रम में स्थित छह वेदाङ्गों में से किसी भी शास्त्र का चयन करें।'
                      )}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <AnimatePresence mode="popLayout">
                      {VEDANGAS_SUB_ENTRIES.map((sub) => (
                        <motion.button
                          key={sub.id}
                          type="button"
                          initial={{opacity: 0, y: 14}}
                          animate={{opacity: 1, y: 0}}
                          exit={{opacity: 0, y: -18, scale: 0.95}}
                          whileHover={{scale: 1.035, y: -5}}
                          whileTap={{scale: 0.97}}
                          transition={{duration: 0.28, ease: [0.22, 1, 0.36, 1]}}
                          onClick={() => setSelectedVedangaSubId(sub.id)}
                          className={hubCardCls}
                        >
                          <CyberVedicFrame tone="gold" activeTrails={false} />
                          <div className={hubImgWrapCls}>
                            {sub.artVariant && !sub.imageUrl ? (
                              <VanmayaTopicArt
                                variant={sub.artVariant}
                                className="h-full w-full"
                              />
                            ) : (
                              <ResilientImage
                                src={sub.imageUrl}
                                alt={sub.imageAlt}
                                objectPosition={sub.imageFocus || 'center'}
                                fallbackTitle={sub.title}
                                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                              />
                            )}
                            <div
                              aria-hidden="true"
                              className={hubImgScrimCls}
                            />
                            <div className="absolute top-2 left-2 sm:top-3 sm:left-3 flex items-center gap-2">
                              <span className={hubIdxBadgeCls}>
                                {sub.indexLabel}
                              </span>
                              <span className={hubTimeBadgeCls}>
                                {sub.readTime}
                              </span>
                            </div>
                          </div>

                          <div className="relative z-10 p-3.5 sm:p-5 flex flex-col flex-1 min-w-0 justify-center">
                            <h3 className={hubCardTitleCls}>
                              {language === 'hi' ? sub.titleHi : sub.title}
                            </h3>
                            <p className={hubCardTradCls}>
                              {language === 'hi' ? sub.traditionHi : sub.tradition}
                            </p>
                            <p className={hubCardSubCls}>
                              {language === 'hi' ? sub.subtitleHi : sub.subtitle}
                            </p>
                          </div>
                        </motion.button>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              ) : isShadDarshanaComplete && selectedDarshanaSchoolId === null ? (
                <div className="space-y-6 py-2">
                  <div className="text-center">
                    <h2 className={hubHeadingCls}>
                      {t('Ṣaḍ Darśana — The Six Āstika Philosophical Schools', 'षड्दर्शन — सांख्य, योग, न्याय, वैशेषिक, मीमांसा व वेदान्त')}
                    </h2>
                    <p className={hubSubtitleCls}>
                      {t(
                        'Select any classical Darśana system to read foundational Sanskrit Sūtras by Kapila, Patañjali, Gautama, Kaṇāda, Jaimini, and Bādarāyaṇa.',
                        'कपिल, पतञ्जलि, गौतम, कणाद, जैमिनि अथवा बादरायण के किसी भी दर्शन का चयन करें।'
                      )}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <AnimatePresence mode="popLayout">
                      {SHAD_DARSHANA_SUB_ENTRIES.map((sub) => (
                        <motion.button
                          key={sub.id}
                          type="button"
                          initial={{opacity: 0, y: 14}}
                          animate={{opacity: 1, y: 0}}
                          exit={{opacity: 0, y: -18, scale: 0.95}}
                          whileHover={{scale: 1.035, y: -5}}
                          whileTap={{scale: 0.97}}
                          transition={{duration: 0.28, ease: [0.22, 1, 0.36, 1]}}
                          onClick={() => setSelectedDarshanaSchoolId(sub.id)}
                          className={hubCardCls}
                        >
                          <CyberVedicFrame tone="gold" activeTrails={false} />
                          <div className={hubImgWrapCls}>
                            {sub.artVariant && !sub.imageUrl ? (
                              <VanmayaTopicArt
                                variant={sub.artVariant}
                                className="h-full w-full"
                              />
                            ) : (
                              <ResilientImage
                                src={sub.imageUrl}
                                alt={sub.imageAlt}
                                objectPosition={sub.imageFocus || 'center'}
                                fallbackTitle={sub.title}
                                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                              />
                            )}
                            <div
                              aria-hidden="true"
                              className={hubImgScrimCls}
                            />
                            <div className="absolute top-2 left-2 sm:top-3 sm:left-3 flex items-center gap-2">
                              <span className={hubIdxBadgeCls}>
                                {sub.indexLabel}
                              </span>
                              <span className={hubTimeBadgeCls}>
                                {sub.readTime}
                              </span>
                            </div>
                          </div>

                          <div className="relative z-10 p-3.5 sm:p-5 flex flex-col flex-1 min-w-0 justify-center">
                            <h3 className={hubCardTitleCls}>
                              {language === 'hi' ? sub.titleHi : sub.title}
                            </h3>
                            <p className={hubCardTradCls}>
                              {language === 'hi' ? sub.traditionHi : sub.tradition}
                            </p>
                            <p className={hubCardSubCls}>
                              {language === 'hi' ? sub.subtitleHi : sub.subtitle}
                            </p>
                          </div>
                        </motion.button>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              ) : isSutraComplete && selectedSutraSubId === null ? (
                <div className="space-y-6 py-2">
                  <div className="text-center">
                    <h2 className={hubHeadingCls}>
                      {t('Sūtra Literature — Śrauta, Gṛhya, Dharma & Śulba Sūtras', 'वैदिक सूत्र साहित्य — श्रौत, गृह्य, धर्म व शुल्व सूत्र')}
                    </h2>
                    <p className={hubSubtitleCls}>
                      {t(
                        'Explore the four Kalpa Sūtra branches codifying Vedic ritual fires, household saṁskāras, civic ethics, and Baudhāyana altar geometry.',
                        'श्रौत, गृह्य, धर्म या शुल्व सूत्र शाखा का चयन करें।'
                      )}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <AnimatePresence mode="popLayout">
                      {SUTRA_SUB_ENTRIES.map((sub) => (
                        <motion.button
                          key={sub.id}
                          type="button"
                          initial={{opacity: 0, y: 14}}
                          animate={{opacity: 1, y: 0}}
                          exit={{opacity: 0, y: -18, scale: 0.95}}
                          whileHover={{scale: 1.035, y: -5}}
                          whileTap={{scale: 0.97}}
                          transition={{duration: 0.28, ease: [0.22, 1, 0.36, 1]}}
                          onClick={() => setSelectedSutraSubId(sub.id)}
                          className={hubCardCls}
                        >
                          <CyberVedicFrame tone="gold" activeTrails={false} />
                          <div className={hubImgWrapCls}>
                            {sub.artVariant && !sub.imageUrl ? (
                              <VanmayaTopicArt
                                variant={sub.artVariant}
                                className="h-full w-full"
                              />
                            ) : (
                              <ResilientImage
                                src={sub.imageUrl}
                                alt={sub.imageAlt}
                                objectPosition={sub.imageFocus || 'center'}
                                fallbackTitle={sub.title}
                                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                              />
                            )}
                            <div
                              aria-hidden="true"
                              className={hubImgScrimCls}
                            />
                            <div className="absolute top-2 left-2 sm:top-3 sm:left-3 flex items-center gap-2">
                              <span className={hubIdxBadgeCls}>
                                {sub.indexLabel}
                              </span>
                              <span className={hubTimeBadgeCls}>
                                {sub.readTime}
                              </span>
                            </div>
                          </div>

                          <div className="relative z-10 p-3.5 sm:p-5 flex flex-col flex-1 min-w-0 justify-center">
                            <h3 className={hubCardTitleCls}>
                              {language === 'hi' ? sub.titleHi : sub.title}
                            </h3>
                            <p className={hubCardTradCls}>
                              {language === 'hi' ? sub.traditionHi : sub.tradition}
                            </p>
                            <p className={hubCardSubCls}>
                              {language === 'hi' ? sub.subtitleHi : sub.subtitle}
                            </p>
                          </div>
                        </motion.button>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              ) : isItihasaComplete && selectedItihasaSubId === null ? (
                <div className="space-y-6 py-2">
                  <div className="text-center">
                    <h2 className={hubHeadingCls}>
                      {t('Itihāsa — Rāmāyaṇa, Mahābhārata & Sacred Gītās', 'इतिहास महाकाव्य — रामायण, महाभारत, भगवद्गीता व वसिष्ठ गीता')}
                    </h2>
                    <p className={hubSubtitleCls}>
                      {t(
                        'Select Vālmīki Rāmāyaṇa, Vasiṣṭha Gītā (Yoga Vāsiṣṭha · 266 Ślokas), Vyāsa Mahābhārata, or Śrīmad Bhagavad Gītā (700 Ślokas).',
                        'श्रीमद्वाल्मीकिरामायण, वसिष्ठ गीता (२६६ श्लोक), महाभारत या सम्पूर्ण ७०० श्लोक की श्रीमद्भगवद्गीता का चयन करें।'
                      )}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <AnimatePresence mode="popLayout">
                      {ITIHASA_SUB_ENTRIES.map((sub) => (
                        <motion.button
                          key={sub.id}
                          type="button"
                          initial={{opacity: 0, y: 14}}
                          animate={{opacity: 1, y: 0}}
                          exit={{opacity: 0, y: -18, scale: 0.95}}
                          whileHover={{scale: 1.035, y: -5}}
                          whileTap={{scale: 0.97}}
                          transition={{duration: 0.28, ease: [0.22, 1, 0.36, 1]}}
                          onClick={() => setSelectedItihasaSubId(sub.id)}
                          className={hubCardCls}
                        >
                          <CyberVedicFrame tone="gold" activeTrails={false} />
                          <div className={hubImgWrapCls}>
                            {sub.artVariant && !sub.imageUrl ? (
                              <VanmayaTopicArt
                                variant={sub.artVariant}
                                className="h-full w-full"
                              />
                            ) : (
                              <ResilientImage
                                src={sub.imageUrl}
                                alt={sub.imageAlt}
                                objectPosition={sub.imageFocus || 'center'}
                                fallbackTitle={sub.title}
                                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                              />
                            )}
                            <div
                              aria-hidden="true"
                              className={hubImgScrimCls}
                            />
                            <div className="absolute top-2 left-2 sm:top-3 sm:left-3 flex items-center gap-2">
                              <span className={hubIdxBadgeCls}>
                                {sub.indexLabel}
                              </span>
                              <span className={hubTimeBadgeCls}>
                                {sub.readTime}
                              </span>
                            </div>
                          </div>

                          <div className="relative z-10 p-3.5 sm:p-5 flex flex-col flex-1 min-w-0 justify-center">
                            <h3 className={hubCardTitleCls}>
                              {language === 'hi' ? sub.titleHi : sub.title}
                            </h3>
                            <p className={hubCardTradCls}>
                              {language === 'hi' ? sub.traditionHi : sub.tradition}
                            </p>
                            <p className={hubCardSubCls}>
                              {language === 'hi' ? sub.subtitleHi : sub.subtitle}
                            </p>
                          </div>
                        </motion.button>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              ) : isDarsanaGitasComplete && selectedDarsanaSubId === null ? (
                <div className="space-y-6 py-2">
                  <div className="text-center">
                    <h2 className={hubHeadingCls}>
                      {t('Ṣaḍ Darśana & Mahākāvya Gītās — Complete Philosophical Library', 'षड्दर्शन व महाकाव्य गीता — संपूर्ण दार्शनिक ग्रंथ')}
                    </h2>
                    <p className={hubSubtitleCls}>
                      {t(
                        'Select any philosophical text to explore classical systems, Bhagavad Gītā, or Yoga Vāsiṣṭha.',
                        'षड्दर्शन, भगवद्गीता या योगवासिष्ठ वसिष्ठ गीता का चयन करें।'
                      )}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <AnimatePresence mode="popLayout">
                      {DARSANA_SUB_ENTRIES.map((sub) => (
                        <motion.button
                          key={sub.id}
                          type="button"
                          initial={{opacity: 0, y: 14}}
                          animate={{opacity: 1, y: 0}}
                          exit={{opacity: 0, y: -18, scale: 0.95}}
                          whileHover={{scale: 1.035, y: -5}}
                          whileTap={{scale: 0.97}}
                          transition={{duration: 0.28, ease: [0.22, 1, 0.36, 1]}}
                          onClick={() => setSelectedDarsanaSubId(sub.id)}
                          className={hubCardCls}
                        >
                          <CyberVedicFrame tone="gold" activeTrails={false} />
                          <div className={hubImgWrapCls}>
                            <ResilientImage
                              src={sub.imageUrl}
                              alt={sub.imageAlt}
                              objectPosition={sub.imageFocus || 'center'}
                              fallbackTitle={sub.title}
                              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                            <div
                              aria-hidden="true"
                              className={hubImgScrimCls}
                            />
                            <div className="absolute top-2 left-2 sm:top-3 sm:left-3 flex items-center gap-2">
                              <span className={hubIdxBadgeCls}>
                                {sub.indexLabel}
                              </span>
                              <span className={hubTimeBadgeCls}>
                                {sub.readTime}
                              </span>
                            </div>
                          </div>

                          <div className="relative z-10 p-3.5 sm:p-5 flex flex-col flex-1 min-w-0 justify-center">
                            <h3 className={hubCardTitleCls}>
                              {language === 'hi' ? sub.titleHi : sub.title}
                            </h3>
                            <p className={hubCardTradCls}>
                              {language === 'hi' ? sub.traditionHi : sub.tradition}
                            </p>
                            <p className={hubCardSubCls}>
                              {language === 'hi' ? sub.subtitleHi : sub.subtitle}
                            </p>
                          </div>
                        </motion.button>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              ) : isYogaTantraComplete && selectedYogaTantraSubId === null ? (
                <div className="space-y-6 py-2">
                  <div className="text-center">
                    <h2 className={hubHeadingCls}>
                      {t('Yoga & Tantra Shastra — Sacred Breath & Awakening Manuals', 'स्वर व तन्त्र शास्त्र — शिव स्वरोदय व विज्ञान भैरव तन्त्र')}
                    </h2>
                    <p className={hubSubtitleCls}>
                      {t(
                        'Select Śiva Svarodaya breath chronobiology or Vijñāna Bhairava Tantra meditation methods.',
                        'शिव स्वरोदय विज्ञान या विज्ञान भैरव तन्त्र की ध्यान विधियों का चयन करें।'
                      )}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <AnimatePresence mode="popLayout">
                      {YOGA_TANTRA_SUB_ENTRIES.map((sub) => (
                        <motion.button
                          key={sub.id}
                          type="button"
                          initial={{opacity: 0, y: 14}}
                          animate={{opacity: 1, y: 0}}
                          exit={{opacity: 0, y: -18, scale: 0.95}}
                          whileHover={{scale: 1.035, y: -5}}
                          whileTap={{scale: 0.97}}
                          transition={{duration: 0.28, ease: [0.22, 1, 0.36, 1]}}
                          onClick={() => setSelectedYogaTantraSubId(sub.id)}
                          className={hubCardCls}
                        >
                          <CyberVedicFrame tone="gold" activeTrails={false} />
                          <div className={hubImgWrapCls}>
                            <ResilientImage
                              src={sub.imageUrl}
                              alt={sub.imageAlt}
                              objectPosition={sub.imageFocus || 'center'}
                              fallbackTitle={sub.title}
                              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                            <div
                              aria-hidden="true"
                              className={hubImgScrimCls}
                            />
                            <div className="absolute top-2 left-2 sm:top-3 sm:left-3 flex items-center gap-2">
                              <span className={hubIdxBadgeCls}>
                                {sub.indexLabel}
                              </span>
                              <span className={hubTimeBadgeCls}>
                                {sub.readTime}
                              </span>
                            </div>
                          </div>

                          <div className="relative z-10 p-3.5 sm:p-5 flex flex-col flex-1 min-w-0 justify-center">
                            <h3 className={hubCardTitleCls}>
                              {language === 'hi' ? sub.titleHi : sub.title}
                            </h3>
                          <p className={hubCardTradCls}>
                            {language === 'hi' ? sub.traditionHi : sub.tradition}
                          </p>
                          <p className={hubCardSubCls}>
                            {language === 'hi' ? sub.subtitleHi : sub.subtitle}
                          </p>
                        </div>
                      </motion.button>
                    ))}
                    </AnimatePresence>
                  </div>
                </div>
              ) : isVasisthaGitaActive && selectedVasisthaChapterKey === null ? (
                <div className="space-y-6 py-2">
                  {isItihasaComplete && selectedItihasaSubId === VASISTHA_GITA_ID && (
                    <button
                      type="button"
                      onClick={() => setSelectedItihasaSubId(null)}
                      className={hubBackBtnCls}
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span>{t('Back to Itihāsa & Gītās', 'इतिहास महाकाव्य पर वापस जाएँ')}</span>
                    </button>
                  )}
                  {isDarsanaGitasComplete && selectedDarsanaSubId === VASISTHA_GITA_ID && (
                    <button
                      type="button"
                      onClick={() => setSelectedDarsanaSubId(null)}
                      className={hubBackBtnCls}
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span>{t('Back to Ṣaḍ Darśana & Gītās', 'षड्दर्शन व गीता पर वापस जाएँ')}</span>
                    </button>
                  )}

                  <div className="text-center">
                    <h2 className={hubHeadingCls}>
                      {t(
                        'Vasiṣṭha Gītā (Yoga Vāsiṣṭha) — Complete 10 Adhyāyas',
                        'वसिष्ठ गीता (योगवासिष्ठ) — सम्पूर्ण १० अध्याय (२६६ श्लोक)'
                      )}
                    </h2>
                    <p className={hubSubtitleCls}>
                      {t(
                        'Select any Adhyāya from all six Prakaraṇas and the culminating Vasiṣṭha-Gītā (7.39) to read verified Sanskrit Ślokas with Hindi & English meanings.',
                        'षट्-प्रकरण एवं साक्षात् वसिष्ठगीता (७.३९) के किसी भी अध्याय का चयन करें और मूल संस्कृत श्लोक व हिन्दी अर्थ का अध्ययन करें।'
                      )}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedVasisthaChapterKey('__ALL__')}
                      className={`mt-3.5 inline-flex items-center gap-2 rounded-xl border px-4 py-1.5 font-devanagari text-xs font-semibold transition-colors ${
                        isVedicModern
                          ? 'border-[#C9B38C] bg-[#F3EDE0] text-[#8A6529] hover:bg-[#EAE1CE]'
                          : 'border-[#F2B84B]/40 bg-[#F2B84B]/14 text-[#FFE39F] hover:bg-[#F2B84B]/24'
                      }`}
                    >
                      <BookOpen className={`h-3.5 w-3.5 ${isVedicModern ? 'text-[#8A6529]' : 'text-[#F2B84B]'}`} />
                      <span>
                        {t(
                          'Open All 10 Adhyāyas Together (266 Ślokas)',
                          'सभी १० अध्याय (२६६ श्लोक) एक साथ खोलें'
                        )}
                      </span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <AnimatePresence mode="popLayout">
                      {VASISTHA_CHAPTERS.map((ch) => (
                        <motion.button
                          key={ch.id}
                          type="button"
                          initial={{opacity: 0, y: 14}}
                          animate={{opacity: 1, y: 0}}
                          exit={{opacity: 0, y: -18, scale: 0.95}}
                          whileHover={{scale: 1.035, y: -5}}
                          whileTap={{scale: 0.97}}
                          transition={{duration: 0.28, ease: [0.22, 1, 0.36, 1]}}
                          onClick={() => {
                            setSelectedVasisthaChapterKey(ch.section);
                            setSelectedSectionKey(ch.section);
                            setSelectedVerseFilter('all');
                            scrollRef.current?.scrollTo({top: 0, behavior: 'smooth'});
                          }}
                          className={hubCardCls}
                        >
                          <CyberVedicFrame tone="gold" activeTrails={false} />
                          <div className={hubImgWrapCls}>
                            {ch.imageUrl ? (
                              <ResilientImage
                                src={ch.imageUrl}
                                alt={ch.imageAlt}
                                objectPosition="center"
                                fallbackTitle={ch.title}
                                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                              />
                            ) : (
                              <VasisthaChapterArt
                                variant={ch.artVariant || 'vasistha-gita'}
                                className="h-full w-full"
                              />
                            )}
                            <div
                              aria-hidden="true"
                              className={hubImgScrimCls}
                            />
                            <div className="absolute top-2 left-2 sm:top-3 sm:left-3 flex items-center gap-2">
                              <span className={hubIdxBadgeCls}>
                                {ch.indexLabel}
                              </span>
                              <span className={hubTimeBadgeCls}>
                                {ch.readTime}
                              </span>
                            </div>
                          </div>

                          <div className="relative z-10 p-3.5 sm:p-5 flex flex-col flex-1 min-w-0 justify-center">
                            <h3 className={hubCardTitleCls}>
                              {language === 'hi' ? ch.titleHi : ch.title}
                            </h3>
                            <p className={hubCardTradCls}>
                              {language === 'hi' ? ch.prakaranaHi : ch.prakarana}
                            </p>
                            <p className={hubCardSubCls}>
                              {language === 'hi' ? ch.subtitleHi : ch.subtitle}
                            </p>
                          </div>
                        </motion.button>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  {isRigvedaSamhita && selectedMandalaNum !== null && (
                    <button
                      type="button"
                      onClick={() => setSelectedMandalaNum(null)}
                      className={hubBackBtnCls}
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span>{t('← Back to All Mandalas (1–10)', '← सभी १० मण्डलों पर वापस जाएँ')}</span>
                    </button>
                  )}
                  {isAtharvavedaSamhita && selectedAtharvaKandaNum !== null && (
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedAtharvaKandaNum(null)}
                        className={hubBackBtnCls}
                      >
                        <ChevronLeft className="h-4 w-4" />
                        <span>{t('← Back to All 20 Kāṇḍas (1–20)', '← सभी २० काण्डों पर वापस जाएँ')}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedAtharvaKandaNum(null);
                          setSelectedAtharvaSamhita(null);
                        }}
                        className={hubBackBtnCls}
                      >
                        <ChevronLeft className="h-4 w-4" />
                        <span>{t('← Atharvaveda Saṁhitās', '← अथर्ववेद संहिताएँ')}</span>
                      </button>
                    </div>
                  )}
                  {isUpanishadsComplete && selectedUpanishadId !== null && (
                    <button
                      type="button"
                      onClick={() => setSelectedUpanishadId(null)}
                      className={hubBackBtnCls}
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span>{t('← Back to All 108 Upaniṣads', '← सभी १०८ उपनिषदों पर वापस जाएँ')}</span>
                    </button>
                  )}
                  {isVedasComplete && selectedVedasSubId !== null && !isAtharvavedaSamhita && (
                    <button
                      type="button"
                      onClick={() => setSelectedVedasSubId(null)}
                      className={hubBackBtnCls}
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span>{t('← Back to 4 Vedas', '← चतुर्वेद पर वापस जाएँ')}</span>
                    </button>
                  )}
                  {isBrahmanaAranyakaComplete && selectedBrahmanaSubId !== null && (
                    <button
                      type="button"
                      onClick={() => setSelectedBrahmanaSubId(null)}
                      className={hubBackBtnCls}
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span>{t('← Back to Brāhmaṇa & Āraṇyakas', '← ब्राह्मण एवं आरण्यक पर वापस जाएँ')}</span>
                    </button>
                  )}
                  {isVedangasComplete && selectedVedangaSubId !== null && (
                    <button
                      type="button"
                      onClick={() => setSelectedVedangaSubId(null)}
                      className={hubBackBtnCls}
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span>{t('← Back to Six Vedāṅgas', '← षड्वेदाङ्ग पर वापस जाएँ')}</span>
                    </button>
                  )}
                  {isShadDarshanaComplete && selectedDarshanaSchoolId !== null && (
                    <button
                      type="button"
                      onClick={() => setSelectedDarshanaSchoolId(null)}
                      className={hubBackBtnCls}
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span>{t('← Back to Six Darśanas', '← षड्दर्शन पर वापस जाएँ')}</span>
                    </button>
                  )}
                  {isSutraComplete && selectedSutraSubId !== null && (
                    <button
                      type="button"
                      onClick={() => setSelectedSutraSubId(null)}
                      className={hubBackBtnCls}
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span>{t('← Back to Sūtra Literature', '← सूत्र साहित्य पर वापस जाएँ')}</span>
                    </button>
                  )}
                  {isVasisthaGitaActive && selectedVasisthaChapterKey !== null && (
                    <button
                      type="button"
                      onClick={() => setSelectedVasisthaChapterKey(null)}
                      className={hubBackBtnCls}
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span>{t('Back to All 10 Adhyāyas', 'सभी १० अध्यायों पर वापस जाएँ')}</span>
                    </button>
                  )}
                  {isItihasaComplete && selectedItihasaSubId !== null && !isVasisthaGitaActive && (
                    <button
                      type="button"
                      onClick={() => setSelectedItihasaSubId(null)}
                      className={hubBackBtnCls}
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span>{t('← Back to Itihāsa Epics', '← इतिहास महाकाव्य पर वापस जाएँ')}</span>
                    </button>
                  )}
                  {isDarsanaGitasComplete && selectedDarsanaSubId !== null && !isVasisthaGitaActive && (
                    <button
                      type="button"
                      onClick={() => setSelectedDarsanaSubId(null)}
                      className={hubBackBtnCls}
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span>{t('← Back to Ṣaḍ Darśana & Gītās', '← षड्दर्शन व गीता पर वापस जाएँ')}</span>
                    </button>
                  )}
                  {isYogaTantraComplete && selectedYogaTantraSubId !== null && (
                    <button
                      type="button"
                      onClick={() => setSelectedYogaTantraSubId(null)}
                      className={hubBackBtnCls}
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span>{t('← Back to Yoga & Tantra', '← स्वर व तन्त्र शास्त्र पर वापस जाएँ')}</span>
                    </button>
                  )}

                  {isLoadingVerses || isLoadingVedaSub || isLoadingMandala || isLoadingAtharvaKanda || isLoadingGita || isLoadingVasistha ? (
                    <div
                      className={`flex flex-col items-center justify-center gap-3 rounded-2xl border py-14 text-center ${
                        isVedicModern
                          ? 'border-[#D8CEBC] bg-[#FBF9F4]'
                          : 'border-[#F2B84B]/30 bg-[#120D07]/90'
                      }`}
                    >
                      <Loader2 className={`h-7 w-7 animate-spin ${isVedicModern ? 'text-[#8A6529]' : 'text-[#F2B84B]'}`} />
                      <p
                        className={`font-devanagari text-sm font-semibold ${
                          isVedicModern ? 'text-[#8A6529]' : 'text-[#FFE39F]'
                        }`}
                      >
                        {isBhagavadGitaActive
                          ? t(
                              'Loading all 700 authentic Ślokas of Śrīmad Bhagavad Gītā...',
                              'श्रीमद्भगवद्गीता के सम्पूर्ण १८ अध्यायों के ७०० प्रामाणिक श्लोक लोड हो रहे हैं...'
                            )
                          : isVasisthaGitaActive
                            ? t(
                                'Loading all 266 authentic Ślokas of Vasiṣṭha Gītā...',
                                'वसिष्ठ गीता (योगवासिष्ठ) के सम्पूर्ण १० अध्यायों के २६६ प्रामाणिक श्लोक लोड हो रहे हैं...'
                              )
                            : isLoadingAtharvaKanda
                              ? isAtharvavedaPaippalada
                                ? t(
                                    `Loading Atharvaveda Paippalāda Kāṇḍa ${selectedAtharvaKandaNum} verified Mantras...`,
                                    `अथर्ववेद पैप्पलाद संहिता काण्ड ${selectedAtharvaKandaNum} के प्रामाणिक मन्त्र लोड हो रहे हैं...`
                                  )
                                : t(
                                    `Loading Atharvaveda Śaunaka Kāṇḍa ${selectedAtharvaKandaNum} verified Mantras...`,
                                    `अथर्ववेद शौनक संहिता काण्ड ${selectedAtharvaKandaNum} के प्रामाणिक मन्त्र लोड हो रहे हैं...`
                                  )
                              : isLoadingVedaSub
                                ? t(
                                    'Loading complete verified Vedic Saṁhitā Mantras...',
                                    'वैदिक संहिता के सम्पूर्ण प्रामाणिक मन्त्र एवं पदपाठ लोड हो रहे हैं...'
                                  )
                                : t(
                                    'Loading verified Mantras of Ṛgveda Maṇḍala...',
                                    'ऋग्वेद मण्डल के प्रामाणिक मन्त्र लोड हो रहे हैं...'
                                  )}
                      </p>
                    </div>
                  ) : activeVerses.length > 0 ? (
                <div className="space-y-6">
                  {/* Mobile Compact Sūkta / Adhyāya / Mantra Index Trigger Strip (< sm) */}
                  <div className="flex sm:hidden items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setMobileIndexTab(hasMultipleSections ? 'sections' : 'verses');
                        setIsMobileIndexSheetOpen(true);
                      }}
                      className={`flex min-h-[44px] min-w-0 flex-1 items-center justify-between gap-2 rounded-2xl border px-3.5 py-2 text-left transition-colors active:scale-[0.99] ${
                        isVedicModern
                          ? 'border-[#C9B38C] bg-[#FBF9F4] text-[#1C1B18]'
                          : 'border-[#F2B84B]/28 bg-[#0E0B07]/90 text-[#FFF8EC]'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <List className={`h-4 w-4 shrink-0 ${isVedicModern ? 'text-[#8A6529]' : 'text-[#F2B84B]'}`} />
                        <div className="min-w-0">
                          <p className="truncate font-devanagari text-xs font-bold">
                            {hasMultipleSections && selectedSectionKey !== 'all'
                              ? language === 'hi'
                                ? verseSections.find((s) => s.key === selectedSectionKey)?.labelHi
                                : verseSections.find((s) => s.key === selectedSectionKey)?.labelEn
                              : t(`All ${activeVerses.length} Mantras`, `सम्पूर्ण ${activeVerses.length} मन्त्र`)}
                          </p>
                          <p className={`truncate text-[10.5px] ${isVedicModern ? 'text-[#5C564D]' : 'text-[#9BA8BE]'}`}>
                            {selectedVerseFilter !== 'all'
                              ? `${t('Mantra', 'मन्त्र')} ${selectedVerseFilter + 1} / ${activeVerses.length}`
                              : hasMultipleSections
                                ? t('Tap to jump Sūkta, Chapter or Mantra', 'सूक्त, अध्याय या मन्त्र चुनने हेतु दबाएँ')
                                : t('Tap to jump to any Mantra', 'किसी भी मन्त्र पर जाने हेतु दबाएँ')}
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="h-4 w-4 shrink-0 opacity-60" />
                    </button>

                    {selectedVerseFilter !== 'all' && (
                      <button
                        type="button"
                        onClick={() => setSelectedVerseFilter('all')}
                        className={`min-h-[44px] shrink-0 rounded-2xl border px-3 text-xs font-semibold ${
                          isVedicModern
                            ? 'border-[#8A6529] bg-[#8A6529] text-[#FBF9F4]'
                            : 'border-[#F2B84B] bg-[#F2B84B] text-[#140D04]'
                        }`}
                      >
                        {t('All', 'सभी')}
                      </button>
                    )}
                  </div>

                  {/* Verse Navigation & Chapter/Sūkta Filter Rail (Desktop sm:+) */}
                  <div
                    className={`hidden sm:block space-y-3 rounded-2xl border p-4 ${
                      isVedicModern
                        ? 'border-[#D8CEBC] bg-[#FBF9F4] shadow-xs'
                        : 'border-[#F2B84B]/18 bg-[#0E0B07]/75'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`font-devanagari text-xs font-semibold tracking-wide ${
                          isVedicModern ? 'text-[#8A6529]' : 'text-[#EBC57A]'
                        }`}
                      >
                        {isBhagavadGitaActive || isVasisthaGitaActive
                          ? t(
                              `Adhyāya & Śloka Navigator (1–${verseSections.length})`,
                              `अध्याय एवं श्लोक चयनिका (१–${verseSections.length})`
                            )
                          : isLargeSectionCollection
                            ? t(
                                `Sūkta & Mantra Navigator (1–${verseSections.length})`,
                                `सूक्त एवं मन्त्र चयनिका (१–${verseSections.length})`
                              )
                            : hasMultipleSections
                              ? t(
                                  'Chapter & Mantra Navigator',
                                  'अध्याय / खण्ड एवं मन्त्र चयनिका'
                                )
                              : t(
                                  'Select Mantra or Read All',
                                  'समग्र पाठ या विशिष्ट मन्त्र चुनें'
                                )}
                      </span>

                      <button
                        type="button"
                        onClick={() => {
                          setSelectedVerseFilter('all');
                          if (!hasMultipleSections && allowShowAllSections) {
                            setSelectedSectionKey('all');
                          }
                        }}
                        className={`min-h-[32px] whitespace-nowrap rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                          selectedVerseFilter === 'all'
                            ? isVedicModern
                              ? 'border-[#8A6529] bg-[#8A6529] text-[#FBF9F4]'
                              : 'border-[#F2B84B] bg-[#F2B84B] text-[#140D04]'
                            : isVedicModern
                              ? 'border-[#C9B38C] bg-[#F3EDE0] text-[#8A6529] hover:bg-[#EAE1CE]'
                              : 'border-[#F2B84B]/28 bg-[#F2B84B]/10 text-[#FFE29E] hover:bg-[#F2B84B]/20'
                        }`}
                      >
                        {isBhagavadGitaActive || isVasisthaGitaActive
                          ? t(
                              `Full Adhyāya (${activeSectionIndices.length})`,
                              `सम्पूर्ण अध्याय (${activeSectionIndices.length})`
                            )
                          : isLargeSectionCollection
                            ? t(
                                `Full Sūkta (${activeSectionIndices.length})`,
                                `सम्पूर्ण सूक्त (${activeSectionIndices.length})`
                              )
                            : hasMultipleSections && selectedSectionKey !== 'all'
                              ? t(
                                  `Full Section (${activeSectionIndices.length})`,
                                  `सम्पूर्ण खण्ड (${activeSectionIndices.length})`
                                )
                              : t(
                                  `Show All (${activeVerses.length})`,
                                  `समग्र पाठ (${activeVerses.length})`
                                )}
                      </button>
                    </div>

                    {/* Large Collection Sūkta/Adhyāya Dropdown + Prev/Next + Instant Search */}
                    {isLargeSectionCollection ? (
                      <div className="space-y-2.5">
                        {(() => {
                          const currentSecIdx = Math.max(
                            0,
                            verseSections.findIndex((s) => s.key === selectedSectionKey)
                          );
                          const prevSec = currentSecIdx > 0 ? verseSections[currentSecIdx - 1] : null;
                          const nextSec =
                            currentSecIdx < verseSections.length - 1
                              ? verseSections[currentSecIdx + 1]
                              : null;
                          return (
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                disabled={!prevSec}
                                onClick={() => {
                                  if (!prevSec) return;
                                  setSelectedSectionKey(prevSec.key);
                                  setSelectedVerseFilter('all');
                                }}
                                aria-label={
                                  isBhagavadGitaActive
                                    ? t('Previous Adhyāya', 'पूर्व अध्याय')
                                    : t('Previous Sūkta', 'पूर्व सूक्त')
                                }
                                className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${
                                  isVedicModern
                                    ? 'border-[#C9B38C] bg-[#F3EDE0] text-[#8A6529] hover:bg-[#EAE1CE]'
                                    : 'border-[#F2B84B]/35 bg-[#F2B84B]/10 text-[#FFE39F] hover:bg-[#F2B84B]/22'
                                }`}
                              >
                                <ChevronLeft className="h-4 w-4" />
                              </button>

                              <select
                                aria-label={
                                  isBhagavadGitaActive
                                    ? t('Select Adhyāya (1–18)', 'अध्याय चुनें (१–१८)')
                                    : t('Select Sūkta (1–191)', 'सूक्त चुनें (१–१९१)')
                                }
                                value={
                                  selectedSectionKey === 'all'
                                    ? verseSections[0]?.key
                                    : selectedSectionKey
                                }
                                onChange={(e) => {
                                  setSelectedSectionKey(e.target.value);
                                  setSelectedVerseFilter('all');
                                }}
                                className={`h-10 min-w-0 flex-1 rounded-xl border px-3 font-devanagari text-xs font-semibold focus:outline-none sm:text-sm ${
                                  isVedicModern
                                    ? 'border-[#C9B38C] bg-[#F3EDE0] text-[#1C1B18] focus:border-[#8A6529]'
                                    : 'border-[#F2B84B]/40 bg-[#1B130A] text-[#FFF3D1] focus:border-[#F2B84B]'
                                }`}
                              >
                                {verseSections.map((sec, idx) => (
                                  <option
                                    key={sec.key}
                                    value={sec.key}
                                    className={isVedicModern ? 'bg-[#FBF9F4] text-[#1C1B18]' : 'bg-[#120D07] text-[#FFF3D1]'}
                                  >
                                    {language === 'hi'
                                      ? `${sec.labelHi} (${sec.indices.length} ${
                                          isBhagavadGitaActive ? 'श्लोक' : 'मन्त्र'
                                        })`
                                      : `${sec.labelEn} (${sec.indices.length} ${
                                          isBhagavadGitaActive ? 'Ślokas' : 'Mantras'
                                        })`}{' '}
                                    [{idx + 1}/{verseSections.length}]
                                  </option>
                                ))}
                              </select>

                              <button
                                type="button"
                                disabled={!nextSec}
                                onClick={() => {
                                  if (!nextSec) return;
                                  setSelectedSectionKey(nextSec.key);
                                  setSelectedVerseFilter('all');
                                }}
                                aria-label={
                                  isBhagavadGitaActive
                                    ? t('Next Adhyāya', 'अग्रिम अध्याय')
                                    : t('Next Sūkta', 'अग्रिम सूक्त')
                                }
                                className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${
                                  isVedicModern
                                    ? 'border-[#C9B38C] bg-[#F3EDE0] text-[#8A6529] hover:bg-[#EAE1CE]'
                                    : 'border-[#F2B84B]/35 bg-[#F2B84B]/10 text-[#FFE39F] hover:bg-[#F2B84B]/22'
                                }`}
                              >
                                <ChevronRight className="h-4 w-4" />
                              </button>
                            </div>
                          );
                        })()}

                        {/* Quick Jump by Sūkta Number or Devatā / Adhyāya */}
                        <div className="relative">
                          <Search
                            className={`pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 ${
                              isVedicModern ? 'text-[#8A6529]' : 'text-[#C8B282]'
                            }`}
                          />
                          <input
                            type="text"
                            value={sectionSearchQuery}
                            onChange={(e) => setSectionSearchQuery(e.target.value)}
                            placeholder={
                              isBhagavadGitaActive
                                ? t(
                                    'Jump by Adhyāya # (1–18) or Yoga name (e.g. 2, Sāṅkhya, 4, Jñāna, 11, Viśvarūpa, 18, Mokṣa)...',
                                    'अध्याय संख्या (१–१८) या योग नाम खोजें (जैसे 2, सांख्य, 4, ज्ञान, 11, विश्वरूप, 18, मोक्ष)...'
                                  )
                                : t(
                                    'Jump by Sūkta # (1–191) or Devatā (e.g. 32, 89, 164, Agni, Indra, Viṣṇu, Uṣas)...',
                                    'सूक्त संख्या (१–१९१) या देवता खोजें (जैसे 32, 89, 164, अग्नि, इन्द्र, उषा, विष्णु)...'
                                  )
                            }
                            className={`h-9 w-full rounded-xl border pr-3 pl-9 font-devanagari text-xs focus:outline-none ${
                              isVedicModern
                                ? 'border-[#D8CEBC] bg-[#F3EDE0] text-[#1C1B18] placeholder:text-[#7A7163] focus:border-[#8A6529]'
                                : 'border-white/[0.14] bg-white/[0.04] text-[#FFF8EC] placeholder:text-[#9D927D] focus:border-[#F2B84B]/60'
                            }`}
                          />
                        </div>

                        {filteredSectionsForSearch.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-0.5">
                            {filteredSectionsForSearch.map((sec) => (
                              <button
                                key={sec.key}
                                type="button"
                                onClick={() => {
                                  setSelectedSectionKey(sec.key);
                                  setSelectedVerseFilter('all');
                                  setSectionSearchQuery('');
                                }}
                                className={`rounded-lg border px-2.5 py-1 font-devanagari text-[11px] font-semibold transition-colors ${
                                  selectedSectionKey === sec.key
                                    ? isVedicModern
                                      ? 'border-[#8A6529] bg-[#8A6529] text-[#FBF9F4]'
                                      : 'border-[#F2B84B] bg-[#F2B84B] text-[#140D04]'
                                    : isVedicModern
                                      ? 'border-[#C9B38C] bg-[#F3EDE0] text-[#8A6529] hover:bg-[#EAE1CE]'
                                      : 'border-[#F2B84B]/35 bg-[#F2B84B]/10 text-[#FFE39F] hover:bg-[#F2B84B]/22'
                                }`}
                              >
                                {language === 'hi' ? sec.labelHi : sec.labelEn} ({sec.indices.length})
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    ) : (
                      /* Chapter / Section Tabs for Multi-Chapter Upaniṣads */
                      hasMultipleSections && (
                        <div
                          data-no-verse-swipe="true"
                          className="reader-chip-rail flex gap-1.5 overflow-x-auto pb-1 no-scrollbar"
                        >
                          {verseSections.map((sec) => {
                            const isActive = selectedSectionKey === sec.key;
                            return (
                              <button
                                key={sec.key}
                                type="button"
                                onClick={() => {
                                  setSelectedSectionKey(sec.key);
                                  setSelectedVerseFilter('all');
                                }}
                                className={`min-h-[34px] shrink-0 rounded-xl border px-3 py-1 font-devanagari text-xs font-semibold transition-colors ${
                                  isActive
                                    ? isVedicModern
                                      ? 'border-[#8A6529] bg-[#8A6529] text-[#FBF9F4]'
                                      : 'border-[#F2B84B] bg-[#F2B84B]/25 text-[#FFF3D1] shadow-[0_0_10px_rgba(242,184,75,0.28)]'
                                    : isVedicModern
                                      ? 'border-[#D8CEBC] bg-[#F3EDE0] text-[#4E4940] hover:border-[#8A6529]/60 hover:text-[#1C1B18]'
                                      : 'border-white/[0.12] bg-white/[0.03] text-[#C8BFA9] hover:border-[#F2B84B]/40 hover:text-[#FFF8EC]'
                                }`}
                              >
                                {language === 'hi' ? sec.labelHi : sec.labelEn}
                                <span className="ml-1.5 font-mono text-[10px] opacity-75">
                                  ({sec.indices.length})
                                </span>
                              </button>
                            );
                          })}
                          {allowShowAllSections && (
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedSectionKey('all');
                                setSelectedVerseFilter('all');
                              }}
                              className={`min-h-[34px] shrink-0 rounded-xl border px-3 py-1 font-devanagari text-xs font-semibold transition-colors ${
                                selectedSectionKey === 'all'
                                  ? isVedicModern
                                    ? 'border-[#8A6529] bg-[#8A6529] text-[#FBF9F4]'
                                    : 'border-[#F2B84B] bg-[#F2B84B]/25 text-[#FFF3D1]'
                                  : isVedicModern
                                    ? 'border-[#D8CEBC] bg-[#F3EDE0] text-[#4E4940] hover:border-[#8A6529]/60 hover:text-[#1C1B18]'
                                    : 'border-white/[0.12] bg-white/[0.03] text-[#C8BFA9] hover:border-[#F2B84B]/40 hover:text-[#FFF8EC]'
                              }`}
                            >
                              {t(`All (${activeVerses.length})`, `सम्पूर्ण (${activeVerses.length})`)}
                            </button>
                          )}
                        </div>
                      )
                    )}

                    {/* Direct Mantra Search & Number Jump */}
                    {activeSectionIndices.length > 6 && (
                      <div className="relative flex items-center gap-2">
                        <div className="relative min-w-0 flex-1">
                          <Search
                            className={`pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 ${
                              isVedicModern ? 'text-[#8A6529]' : 'text-[#C8B282]'
                            }`}
                          />
                          <input
                            type="text"
                            value={mantraJumpQuery}
                            onChange={(e) => setMantraJumpQuery(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' && filteredMantraIndices.length > 0) {
                                setSelectedVerseFilter(filteredMantraIndices[0]);
                              }
                            }}
                            placeholder={t(
                              'Jump by mantra # or search Sanskrit / meaning...',
                              'मन्त्र संख्या (#) या शब्द से खोजें...',
                            )}
                            className={`h-9 w-full rounded-xl border pr-8 pl-9 font-devanagari text-xs focus:outline-none ${
                              isVedicModern
                                ? 'border-[#D8CEBC] bg-[#F3EDE0] text-[#1C1B18] placeholder:text-[#7A7163] focus:border-[#8A6529]'
                                : 'border-white/[0.14] bg-white/[0.04] text-[#FFF8EC] placeholder:text-[#9D927D] focus:border-[#F2B84B]/60'
                            }`}
                          />
                          {mantraJumpQuery && (
                            <button
                              type="button"
                              onClick={() => setMantraJumpQuery('')}
                              aria-label={t('Clear search', 'खोज मिटाएँ')}
                              className="absolute top-1/2 right-2 -translate-y-1/2 rounded p-1 opacity-65 hover:opacity-100"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                        {mantraJumpQuery.trim() && (
                          <span
                            className={`shrink-0 font-mono text-[11px] tabular-nums ${
                              isVedicModern ? 'text-[#5C564D]' : 'text-[#CDB88D]'
                            }`}
                          >
                            {filteredMantraIndices.length}{' '}
                            {t('found', 'मिले')}
                          </span>
                        )}
                      </div>
                    )}

                    {/* Compact Mantra Pills Scoped to Active Section (windowed when >72 for instant mount) */}
                    <div
                      data-no-verse-swipe="true"
                      className={
                        pillStripIndices.length > 18
                          ? 'reader-chip-rail flex gap-1.5 overflow-x-auto pb-1 no-scrollbar'
                          : 'flex flex-wrap gap-1.5'
                      }
                    >
                      {pillStripIndices.map((globalIdx) => {
                        const v = activeVerses[globalIdx];
                        if (!v) return null;
                        const isSamaveda = Boolean(v.samavedaRef || v.rigvedaSourceRef);
                        const shortEnRef = v.samavedaRefEn
                          ? `#${globalIdx + 1} · ${
                              v.arcika === 'uttararchika'
                                ? v.samavedaRefEn.match(/Tṛca\s+[0-9.]+/)?.[0] || `SV ${globalIdx + 1}`
                                : v.samavedaRefEn.split('·')[0].trim()
                            }`
                          : `#${globalIdx + 1}`;
                        const pillLabel = isSamaveda
                          ? language === 'hi'
                            ? `${globalIdx + 1}. ${v.verseNumber}`
                            : shortEnRef
                          : v.verseNumber || `#${globalIdx + 1}`;
                        const pillTooltip = isSamaveda
                          ? language === 'hi'
                            ? `सामवेद मंत्र क्रम: ${v.samavedaRef || v.verseNumber} | ऋग्वेद मूल स्रोत: ${v.rigvedaSourceRef}`
                            : `Sāmaveda Sequence: ${v.samavedaRefEn || v.verseNumber} | Ṛgveda Source: ${v.rigvedaSourceRefEn}`
                          : undefined;
                        return (
                          <button
                            key={v.id}
                            type="button"
                            onClick={() => setSelectedVerseFilter(globalIdx)}
                            title={pillTooltip}
                            className={`min-h-[32px] shrink-0 rounded-xl border px-2.5 py-1 font-devanagari text-xs font-semibold transition-colors ${
                              selectedVerseFilter === globalIdx
                                ? isVedicModern
                                  ? 'border-[#8A6529] bg-[#8A6529] text-[#FBF9F4]'
                                  : 'border-[#F2B84B] bg-[#F2B84B] text-[#140D04] shadow-[0_0_12px_rgba(242,184,75,0.45)]'
                                : isVedicModern
                                  ? 'border-[#D8CEBC] bg-[#F3EDE0] text-[#4E4940] hover:border-[#8A6529]/60 hover:text-[#1C1B18]'
                                  : 'border-white/[0.12] bg-white/[0.04] text-[#E6DEC8] hover:border-[#F2B84B]/45 hover:text-[#FFF8EC]'
                            }`}
                          >
                            {pillLabel}
                          </button>
                        );
                      })}
                      {!showAllPillStrip &&
                        (mantraJumpQuery.trim() ? filteredMantraIndices : activeSectionIndices).length >
                          pillStripIndices.length && (
                        <button
                          type="button"
                          onClick={() => setShowAllPillStrip(true)}
                          className={`min-h-[32px] shrink-0 rounded-xl border px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                            isVedicModern
                              ? 'border-[#C9B38C] bg-[#F3EDE0] text-[#8A6529] hover:bg-[#EAE1CE]'
                              : 'border-[#F2B84B]/35 bg-[#F2B84B]/12 text-[#FFE39F] hover:bg-[#F2B84B]/22'
                          }`}
                        >
                          +
                          {(mantraJumpQuery.trim() ? filteredMantraIndices : activeSectionIndices)
                            .length - pillStripIndices.length}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Window-Virtualized Sacred Mantra List with Ref-Driven Touch Swipe Sensor */}
                  <div
                    className="space-y-7"
                    onTouchStart={(e) => {
                      if (e.touches.length !== 1) {
                        verseSwipeRef.current = null;
                        return;
                      }
                      const touch = e.touches[0];
                      if (!touch || touch.clientX <= 36) {
                        verseSwipeRef.current = null;
                        return;
                      }
                      if (
                        e.target instanceof Element &&
                        e.target.closest('[data-no-verse-swipe="true"], .reader-chip-rail, button, a, input, select, textarea')
                      ) {
                        verseSwipeRef.current = null;
                        return;
                      }
                      verseSwipeRef.current = {
                        x: touch.clientX,
                        y: touch.clientY,
                        time: performance.now(),
                      };
                    }}
                    onTouchCancel={() => {
                      verseSwipeRef.current = null;
                    }}
                    onTouchEnd={(e) => {
                      const start = verseSwipeRef.current;
                      verseSwipeRef.current = null;
                      if (!start || activeVerses.length === 0 || window.getSelection()?.toString()) return;
                      const touch = e.changedTouches[0];
                      if (!touch) return;
                      const dx = touch.clientX - start.x;
                      const dy = touch.clientY - start.y;
                      const dt = Math.max(1, performance.now() - start.time);
                      const velocity = Math.abs(dx) / dt;
                      const isCleanSwipe =
                        Math.abs(dx) > Math.abs(dy) * 1.65 &&
                        ((Math.abs(dx) > 56 && velocity > 0.16) || Math.abs(dx) > 96);

                      if (isCleanSwipe) {
                        const currentIdx =
                          selectedVerseFilter === 'all'
                            ? activeSectionIndices[0] ?? 0
                            : selectedVerseFilter;
                        if (dx < 0 && currentIdx < activeVerses.length - 1) {
                          navigator.vibrate?.(10);
                          const nextIdx = currentIdx + 1;
                          setSelectedVerseFilter(nextIdx);
                          const nextSec = activeVerses[nextIdx]?.section;
                          if (hasMultipleSections && nextSec) setSelectedSectionKey(nextSec);
                        } else if (dx > 0 && currentIdx > 0) {
                          navigator.vibrate?.(10);
                          const prevIdx = currentIdx - 1;
                          setSelectedVerseFilter(prevIdx);
                          const prevSec = activeVerses[prevIdx]?.section;
                          if (hasMultipleSections && prevSec) setSelectedSectionKey(prevSec);
                        }
                      }
                    }}
                  >
                    {showSvaras && hasSvaraAccents && (
                      <VedicSvaraLegend language={language} />
                    )}
                    <VirtualizedMantraList
                      items={visibleVerseItems}
                      getItemKey={getVerseItemKey}
                      scrollContainerRef={scrollRef}
                      estimatedItemHeight={estimatedMantraHeight}
                      gap={28}
                      overscanPx={1200}
                      virtualizeThreshold={18}
                      layoutResetKey={mantraListLayoutKey}
                      className="flex flex-col"
                      renderItem={({verse, globalIndex}, renderIdx) => (
                        <MantraVerseCard
                          verse={verse}
                          globalIndex={globalIndex}
                          renderIdx={renderIdx}
                          sourceTitle={displayTitle}
                          language={language}
                          isSupported={isSupported}
                          isReciting={
                            (isPlaying || isLoading || isPaused) &&
                            (activeSegment === `mantra-sa-${globalIndex}` ||
                              activeSegment === `mantra-meaning-${globalIndex}`)
                          }
                          mantraLayoutMode={mantraLayoutMode}
                          showTranslit={showTranslit}
                          showSvaras={showSvaras}
                          showPadacheda={showPadacheda}
                          chamberScale={chamberScale}
                          isVedicModern={isVedicModern}
                          onSpeakVerseSanskrit={handleSpeakVerseSanskrit}
                          onSpeakVerseWithMeaning={handleSpeakVerseWithMeaning}
                          onSpeakPada={handleSpeakPada}
                          onSpeakWord={handleSpeakWord}
                          t={t}
                        />
                      )}
                    />
                  </div>

                  {/* Bottom Prev / Next Navigation for Single Mantra or Multi-Chapter Sections */}
                  {selectedVerseFilter !== 'all' ? (
                    <div
                      className={`flex items-center justify-between gap-2 rounded-2xl border px-4 py-3 ${
                        isVedicModern
                          ? 'border-[#D8CEBC] bg-[#FBF9F4]'
                          : 'border-[#F2B84B]/20 bg-[#0E0B07]/85'
                      }`}
                    >
                      <button
                        type="button"
                        disabled={selectedVerseFilter <= 0}
                        onClick={() => {
                          const prevIdx = selectedVerseFilter - 1;
                          setSelectedVerseFilter(prevIdx);
                          const prevSec = activeVerses[prevIdx]?.section;
                          if (hasMultipleSections && prevSec) setSelectedSectionKey(prevSec);
                          scrollRef.current?.scrollTo({top: 220, behavior: 'auto'});
                        }}
                        className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${
                          isVedicModern
                            ? 'border-[#C9B38C] bg-[#F3EDE0] text-[#8A6529] hover:bg-[#EAE1CE]'
                            : 'border-[#F2B84B]/30 bg-[#F2B84B]/10 text-[#FFE39F] hover:bg-[#F2B84B]/20'
                        }`}
                      >
                        <ChevronLeft className="h-4 w-4" />
                        <span>{t('Previous Mantra', 'पूर्व मन्त्र')}</span>
                      </button>

                      <span
                        className={`font-mono text-xs tabular-nums font-bold ${
                          isVedicModern ? 'text-[#8A6529]' : 'text-[#E8C37E]'
                        }`}
                      >
                        {selectedVerseFilter + 1} / {activeVerses.length}
                      </span>

                      <button
                        type="button"
                        disabled={selectedVerseFilter >= activeVerses.length - 1}
                        onClick={() => {
                          const nextIdx = selectedVerseFilter + 1;
                          setSelectedVerseFilter(nextIdx);
                          const nextSec = activeVerses[nextIdx]?.section;
                          if (hasMultipleSections && nextSec) setSelectedSectionKey(nextSec);
                          scrollRef.current?.scrollTo({top: 220, behavior: 'auto'});
                        }}
                        className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${
                          isVedicModern
                            ? 'border-[#C9B38C] bg-[#F3EDE0] text-[#8A6529] hover:bg-[#EAE1CE]'
                            : 'border-[#F2B84B]/30 bg-[#F2B84B]/10 text-[#FFE39F] hover:bg-[#F2B84B]/20'
                        }`}
                      >
                        <span>{t('Next Mantra', 'अग्रिम मन्त्र')}</span>
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    hasMultipleSections &&
                    selectedSectionKey !== 'all' &&
                    (() => {
                      const secIdx = verseSections.findIndex(
                        (s) => s.key === selectedSectionKey
                      );
                      const prevSec = secIdx > 0 ? verseSections[secIdx - 1] : null;
                      const nextSec =
                        secIdx >= 0 && secIdx < verseSections.length - 1
                          ? verseSections[secIdx + 1]
                          : null;
                      return (
                        <div
                          className={`flex flex-wrap items-center justify-between gap-2 rounded-2xl border px-4 py-3 ${
                            isVedicModern
                              ? 'border-[#D8CEBC] bg-[#FBF9F4]'
                              : 'border-[#F2B84B]/20 bg-[#0E0B07]/85'
                          }`}
                        >
                          <button
                            type="button"
                            disabled={!prevSec}
                            onClick={() => {
                              if (!prevSec) return;
                              setSelectedSectionKey(prevSec.key);
                              scrollRef.current?.scrollTo({top: 220, behavior: 'auto'});
                            }}
                            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border px-3 py-1.5 font-devanagari text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${
                              isVedicModern
                                ? 'border-[#C9B38C] bg-[#F3EDE0] text-[#8A6529] hover:bg-[#EAE1CE]'
                                : 'border-[#F2B84B]/30 bg-[#F2B84B]/10 text-[#FFE39F] hover:bg-[#F2B84B]/20'
                            }`}
                          >
                            <ChevronLeft className="h-4 w-4" />
                            <span>
                              {prevSec
                                ? language === 'hi'
                                  ? prevSec.labelHi
                                  : prevSec.labelEn
                                : t('Start of Text', 'ग्रन्थ प्रारम्भ')}
                            </span>
                          </button>

                          <span
                            className={`font-mono text-xs tabular-nums ${
                              isVedicModern ? 'text-[#8A6529]' : 'text-[#E8C37E]'
                            }`}
                          >
                            {secIdx + 1} / {verseSections.length}
                          </span>

                          <button
                            type="button"
                            disabled={!nextSec}
                            onClick={() => {
                              if (!nextSec) return;
                              setSelectedSectionKey(nextSec.key);
                              scrollRef.current?.scrollTo({top: 220, behavior: 'auto'});
                            }}
                            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border px-3 py-1.5 font-devanagari text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${
                              isVedicModern
                                ? 'border-[#C9B38C] bg-[#F3EDE0] text-[#8A6529] hover:bg-[#EAE1CE]'
                                : 'border-[#F2B84B]/30 bg-[#F2B84B]/10 text-[#FFE39F] hover:bg-[#F2B84B]/20'
                            }`}
                          >
                            <span>
                              {nextSec
                                ? language === 'hi'
                                  ? nextSec.labelHi
                                  : nextSec.labelEn
                                : t('End of Text', 'ग्रन्थ समाप्त')}
                            </span>
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </div>
                      );
                    })()
                  )}
                </div>
              ) : (
                <motion.blockquote
                  layout="position"
                  initial={{opacity: 0, y: 14}}
                  animate={{opacity: 1, y: 0}}
                  exit={{opacity: 0, y: -10}}
                  transition={{duration: 0.24, ease: [0.22, 1, 0.36, 1]}}
                  className={`-mx-4 rounded-none border-x-0 border-y px-4 py-6 sm:mx-0 sm:rounded-2xl sm:border sm:px-9 sm:py-9 ${
                    isVedicModern
                      ? 'border-[#D8CEBC] bg-[#FBF9F4] sm:shadow-[0_6px_22px_rgba(28,27,24,0.05)]'
                      : 'border-[#F2B84B]/22 bg-[#0E0B07]/80'
                  }`}
                >
                  <div className="chant-cadence-surface">
                    {showSvaras && hasSvaraAccents && (
                      <div className="mb-4">
                        <VedicSvaraLegend language={language} />
                      </div>
                    )}
                    {mantraLayoutMode === 'pada' && (vanmayaResolved || vanmayaEntry) ? (
                      <>
                        <PadaByPadaBlock
                          verse={{
                            id: (vanmayaResolved || vanmayaEntry)!.id,
                            sanskritDevanagari: (vanmayaResolved || vanmayaEntry)!.sanskritDevanagari,
                            sanskritTransliteration: (vanmayaResolved || vanmayaEntry)!.sanskritTransliteration,
                            translation: (vanmayaResolved || vanmayaEntry)!.translation,
                            translationHi: (vanmayaResolved || vanmayaEntry)!.translationHi,
                          }}
                          language={language}
                          showTranslit={showTranslit}
                          showSvaras={showSvaras}
                          chamberScale={chamberScale}
                          isSpeechSupported={isSupported}
                          onSpeakPada={(sa, arth) =>
                            speak(
                              language === 'hi'
                                ? `${sa}। अर्थ: ${arth}`
                                : `${sa}. Meaning: ${arth}`,
                              language === 'hi' ? 'hi' : 'en',
                              language === 'hi' ? 'hindi' : 'english'
                            )
                          }
                        />
                        {showPadacheda && (
                          <PadachedaBlock
                            verse={{
                              id: (vanmayaResolved || vanmayaEntry)!.id,
                              sanskritDevanagari: (vanmayaResolved || vanmayaEntry)!.sanskritDevanagari,
                            }}
                            language={language}
                            showTranslit={showTranslit}
                            showSvaras={showSvaras}
                            chamberScale={chamberScale}
                            isSpeechSupported={isSupported}
                            onSpeakWord={(word) => speak(word, 'sa', 'sanskrit')}
                          />
                        )}
                      </>
                    ) : (
                      <div className="mx-auto max-w-[65ch] text-center">
                        <p
                          className={`font-bhojpatra-sa font-semibold whitespace-pre-line ${
                            isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF4D6]'
                          } ${chamberScale.sanskrit}`}
                        >
                          <VedicSvaraText
                            text={(vanmayaResolved || vanmayaEntry)?.sanskritDevanagari || ''}
                            enabled={showSvaras}
                            language={language}
                          />
                        </p>
                        {showTranslit && (vanmayaResolved || vanmayaEntry)?.sanskritTransliteration && (
                          <p
                            className={`mt-3.5 font-pothi-en italic whitespace-pre-line ${
                              isVedicModern ? 'text-[#5E5443]' : 'text-[#CDB88D]/85'
                            } ${chamberScale.translit}`}
                          >
                            {(vanmayaResolved || vanmayaEntry)?.sanskritTransliteration}
                          </p>
                        )}

                        {/* Clean Hairline Meaning Below */}
                        <div
                          className={`mt-6 border-t pt-5 text-left ${
                            isVedicModern ? 'border-[#D8CEBC]' : 'border-[#F2B84B]/14'
                          }`}
                        >
                          <p
                            className={`font-devanagari text-xs font-semibold tracking-wide ${
                              isVedicModern ? 'text-[#8A6529]' : 'text-[#E5B85C]'
                            }`}
                          >
                            {language === 'hi' ? 'भावार्थ' : 'Meaning'}
                          </p>
                          <p
                            className={`mt-2 ${
                              language === 'hi' ? 'font-devanagari' : 'font-pothi-en'
                            } ${isVedicModern ? 'text-[#2A2620]' : 'text-[#F2EAD9]'} ${chamberScale.hindi}`}
                          >
                            {language === 'hi'
                              ? (vanmayaResolved || vanmayaEntry)?.translationHi || (vanmayaResolved || vanmayaEntry)?.translation
                              : (vanmayaResolved || vanmayaEntry)?.translation || (vanmayaResolved || vanmayaEntry)?.translationHi}
                          </p>
                        </div>

                        {showPadacheda && (vanmayaResolved || vanmayaEntry) && (
                          <PadachedaBlock
                            verse={{
                              id: (vanmayaResolved || vanmayaEntry)!.id,
                              sanskritDevanagari: (vanmayaResolved || vanmayaEntry)!.sanskritDevanagari,
                            }}
                            language={language}
                            showTranslit={showTranslit}
                            showSvaras={showSvaras}
                            chamberScale={chamberScale}
                            isSpeechSupported={isSupported}
                            onSpeakWord={(word) => speak(word, 'sa', 'sanskrit')}
                          />
                        )}
                      </div>
                    )}
                  </div>
                </motion.blockquote>
              )}

              {/* Foundational Term Editorial Callout */}
              {Boolean((vanmayaResolved || vanmayaEntry)?.keyTerm) && (
                <>
                  <div
                    className={`border-y py-5 sm:py-6 ${
                      isVedicModern ? 'border-[#D8CEBC]' : 'border-[#F2B84B]/18'
                    }`}
                  >
                    <p
                      className={`font-devanagari text-xs font-semibold tracking-wide ${
                        isVedicModern ? 'text-[#8A6529]' : 'text-[#E5B85C]'
                      }`}
                    >
                      {t('Foundational Concept', 'मूल पारिभाषिक संकल्पना')}
                    </p>
                    <p
                      className={`mt-1.5 font-bhojpatra-title text-2xl font-bold sm:text-3xl ${
                        isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF8EC]'
                      }`}
                    >
                      {language === 'hi' && (vanmayaResolved || vanmayaEntry)?.keyTermHi
                        ? (vanmayaResolved || vanmayaEntry)?.keyTermHi
                        : (vanmayaResolved || vanmayaEntry)?.keyTerm}
                    </p>
                    <p
                      className={`mt-2 max-w-[65ch] font-devanagari ${
                        isVedicModern ? 'text-[#2A2620]' : 'text-[#EBE2D0]'
                      } ${chamberScale.prose}`}
                    >
                      {language === 'hi' && (vanmayaResolved || vanmayaEntry)?.keyTermMeaningHi
                        ? (vanmayaResolved || vanmayaEntry)?.keyTermMeaningHi
                        : (vanmayaResolved || vanmayaEntry)?.keyTermMeaning}
                    </p>
                  </div>

                  {/* Classical Essay Prose with Optimal 65ch Measure */}
                  <div
                    className={`mx-auto max-w-[65ch] space-y-5 ${
                      isVedicModern ? 'text-[#2A2620]' : 'text-[#EFE7D8]'
                    } ${chamberScale.prose}`}
                  >
                    {language === 'hi' && (vanmayaResolved || vanmayaEntry)?.essayHi && (vanmayaResolved || vanmayaEntry)!.essayHi!.length > 0
                      ? (vanmayaResolved || vanmayaEntry)!.essayHi!.map((paragraph, idx) => (
                          <p
                            key={idx}
                            className={`font-devanagari ${idx === 0 ? 'editorial-dropcap' : ''}`}
                          >
                            {paragraph}
                          </p>
                        ))
                      : ((vanmayaResolved || vanmayaEntry)?.essay || []).map((paragraph, idx) => (
                          <p
                            key={idx}
                            className={`font-pothi-en ${idx === 0 ? 'editorial-dropcap' : ''}`}
                          >
                            {paragraph}
                          </p>
                        ))}
                  </div>

                  <SectionCalligraphyDivider tone="gold" sanskritMotif="तत्त्वम्" />

                  {/* Key Philosophical Concepts */}
                  <div>
                    <h2
                      className={`font-bhojpatra-title text-2xl font-bold sm:text-3xl ${
                        isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF8EC]'
                      }`}
                    >
                      {t('Classical Philosophical Threads', 'दार्शनिक सूत्र व मीमांसा')}
                    </h2>
                    <dl
                      className={`mt-4 divide-y ${
                        isVedicModern ? 'divide-[#E2D9C8]' : 'divide-[#F2B84B]/16'
                      }`}
                    >
                      {(language === 'hi' && (vanmayaResolved || vanmayaEntry)?.conceptsHi && (vanmayaResolved || vanmayaEntry)!.conceptsHi!.length > 0
                        ? (vanmayaResolved || vanmayaEntry)!.conceptsHi!
                        : (vanmayaResolved || vanmayaEntry)?.concepts || []
                      ).map((concept) => (
                        <div
                          key={concept.name}
                          className="grid gap-1.5 py-4 sm:grid-cols-[210px_1fr] sm:gap-5"
                        >
                          <dt
                            className={`font-bhojpatra-sa text-lg font-bold sm:text-xl ${
                              isVedicModern ? 'text-[#8A6529]' : 'text-[#FFE29E]'
                            }`}
                          >
                            {concept.name}
                          </dt>
                          <dd
                            className={`font-devanagari ${
                              isVedicModern ? 'text-[#4E4940]' : 'text-[#E2DAC9]'
                            } ${chamberScale.prose}`}
                          >
                            {concept.gloss}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  {/* Contemplative Note */}
                  <div
                    className={`rounded-2xl border p-6 sm:p-7 ${
                      isVedicModern
                        ? 'border-[#C9B38C] bg-[#F3EDE0]'
                        : 'border-[#F2B84B]/20 bg-[#0E0B07]/78'
                    }`}
                  >
                    <p
                      className={`font-devanagari text-xs font-semibold tracking-wide ${
                        isVedicModern ? 'text-[#8A6529]' : 'text-[#E5B85C]'
                      }`}
                    >
                      {t('Contemplative Practice', 'ध्यान व आत्म-चिन्तन निर्देश')}
                    </p>
                    <p
                      className={`mt-3 max-w-[65ch] font-bhojpatra-sa text-xl italic leading-[1.85] sm:text-2xl ${
                        isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF5E4]'
                      }`}
                    >
                      “{language === 'hi' && (vanmayaResolved || vanmayaEntry)?.contemplationHi
                        ? (vanmayaResolved || vanmayaEntry)?.contemplationHi
                        : (vanmayaResolved || vanmayaEntry)?.contemplation}”
                    </p>
                  </div>
                </>
              )}
            </div>
          )}
            </motion.article>
          ) : (
            <motion.article
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
              className="space-y-8"
            >
              <div
                className={`space-y-2 border-b pb-4 ${
                  isVedicModern ? 'border-[#D3DBD6]' : 'border-white/[0.08]'
                }`}
              >
                <div
                  className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium ${
                    isVedicModern ? 'text-[#154734]' : 'text-[#82E2FF]'
                  }`}
                >
                  <span>
                    {language === 'hi' && entry.disciplineHi
                      ? entry.disciplineHi
                      : entry.discipline}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {language === 'hi' && entry.primaryPrincipleHi
                      ? entry.primaryPrincipleHi
                      : entry.primaryPrinciple}
                  </span>
                </div>

                {entry.verifiedSource && (
                  <p
                    className={`flex items-start gap-1.5 font-devanagari text-xs leading-relaxed ${
                      isVedicModern ? 'text-[#2D4F3E]' : 'text-[#7CE4FF]/90'
                    }`}
                  >
                    <ShieldCheck
                      className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                        isVedicModern ? 'text-[#154734]' : 'text-cyan-400/90'
                      }`}
                    />
                    <span>
                      <strong
                        className={`font-semibold ${
                          isVedicModern ? 'text-[#154734]' : 'text-cyan-300'
                        }`}
                      >
                        {t('Verified Academic Literature: ', 'प्रमाणित वैज्ञानिक शोध स्रोत: ')}
                      </strong>
                      {language === 'hi' && entry.verifiedSourceHi
                        ? entry.verifiedSourceHi
                        : entry.verifiedSource}
                    </span>
                  </p>
                )}
              </div>

              {/* Quantitative Metric Chamber */}
              <div
                className={`rounded-2xl border p-5 sm:p-6 ${
                  isVedicModern
                    ? 'border-[#C9D8D1] bg-[#FBF9F4] shadow-xs'
                    : 'border-[#38D4FF]/24 bg-[#07101C]/88 shadow-lg shadow-cyan-950/20'
                }`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <span
                    className={`font-devanagari text-xs font-semibold ${
                      isVedicModern ? 'text-[#154734]' : 'text-[#82E2FF]'
                    }`}
                  >
                    {language === 'hi' && entry.metricLabelHi
                      ? entry.metricLabelHi
                      : entry.metricLabel}
                  </span>
                  <span
                    className={`font-mono text-2xl font-semibold tabular-nums sm:text-3xl ${
                      isVedicModern ? 'text-[#1C1B18]' : 'text-[#E8F8FF]'
                    }`}
                  >
                    {entry.metricValue}
                  </span>
                </div>
                <p
                  className={`mt-4 border-t pt-4 ${
                    isVedicModern ? 'border-[#D3DBD6] text-[#2A2620]' : 'border-[#38D4FF]/14 text-[#DCE8F8]'
                  } ${language === 'hi' ? 'font-devanagari' : ''} ${chamberScale.prose}`}
                >
                  <AnnotatedScienceText
                    text={
                      language === 'hi' && entry.keyObservationHi
                        ? entry.keyObservationHi
                        : entry.keyObservation
                    }
                    isGlossaryEnabled={isAutoGlossaryActive}
                    onSelectTerm={handleSelectGlossaryTerm}
                  />
                </p>
              </div>

              {/* Auto-Glossary Interactive Guide Banner */}
              <div
                className={`flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border px-4 py-2.5 text-xs ${
                  isVedicModern
                    ? 'border-[#C9D8D1] bg-[#ECF3F0] text-[#154734]'
                    : 'border-cyan-500/20 bg-[#061220]/80 text-cyan-300 shadow-sm shadow-cyan-950/20'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Sparkles
                    className={`h-4 w-4 shrink-0 ${
                      isVedicModern ? 'text-[#154734]' : 'text-cyan-400'
                    }`}
                  />
                  <span>
                    {isAutoGlossaryActive
                      ? t(
                          'Interactive Auto-Glossary: Tap any highlighted term (✦) for instant verified definitions & metrics.',
                          'ऑटो-ग्लोसरी सक्रिय: किसी भी रेखांकित पद (✦) को छूकर तुरंत प्रमाणित वैज्ञानिक परिभाषा देखें।'
                        )
                      : t(
                          'Auto-Glossary highlights are paused. Tap toolbar button to reactivate.',
                          'ऑटो-ग्लोसरी हाइलाइट्स निष्क्रिय हैं। पुनः चालू करने हेतु टूलबार बटन दबाएँ।'
                        )}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsFullGlossaryOpen(true)}
                  className={`font-semibold underline underline-offset-2 transition-colors ${
                    isVedicModern
                      ? 'text-[#103829] decoration-[#154734]/50 hover:text-[#1C1B18]'
                      : 'text-cyan-200 decoration-cyan-400/50 hover:text-white'
                  }`}
                >
                  {t('Explore All Terms (45+)', 'समग्र शब्दावली देखें (४५+)')}
                </button>
              </div>

              {/* Empirical Essay Prose with 68ch Reading Measure */}
              <div
                className={`mx-auto max-w-[68ch] space-y-6 ${
                  isVedicModern ? 'text-[#2A2620]' : 'text-[#E1E8F3]'
                } ${chamberScale.prose}`}
              >
                {language === 'hi' && entry.essayHi && entry.essayHi.length > 0
                  ? entry.essayHi.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className={`font-devanagari leading-relaxed sm:text-[1.03rem] ${
                          isVedicModern ? 'text-[#2A2620]' : 'text-[#E6EEF8]/95'
                        }`}
                      >
                        <AnnotatedScienceText
                          text={paragraph}
                          isGlossaryEnabled={isAutoGlossaryActive}
                          onSelectTerm={handleSelectGlossaryTerm}
                        />
                      </p>
                    ))
                  : entry.essay.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className={`leading-relaxed sm:text-[1.03rem] ${
                          isVedicModern ? 'text-[#2A2620]' : 'text-[#E6EEF8]/95'
                        }`}
                      >
                        <AnnotatedScienceText
                          text={paragraph}
                          isGlossaryEnabled={isAutoGlossaryActive}
                          onSelectTerm={handleSelectGlossaryTerm}
                        />
                      </p>
                    ))}
              </div>

              {/* High-Level Empirical Case Study Chamber */}
              {entry.caseStudy && (
                <div
                  className={`rounded-2xl border p-5 sm:p-7 ${
                    isVedicModern
                      ? 'border-[#C9D8D1] bg-[#FBF9F4] shadow-xs'
                      : 'border-cyan-500/35 bg-[#05111F]/90 shadow-xl shadow-cyan-950/30'
                  }`}
                >
                  <div
                    className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-wider ${
                      isVedicModern ? 'text-[#154734]' : 'text-cyan-400'
                    }`}
                  >
                    <FlaskConical
                      className={`h-4 w-4 ${isVedicModern ? 'text-[#154734]' : 'text-cyan-400'}`}
                    />
                    <span>{t('Empirical Case Study & Protocol', 'प्रायोगिक केस स्टडी एवं प्रोटोकॉल')}</span>
                  </div>
                  <h3
                    className={`mt-2.5 font-display text-xl sm:text-2xl font-bold ${
                      isVedicModern ? 'text-[#1C1B18]' : 'text-[#EBF7FF]'
                    }`}
                  >
                    {language === 'hi' && entry.caseStudy.titleHi ? entry.caseStudy.titleHi : entry.caseStudy.title}
                  </h3>
                  <p
                    className={`mt-1 text-xs font-mono ${
                      isVedicModern ? 'text-[#4E4940]' : 'text-cyan-300/85'
                    }`}
                  >
                    {t('Subject & Paradigm: ', 'अन्वेषण विषय एवं प्रतिमान: ')}
                    {language === 'hi' && entry.caseStudy.subjectHi ? entry.caseStudy.subjectHi : entry.caseStudy.subject}
                  </p>

                  <div
                    className={`mt-5 space-y-4 border-t pt-4 text-sm leading-relaxed ${
                      isVedicModern ? 'border-[#D3DBD6]' : 'border-cyan-500/20'
                    }`}
                  >
                    <div
                      className={`rounded-xl border p-4 ${
                        isVedicModern
                          ? 'border-[#C9D8D1] bg-[#F2F6F4]'
                          : 'border-cyan-500/20 bg-cyan-950/30'
                      }`}
                    >
                      <h4
                        className={`font-semibold ${
                          isVedicModern ? 'text-[#154734]' : 'text-cyan-200'
                        }`}
                      >
                        {t('1. Experimental Protocol & Methodology', '१. प्रायोगिक कार्यप्रणाली एवं सेटअप')}
                      </h4>
                      <p
                        className={`mt-1.5 ${
                          isVedicModern ? 'text-[#2A2620]' : 'text-[#D4E4F7]'
                        } ${language === 'hi' ? 'font-devanagari' : ''}`}
                      >
                        <AnnotatedScienceText
                          text={
                            language === 'hi' && entry.caseStudy.protocolHi
                              ? entry.caseStudy.protocolHi
                              : entry.caseStudy.protocol
                          }
                          isGlossaryEnabled={isAutoGlossaryActive}
                          onSelectTerm={handleSelectGlossaryTerm}
                        />
                      </p>
                    </div>

                    <div
                      className={`rounded-xl border p-4 ${
                        isVedicModern
                          ? 'border-[#B8D4C7] bg-[#ECF3F0]'
                          : 'border-emerald-500/25 bg-emerald-950/25'
                      }`}
                    >
                      <h4
                        className={`font-semibold ${
                          isVedicModern ? 'text-[#103829]' : 'text-emerald-300'
                        }`}
                      >
                        {t('2. Verified Findings & Quantitative Data', '२. अनुभवजन्य निष्कर्ष एवं सत्यापित डेटा')}
                      </h4>
                      <p
                        className={`mt-1.5 ${
                          isVedicModern ? 'text-[#2A2620]' : 'text-[#D8ECE5]'
                        } ${language === 'hi' ? 'font-devanagari' : ''}`}
                      >
                        <AnnotatedScienceText
                          text={
                            language === 'hi' && entry.caseStudy.findingsHi
                              ? entry.caseStudy.findingsHi
                              : entry.caseStudy.findings
                          }
                          isGlossaryEnabled={isAutoGlossaryActive}
                          onSelectTerm={handleSelectGlossaryTerm}
                        />
                      </p>
                    </div>

                    <div
                      className={`rounded-xl border p-4 ${
                        isVedicModern
                          ? 'border-[#DFD2B8] bg-[#F7F1E4]'
                          : 'border-amber-500/25 bg-amber-950/25'
                      }`}
                    >
                      <h4
                        className={`font-semibold ${
                          isVedicModern ? 'text-[#8A6529]' : 'text-amber-300'
                        }`}
                      >
                        {t('3. Theoretical Significance & Scientific Implications', '३. सैद्धान्तिक महत्व एवं वैज्ञानिक निहितार्थ')}
                      </h4>
                      <p
                        className={`mt-1.5 ${
                          isVedicModern ? 'text-[#2A2620]' : 'text-[#F2EADA]'
                        } ${language === 'hi' ? 'font-devanagari' : ''}`}
                      >
                        <AnnotatedScienceText
                          text={
                            language === 'hi' && entry.caseStudy.significanceHi
                              ? entry.caseStudy.significanceHi
                              : entry.caseStudy.significance
                          }
                          isGlossaryEnabled={isAutoGlossaryActive}
                          onSelectTerm={handleSelectGlossaryTerm}
                        />
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Advanced Scientific Study Notes */}
              {entry.studyNotes && entry.studyNotes.length > 0 && (
                <div className="space-y-4">
                  <div
                    className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-wider ${
                      isVedicModern ? 'text-[#154734]' : 'text-[#82E2FF]'
                    }`}
                  >
                    <FileText
                      className={`h-4 w-4 ${isVedicModern ? 'text-[#154734]' : 'text-cyan-400'}`}
                    />
                    <span>{t('Advanced Scientific Study Notes', 'उच्च वैज्ञानिक अध्ययन नोट्स')}</span>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {entry.studyNotes.map((note, nIdx) => (
                      <div
                        key={nIdx}
                        className={`rounded-2xl border p-5 transition-all ${
                          isVedicModern
                            ? 'border-[#D3DBD6] bg-[#FBF9F4] hover:border-[#154734]/45'
                            : 'border-cyan-500/20 bg-[#07111E]/85 hover:border-cyan-400/40'
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <span
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-mono font-bold ${
                              isVedicModern
                                ? 'bg-[#154734]/12 text-[#154734]'
                                : 'bg-cyan-500/20 text-cyan-300'
                            }`}
                          >
                            {nIdx + 1}
                          </span>
                          <h4
                            className={`text-sm font-semibold ${
                              isVedicModern ? 'text-[#1C1B18]' : 'text-[#E7F5FF]'
                            }`}
                          >
                            {language === 'hi' && note.topicHi ? note.topicHi : note.topic}
                          </h4>
                        </div>
                        <p
                          className={`mt-2.5 text-xs sm:text-[13px] leading-relaxed ${
                            isVedicModern ? 'text-[#4E4940]' : 'text-[#CBD8EB]'
                          } ${language === 'hi' ? 'font-devanagari' : ''}`}
                        >
                          <AnnotatedScienceText
                            text={language === 'hi' && note.detailHi ? note.detailHi : note.detail}
                            isGlossaryEnabled={isAutoGlossaryActive}
                            onSelectTerm={handleSelectGlossaryTerm}
                          />
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <SectionCalligraphyDivider tone="cyan" />

              {/* Experimental Anchors */}
              <div>
                <h2
                  className={`font-display text-2xl font-bold ${
                    isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF8EC]'
                  }`}
                >
                  {t('Experimental & Observational Anchors', 'प्रायोगिक एवं अवलोकनात्मक आधार')}
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {(language === 'hi' && entry.anchorsHi && entry.anchorsHi.length > 0
                    ? entry.anchorsHi
                    : entry.anchors
                  ).map((anchor) => (
                    <div
                      key={anchor.label}
                      className={`rounded-2xl border p-4 ${
                        isVedicModern
                          ? 'border-[#D3DBD6] bg-[#FBF9F4]'
                          : 'border-[#38D4FF]/20 bg-[#08101C]/80'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span
                          className={`font-devanagari text-xs font-medium ${
                            isVedicModern ? 'text-[#5C564D]' : 'text-[#A3B4CE]'
                          }`}
                        >
                          {anchor.label}
                        </span>
                        <span
                          className={`font-mono text-sm font-semibold tabular-nums ${
                            isVedicModern ? 'text-[#154734]' : 'text-[#B8F0FF]'
                          }`}
                        >
                          {anchor.value}
                        </span>
                      </div>
                      <p
                        className={`mt-2 text-sm leading-relaxed ${
                          isVedicModern ? 'text-[#2A2620]' : 'text-[#D4DFEE]'
                        } ${language === 'hi' ? 'font-devanagari' : ''}`}
                      >
                        {anchor.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Research Horizon */}
              <div
                className={`border-t pt-5 ${
                  isVedicModern ? 'border-[#D3DBD6]' : 'border-[#38D4FF]/16'
                }`}
              >
                <p
                  className={`font-devanagari text-xs font-semibold ${
                    isVedicModern ? 'text-[#154734]' : 'text-[#82E2FF]'
                  }`}
                >
                  {t('Active Research Frontier', 'सक्रिय अनुसंधान सीमा')}
                </p>
                <p
                  className={`mt-2 max-w-[65ch] ${
                    language === 'hi' ? 'font-devanagari' : ''
                  } ${isVedicModern ? 'text-[#2A2620]' : 'text-[#E4EEF9]'} ${chamberScale.prose}`}
                >
                  {language === 'hi' && entry.researchHorizonHi
                    ? entry.researchHorizonHi
                    : entry.researchHorizon}
                </p>
              </div>
            </motion.article>
          )}

          {/* Same-Realm Related Entries */}
          {relatedEntries.length > 0 && (
            <section
              aria-label={t('Related entries', 'संबंधित प्रविष्टियाँ')}
              className={`mt-10 border-t pt-7 ${
                isVedicModern ? 'border-[#E2D9C8]' : 'border-white/[0.09]'
              }`}
            >
              <h3
                className={`font-display text-xl font-bold ${
                  isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF8EC]'
                }`}
              >
                {isVanmaya
                  ? t('Continue in Vāṇmaya', 'वाङ्मय में आगे पढ़ें')
                  : t('Continue in Science', 'विज्ञान में आगे पढ़ें')}
              </h3>
              <div className="android-shelf-rail -mx-4 flex gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 sm:pb-0">
                <AnimatePresence mode="popLayout">
                  {relatedEntries.map((rel) => (
                    <motion.button
                      key={rel.id}
                      type="button"
                      initial={{opacity: 0, y: 12}}
                      animate={{opacity: 1, y: 0}}
                      exit={{opacity: 0, y: -12, scale: 0.97}}
                      whileHover={{y: -5, scale: 1.025}}
                      whileTap={{scale: 0.96}}
                      transition={{duration: 0.22, ease: 'easeOut'}}
                      onClick={() => onSelectRelated(rel)}
                      className={`android-shelf-item group relative flex w-[72vw] max-w-[260px] shrink-0 flex-col overflow-hidden rounded-2xl border text-left transition-all sm:w-auto sm:max-w-none ${
                        isVedicModern
                          ? isVanmaya
                            ? 'border-[#D8CEBC] bg-[#FBF9F4] hover:border-[#8A6529] hover:shadow-[0_12px_28px_rgba(28,27,24,0.1)]'
                            : 'border-[#D3DBD6] bg-[#FBF9F4] hover:border-[#154734] hover:shadow-[0_12px_28px_rgba(21,71,52,0.1)]'
                          : isVanmaya
                            ? 'bg-[#0A0E18]/88 border-[#F2B84B]/24 hover:border-[#F2B84B] hover:shadow-[0_12px_28px_rgba(242,184,75,0.22)]'
                            : 'bg-[#0A0E18]/88 border-[#38D4FF]/24 hover:border-[#38D4FF] hover:shadow-[0_12px_28px_rgba(56,212,255,0.22)]'
                      }`}
                    >
                      <div
                        className={`relative aspect-[16/9] w-full overflow-hidden ${
                          isVedicModern ? 'bg-[#EFE8DA]' : 'bg-[#060912]'
                        }`}
                      >
                        <ResilientImage
                          src={rel.imageUrl}
                          alt={rel.imageAlt}
                          objectPosition={rel.imageFocus || 'center'}
                          fallbackTitle={rel.title}
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <div
                          aria-hidden="true"
                          className={`absolute inset-0 ${
                            isVedicModern
                              ? 'bg-gradient-to-t from-[#1C1B18]/40 via-transparent to-transparent'
                              : 'bg-gradient-to-t from-[#0A0E18] via-[#0A0E18]/35 to-transparent'
                          }`}
                        />
                      </div>
                      <div className="relative z-10 flex flex-1 flex-col p-4">
                        <span
                          className={`font-mono text-xs tabular-nums font-semibold ${
                            isVedicModern
                              ? isVanmaya
                                ? 'text-[#8A6529]'
                                : 'text-[#154734]'
                              : isVanmaya
                                ? 'text-[#F5C96B]'
                                : 'text-[#7CE4FF]'
                          }`}
                        >
                          {rel.indexLabel} ◇{' '}
                          {language === 'hi' && rel.categoryLabelHi
                            ? rel.categoryLabelHi
                            : rel.categoryLabel}
                        </span>
                        <span
                          className={`mt-1.5 font-display text-lg font-bold leading-snug ${
                            isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF8EC]'
                          }`}
                        >
                          {language === 'hi' && rel.titleHi ? rel.titleHi : rel.title}
                        </span>
                      </div>
                    </motion.button>
                  ))}
                </AnimatePresence>
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Interactive Scientific Auto-Glossary Popover */}
      <AutoGlossaryPopover
        term={activeGlossaryTerm}
        onClose={handleCloseGlossaryPopover}
        onSelectTerm={handleSelectGlossaryTerm}
        onOpenFullGlossary={handleOpenFullGlossary}
      />

      {/* Complete Scientific Glossary Modal */}
      <FullGlossaryModal
        isOpen={isFullGlossaryOpen}
        onClose={handleCloseFullGlossary}
        onSelectTerm={handleSelectGlossaryTerm}
      />

      {/* Docked Android Bottom Reader Thumb Bar (< sm, outside Hub pickers) */}
      {!isShowingSubCollectionHub && (
        <nav
          aria-label={t('Scripture reader controls', 'पठन नियंत्रण')}
          className={`fixed inset-x-0 bottom-0 z-40 border-t pb-safe transition-transform duration-200 will-change-transform sm:hidden ${
            isImmersiveMode
              ? 'pointer-events-none translate-y-full opacity-0'
              : 'translate-y-0 opacity-100'
          } ${
            isVedicModern
              ? 'border-[#D8CEBC] bg-[#FBF9F4]/[0.98] text-[#1C1B18] shadow-[0_-4px_16px_rgba(28,27,24,0.1)]'
              : 'border-white/[0.1] bg-[#05070D]/[0.98] text-[#FFF8EC] shadow-[0_-6px_18px_rgba(0,0,0,0.68)]'
          }`}
        >
          {activeVerses.length > 0 ? (
            (() => {
              const secIdx = verseSections.findIndex((s) => s.key === selectedSectionKey);
              const prevSec = secIdx > 0 ? verseSections[secIdx - 1] : null;
              const nextSec =
                secIdx >= 0 && secIdx < verseSections.length - 1 ? verseSections[secIdx + 1] : null;
              const canPrev =
                selectedVerseFilter !== 'all' ? selectedVerseFilter > 0 : Boolean(prevSec);
              const canNext =
                selectedVerseFilter !== 'all'
                  ? selectedVerseFilter < activeVerses.length - 1
                  : Boolean(nextSec);

              const handlePrev = () => {
                if (selectedVerseFilter !== 'all') {
                  if (selectedVerseFilter <= 0) return;
                  const prevIdx = selectedVerseFilter - 1;
                  setSelectedVerseFilter(prevIdx);
                  const prevS = activeVerses[prevIdx]?.section;
                  if (hasMultipleSections && prevS) setSelectedSectionKey(prevS);
                } else if (prevSec) {
                  setSelectedSectionKey(prevSec.key);
                }
                scrollRef.current?.scrollTo({top: 160, behavior: 'smooth'});
              };

              const handleNext = () => {
                if (selectedVerseFilter !== 'all') {
                  if (selectedVerseFilter >= activeVerses.length - 1) return;
                  const nextIdx = selectedVerseFilter + 1;
                  setSelectedVerseFilter(nextIdx);
                  const nextS = activeVerses[nextIdx]?.section;
                  if (hasMultipleSections && nextS) setSelectedSectionKey(nextS);
                } else if (nextSec) {
                  setSelectedSectionKey(nextSec.key);
                }
                scrollRef.current?.scrollTo({top: 160, behavior: 'smooth'});
              };

              return (
                <div className="flex h-14 items-center justify-between gap-1.5 px-2">
                  <button
                    type="button"
                    disabled={!canPrev}
                    onClick={handlePrev}
                    aria-label={t('Previous', 'पिछला')}
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors disabled:opacity-30 ${
                      isVedicModern ? 'active:bg-black/10' : 'active:bg-white/10'
                    }`}
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setMobileIndexTab(hasMultipleSections ? 'sections' : 'verses');
                      setIsMobileIndexSheetOpen(true);
                    }}
                    className={`flex h-10 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-xl border px-3 text-xs font-semibold ${
                      isVedicModern
                        ? 'border-[#C9B38C] bg-[#F3EDE0] text-[#8A6529]'
                        : 'border-[#F2B84B]/28 bg-[#F2B84B]/10 text-[#FFE29E]'
                    }`}
                  >
                    <List className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate font-devanagari">
                      {selectedVerseFilter !== 'all'
                        ? `${selectedVerseFilter + 1}/${activeVerses.length}`
                        : hasMultipleSections && selectedSectionKey !== 'all'
                          ? `${secIdx + 1}/${verseSections.length}`
                          : t(`Index (${activeVerses.length})`, `सूची (${activeVerses.length})`)}
                    </span>
                  </button>

                  {isSupported && (
                    <button
                      type="button"
                      onClick={handleToggleTts}
                      className={`flex h-10 shrink-0 items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold transition-colors ${
                        isPlaying || isLoading
                          ? isVedicModern
                            ? 'bg-[#8A6529] text-[#FBF9F4]'
                            : 'bg-[#F2B84B] text-[#140D04]'
                          : isVedicModern
                            ? 'border border-[#C9B38C] bg-[#F3EDE0] text-[#8A6529]'
                            : 'border border-[#F2B84B]/35 bg-[#F2B84B]/15 text-[#FFE29E]'
                      }`}
                    >
                      {isLoading ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : isPlaying ? (
                        <Pause className="h-3.5 w-3.5" />
                      ) : (
                        <Play className="h-3.5 w-3.5" />
                      )}
                      <span>
                        {isPlaying
                          ? t('Pause', 'रोकें')
                          : isPaused
                            ? t('Resume', 'जारी')
                            : t('Recite', 'सुनें')}
                      </span>
                    </button>
                  )}

                  <button
                    type="button"
                    disabled={!canNext}
                    onClick={handleNext}
                    aria-label={t('Next', 'अगला')}
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors disabled:opacity-30 ${
                      isVedicModern ? 'active:bg-black/10' : 'active:bg-white/10'
                    }`}
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              );
            })()
          ) : (
            <div className="flex h-14 items-center justify-between gap-2 px-3">
              <button
                type="button"
                onClick={() => setIsMobileControlsSheetOpen(true)}
                className={`flex h-10 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold ${
                  isVedicModern
                    ? 'border-[#D8CEBC] bg-[#F3EDE0] text-[#1C1B18]'
                    : 'border-white/15 bg-white/[0.05] text-[#E2E8F0]'
                }`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>{t('Format', 'प्रारूप')}</span>
              </button>

              {isSupported && (
                <button
                  type="button"
                  onClick={handleToggleTts}
                  className={`flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl px-4 text-xs font-semibold ${
                    isVedicModern
                      ? isVanmaya
                        ? 'bg-[#8A6529] text-[#FBF9F4]'
                        : 'bg-[#154734] text-[#FBF9F4]'
                      : isVanmaya
                        ? 'bg-[#F2B84B] text-[#140D04]'
                        : 'bg-[#38D4FF] text-[#04101C]'
                  }`}
                >
                  {isLoading ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : isPlaying ? (
                    <Pause className="h-3.5 w-3.5" />
                  ) : (
                    <Volume2 className="h-3.5 w-3.5" />
                  )}
                  <span>
                    {isPlaying
                      ? t('Pause Narration', 'वाचन रोकें')
                      : t('Listen', 'श्रवण पाठ')}
                  </span>
                </button>
              )}
            </div>
          )}
        </nav>
      )}

      {/* Mobile Reader Controls, Typography & Audio Bottom Sheet */}
      <MobileBottomSheet
        isOpen={isMobileControlsSheetOpen}
        onClose={() => setIsMobileControlsSheetOpen(false)}
        title={t('Reading Controls', 'पठन एवं श्रवण सेटिंग्स')}
        subtitle={displayTitle}
        tone={isVanmaya ? 'gold' : 'cyan'}
      >
        <div className="space-y-5">
          {/* Language */}
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#9BA8BE]">
              {t('Reading Language', 'पठन भाषा')}
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setLanguage('hi')}
                className={`min-h-[44px] rounded-2xl border px-4 py-2 font-devanagari text-sm font-semibold ${
                  language === 'hi'
                    ? isVedicModern
                      ? isVanmaya
                        ? 'border-[#8A6529] bg-[#8A6529] text-[#FBF9F4]'
                        : 'border-[#154734] bg-[#154734] text-[#FBF9F4]'
                      : isVanmaya
                        ? 'border-[#F2B84B] bg-[#F2B84B] text-[#140D04]'
                        : 'border-[#38D4FF] bg-[#38D4FF] text-[#04101C]'
                    : isVedicModern
                      ? 'border-[#D8CEBC] bg-[#F3EDE0] text-[#1C1B18]'
                      : 'border-white/12 bg-white/[0.04] text-[#CBD5E1]'
                }`}
              >
                हिन्दी
              </button>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`min-h-[44px] rounded-2xl border px-4 py-2 text-sm font-semibold ${
                  language === 'en'
                    ? isVedicModern
                      ? isVanmaya
                        ? 'border-[#8A6529] bg-[#8A6529] text-[#FBF9F4]'
                        : 'border-[#154734] bg-[#154734] text-[#FBF9F4]'
                      : isVanmaya
                        ? 'border-[#F2B84B] bg-[#F2B84B] text-[#140D04]'
                        : 'border-[#38D4FF] bg-[#38D4FF] text-[#04101C]'
                    : isVedicModern
                      ? 'border-[#D8CEBC] bg-[#F3EDE0] text-[#1C1B18]'
                      : 'border-white/12 bg-white/[0.04] text-[#CBD5E1]'
                }`}
              >
                English
              </button>
            </div>
          </div>

          {/* Font Size */}
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#9BA8BE]">
              {t('Text Size', 'अक्षर का आकार')}
            </p>
            <div className="grid grid-cols-3 gap-2">
              {(['normal', 'large', 'xlarge'] as const).map((sz, i) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setChamberFontSize(sz)}
                  className={`min-h-[44px] rounded-2xl border px-3 py-2 text-sm font-semibold ${
                    chamberFontSize === sz
                      ? isVedicModern
                        ? isVanmaya
                          ? 'border-[#8A6529] bg-[#8A6529] text-[#FBF9F4]'
                          : 'border-[#154734] bg-[#154734] text-[#FBF9F4]'
                        : isVanmaya
                          ? 'border-[#F2B84B] bg-[#F2B84B] text-[#140D04]'
                          : 'border-[#38D4FF] bg-[#38D4FF] text-[#04101C]'
                      : isVedicModern
                        ? 'border-[#D8CEBC] bg-[#F3EDE0] text-[#1C1B18]'
                        : 'border-white/12 bg-white/[0.04] text-[#CBD5E1]'
                  }`}
                >
                  {i === 0 ? 'A' : i === 1 ? 'A+' : 'A++'}
                </button>
              ))}
            </div>
          </div>

          {/* Realm-Specific Toggles */}
          {isVanmaya ? (
            <div className="space-y-3">
              <div>
                <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#9BA8BE]">
                  {t('Mantra Layout', 'मन्त्र पठन विन्यास')}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setMantraLayoutMode('pada')}
                    className={`min-h-[42px] rounded-2xl border px-3 py-2 text-xs font-semibold ${
                      mantraLayoutMode === 'pada'
                        ? isVedicModern
                          ? 'border-[#8A6529] bg-[#8A6529] text-[#FBF9F4]'
                          : 'border-[#F2B84B] bg-[#F2B84B] text-[#140D04]'
                        : isVedicModern
                          ? 'border-[#D8CEBC] bg-[#F3EDE0] text-[#1C1B18]'
                          : 'border-white/12 bg-white/[0.04] text-[#CBD5E1]'
                    }`}
                  >
                    {t('Pāda-Arth (Line by Line)', 'पाद-अर्थ')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setMantraLayoutMode('continuous')}
                    className={`min-h-[42px] rounded-2xl border px-3 py-2 text-xs font-semibold ${
                      mantraLayoutMode === 'continuous'
                        ? isVedicModern
                          ? 'border-[#8A6529] bg-[#8A6529] text-[#FBF9F4]'
                          : 'border-[#F2B84B] bg-[#F2B84B] text-[#140D04]'
                        : isVedicModern
                          ? 'border-[#D8CEBC] bg-[#F3EDE0] text-[#1C1B18]'
                          : 'border-white/12 bg-white/[0.04] text-[#CBD5E1]'
                    }`}
                  >
                    {t('Full Mantra', 'सम्पूर्ण मन्त्र')}
                  </button>
                </div>
              </div>

              <div>
                <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#9BA8BE]">
                  {t('Script & Linguistic Layers', 'लिपि एवं शब्द-विश्लेषण')}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setShowTranslit((prev) => !prev)}
                    className={`min-h-[42px] rounded-2xl border px-3 py-2 text-xs font-semibold ${
                      showTranslit
                        ? isVedicModern
                          ? 'border-[#8A6529]/60 bg-[#EFE3CC] text-[#7A561F]'
                          : 'border-[#F2B84B]/50 bg-[#F2B84B]/18 text-[#FFE39F]'
                        : isVedicModern
                          ? 'border-[#D8CEBC] bg-[#F3EDE0] text-[#5C564D]'
                          : 'border-white/12 bg-white/[0.04] text-[#9DA8BC]'
                    }`}
                  >
                    {t('IAST Transliteration', 'रोमन लिपि')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowPadacheda((prev) => !prev)}
                    className={`min-h-[42px] rounded-2xl border px-3 py-2 text-xs font-semibold ${
                      showPadacheda
                        ? isVedicModern
                          ? 'border-[#8A6529]/60 bg-[#EFE3CC] text-[#7A561F]'
                          : 'border-[#F2B84B]/50 bg-[#F2B84B]/18 text-[#FFE39F]'
                        : isVedicModern
                          ? 'border-[#D8CEBC] bg-[#F3EDE0] text-[#5C564D]'
                          : 'border-white/12 bg-white/[0.04] text-[#9DA8BC]'
                    }`}
                  >
                    {t('Padacheda', 'पदच्छेद')}
                  </button>
                  {hasSvaraAccents && (
                    <button
                      type="button"
                      onClick={() => setShowSvaras((prev) => !prev)}
                      className={`col-span-2 min-h-[42px] rounded-2xl border px-3 py-2 text-xs font-semibold ${
                        showSvaras
                          ? isVedicModern
                            ? 'border-[#8A6529]/60 bg-[#EFE3CC] text-[#7A561F]'
                            : 'border-[#F2B84B]/50 bg-[#F2B84B]/18 text-[#FFE39F]'
                          : isVedicModern
                            ? 'border-[#D8CEBC] bg-[#F3EDE0] text-[#5C564D]'
                            : 'border-white/12 bg-white/[0.04] text-[#9DA8BC]'
                      }`}
                    >
                      {t('Vedic Svaras (Pitch Marks)', 'वैदिक स्वर चिह्नांकन')}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setIsAutoGlossaryActive((prev) => !prev)}
                className={`min-h-[44px] rounded-2xl border px-3 py-2 text-xs font-semibold ${
                  isAutoGlossaryActive
                    ? isVedicModern
                      ? 'border-[#154734]/50 bg-[#E6EFEA] text-[#154734]'
                      : 'border-cyan-400/50 bg-cyan-400/18 text-cyan-200'
                    : isVedicModern
                      ? 'border-[#D8CEBC] bg-[#F3EDE0] text-[#5C564D]'
                      : 'border-white/12 bg-white/[0.04] text-[#9DA8BC]'
                }`}
              >
                {t('Auto-Glossary', 'ऑटो-ग्लोसरी')}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsMobileControlsSheetOpen(false);
                  setIsFullGlossaryOpen(true);
                }}
                className={`min-h-[44px] rounded-2xl border px-3 py-2 text-xs font-semibold ${
                  isVedicModern
                    ? 'border-[#D8CEBC] bg-[#F3EDE0] text-[#1C1B18]'
                    : 'border-white/12 bg-white/[0.04] text-[#E2E8F0]'
                }`}
              >
                {t('All Terms (45+)', 'समग्र शब्दावली')}
              </button>
            </div>
          )}

          {/* Eye-Comfort Low-Glare Mode */}
          <div>
            <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[#9BA8BE]">
              {t('Eye Comfort Preset', 'नेत्र-सुकून पठन रूप')}
            </p>
            <button
              type="button"
              onClick={toggleLowGlare}
              aria-pressed={isLowGlare}
              className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-2xl border px-4 py-2.5 text-left text-xs font-semibold transition-colors ${
                isLowGlare
                  ? isVedicModern
                    ? 'border-[#8A6529] bg-[#EFE3CC] text-[#7A561F]'
                    : 'border-[#F2B84B]/55 bg-[#F2B84B]/18 text-[#FFE39F]'
                  : isVedicModern
                    ? 'border-[#D8CEBC] bg-[#F3EDE0] text-[#4E4940]'
                    : 'border-white/12 bg-white/[0.04] text-[#CBD5E1]'
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <Eye className="h-4 w-4 shrink-0" />
                <span>
                  {t('Warm Low-Glare Tint', 'मृदु लो-ग्लेयर (नेत्र-सुकून)')}
                </span>
              </span>
              <span className="font-mono text-[11px] font-bold">
                {isLowGlare ? t('ON', 'चालू') : t('OFF', 'बन्द')}
              </span>
            </button>
          </div>

          {/* Voice Speed & Controls */}
          {isSupported && (
            <div className="space-y-2.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#9BA8BE]">
                {t('Audio Speed & Playback', 'वाचन गति एवं श्रवण')}
              </p>
              <div className="flex items-center gap-2">
                {([0.8, 1.0, 1.2] as const).map((spd) => (
                  <button
                    key={spd}
                    type="button"
                    onClick={() => setSpeed(spd)}
                    className={`min-h-[42px] flex-1 rounded-2xl border font-mono text-xs font-semibold ${
                      speed === spd
                        ? isVedicModern
                          ? isVanmaya
                            ? 'border-[#8A6529] bg-[#8A6529] text-[#FBF9F4]'
                            : 'border-[#154734] bg-[#154734] text-[#FBF9F4]'
                          : isVanmaya
                            ? 'border-[#F2B84B] bg-[#F2B84B] text-[#140E05]'
                            : 'border-[#38D4FF] bg-[#38D4FF] text-[#04101C]'
                        : isVedicModern
                          ? 'border-[#D8CEBC] bg-[#F3EDE0] text-[#4E4940]'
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
                    aria-label={t('Stop audio', 'वाचन रोकें')}
                    className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-2xl border border-red-400/35 bg-red-500/15 text-red-400"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                )}
              </div>

              {activeVerses.length > 1 && (
                <button
                  type="button"
                  onClick={toggleAutoPlayNextMantra}
                  aria-pressed={autoPlayNextMantra}
                  className={`flex min-h-[42px] w-full items-center justify-between gap-3 rounded-2xl border px-4 py-2 text-xs font-semibold transition-colors ${
                    autoPlayNextMantra
                      ? isVedicModern
                        ? 'border-[#8A6529]/55 bg-[#EFE3CC] text-[#7A561F]'
                        : 'border-[#F2B84B]/50 bg-[#F2B84B]/18 text-[#FFE39F]'
                      : isVedicModern
                        ? 'border-[#D8CEBC] bg-[#F3EDE0] text-[#5C564D]'
                        : 'border-white/12 bg-white/[0.04] text-[#9DA8BC]'
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <Repeat className="h-3.5 w-3.5 shrink-0" />
                    <span>{t('Continuous Auto-Next Mantra', 'निरन्तर अगला मन्त्र पाठ')}</span>
                  </span>
                  <span className="font-mono text-[11px] font-bold">
                    {autoPlayNextMantra ? t('ON', 'चालू') : t('OFF', 'बन्द')}
                  </span>
                </button>
              )}
            </div>
          )}
        </div>
      </MobileBottomSheet>

      {/* Mobile Section / Sūkta / Mantra Navigator Bottom Sheet */}
      <MobileBottomSheet
        isOpen={isMobileIndexSheetOpen}
        onClose={() => setIsMobileIndexSheetOpen(false)}
        title={
          isBhagavadGitaActive || isVasisthaGitaActive
            ? t('Adhyāya & Śloka Index', 'अध्याय एवं श्लोक सूची')
            : hasMultipleSections
              ? t('Sūkta & Mantra Index', 'सूक्त एवं मन्त्र सूची')
              : t('Mantra Selector', 'मन्त्र चयनिका')
        }
        subtitle={displayTitle}
        tone="gold"
      >
        <div className="space-y-4">
          {hasMultipleSections && (
            <div
              className={`grid grid-cols-2 rounded-2xl border p-1 ${
                isVedicModern ? 'border-[#D8CEBC] bg-[#F3EDE0]' : 'border-white/12 bg-white/[0.04]'
              }`}
            >
              <button
                type="button"
                onClick={() => setMobileIndexTab('sections')}
                className={`min-h-[38px] rounded-xl text-xs font-semibold ${
                  mobileIndexTab === 'sections'
                    ? isVedicModern
                      ? 'bg-[#8A6529] text-[#FBF9F4]'
                      : 'bg-[#F2B84B] text-[#140D04]'
                    : 'opacity-75'
                }`}
              >
                {isBhagavadGitaActive || isVasisthaGitaActive
                  ? t(`Chapters (${verseSections.length})`, `अध्याय (${verseSections.length})`)
                  : t(`Sections (${verseSections.length})`, `सूक्त / खण्ड (${verseSections.length})`)}
              </button>
              <button
                type="button"
                onClick={() => setMobileIndexTab('verses')}
                className={`min-h-[38px] rounded-xl text-xs font-semibold ${
                  mobileIndexTab === 'verses'
                    ? isVedicModern
                      ? 'bg-[#8A6529] text-[#FBF9F4]'
                      : 'bg-[#F2B84B] text-[#140D04]'
                    : 'opacity-75'
                }`}
              >
                {t(`Mantras (${activeSectionIndices.length})`, `मन्त्र (${activeSectionIndices.length})`)}
              </button>
            </div>
          )}

          {(!hasMultipleSections || mobileIndexTab === 'verses') ? (
            <div className="space-y-3">
              {/* Direct Mantra Search / Number Jump */}
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 opacity-60" />
                <input
                  type="text"
                  value={mantraJumpQuery}
                  onChange={(e) => setMantraJumpQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && filteredMantraIndices.length > 0) {
                      setSelectedVerseFilter(filteredMantraIndices[0]);
                      setIsMobileIndexSheetOpen(false);
                      scrollRef.current?.scrollTo({top: 160, behavior: 'auto'});
                    }
                  }}
                  placeholder={t('Jump by # or search word...', 'संख्या (#) या शब्द से खोजें...')}
                  className={`h-10 w-full rounded-2xl border pr-9 pl-9 font-devanagari text-xs focus:outline-none ${
                    isVedicModern
                      ? 'border-[#D8CEBC] bg-[#F3EDE0] text-[#1C1B18]'
                      : 'border-white/14 bg-white/[0.05] text-[#FFF8EC]'
                  }`}
                />
                {mantraJumpQuery && (
                  <button
                    type="button"
                    onClick={() => setMantraJumpQuery('')}
                    aria-label={t('Clear search', 'खोज मिटाएँ')}
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 opacity-70"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedVerseFilter('all');
                  setMantraJumpQuery('');
                  setIsMobileIndexSheetOpen(false);
                }}
                className={`min-h-[42px] w-full rounded-2xl border px-4 py-2 text-xs font-semibold ${
                  selectedVerseFilter === 'all'
                    ? isVedicModern
                      ? 'border-[#8A6529] bg-[#8A6529] text-[#FBF9F4]'
                      : 'border-[#F2B84B] bg-[#F2B84B] text-[#140D04]'
                    : isVedicModern
                      ? 'border-[#D8CEBC] bg-[#F3EDE0] text-[#1C1B18]'
                      : 'border-white/12 bg-white/[0.04] text-[#E2E8F0]'
                }`}
              >
                {t(`Read All (${activeSectionIndices.length})`, `सम्पूर्ण पाठ (${activeSectionIndices.length})`)}
              </button>

              {mantraJumpQuery.trim() ? (
                <div className="space-y-1.5">
                  {filteredMantraIndices.length === 0 ? (
                    <p className="py-4 text-center text-xs opacity-65">
                      {t('No matching mantras in this section.', 'इस खण्ड में कोई मेल खाता मन्त्र नहीं मिला।')}
                    </p>
                  ) : (
                    filteredMantraIndices.slice(0, 40).map((globalIdx) => {
                      const v = activeVerses[globalIdx];
                      if (!v) return null;
                      const isActive = selectedVerseFilter === globalIdx;
                      return (
                        <button
                          key={v.id}
                          type="button"
                          onClick={() => {
                            setSelectedVerseFilter(globalIdx);
                            setIsMobileIndexSheetOpen(false);
                            scrollRef.current?.scrollTo({top: 160, behavior: 'auto'});
                          }}
                          className={`flex w-full items-center justify-between gap-2.5 rounded-2xl border px-3 py-2.5 text-left ${
                            isActive
                              ? isVedicModern
                                ? 'border-[#8A6529] bg-[#8A6529] text-[#FBF9F4]'
                                : 'border-[#F2B84B] bg-[#F2B84B] text-[#140D04]'
                              : isVedicModern
                                ? 'border-[#D8CEBC] bg-[#F3EDE0] text-[#1C1B18]'
                                : 'border-white/12 bg-white/[0.04] text-[#E6DEC8]'
                          }`}
                        >
                          <div className="min-w-0 flex-1">
                            <p className="font-mono text-[11px] font-bold">
                              {v.verseNumber || `#${globalIdx + 1}`}
                            </p>
                            <p className="mt-0.5 truncate font-devanagari text-xs opacity-85">
                              {v.sanskritDevanagari}
                            </p>
                          </div>
                          <ChevronRight className="h-4 w-4 shrink-0 opacity-60" />
                        </button>
                      );
                    })
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-4 gap-2">
                  {activeSectionIndices.map((globalIdx) => {
                    const v = activeVerses[globalIdx];
                    if (!v) return null;
                    const isActive = selectedVerseFilter === globalIdx;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => {
                          setSelectedVerseFilter(globalIdx);
                          setIsMobileIndexSheetOpen(false);
                          scrollRef.current?.scrollTo({top: 160, behavior: 'auto'});
                        }}
                        className={`index-row-contain min-h-[42px] rounded-xl border px-2 py-1.5 font-devanagari text-xs font-semibold ${
                          isActive
                            ? isVedicModern
                              ? 'border-[#8A6529] bg-[#8A6529] text-[#FBF9F4]'
                              : 'border-[#F2B84B] bg-[#F2B84B] text-[#140D04]'
                            : isVedicModern
                              ? 'border-[#D8CEBC] bg-[#F3EDE0] text-[#4E4940]'
                              : 'border-white/12 bg-white/[0.04] text-[#E6DEC8]'
                        }`}
                      >
                        {v.verseNumber || `#${globalIdx + 1}`}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 opacity-60" />
                <input
                  type="text"
                  value={sectionSearchQuery}
                  onChange={(e) => setSectionSearchQuery(e.target.value)}
                  placeholder={t('Filter by # or name...', 'संख्या या नाम से खोजें...')}
                  className={`h-10 w-full rounded-2xl border pr-3 pl-9 font-devanagari text-xs focus:outline-none ${
                    isVedicModern
                      ? 'border-[#D8CEBC] bg-[#F3EDE0] text-[#1C1B18]'
                      : 'border-white/14 bg-white/[0.05] text-[#FFF8EC]'
                  }`}
                />
              </div>

              {allowShowAllSections && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedSectionKey('all');
                    setSelectedVerseFilter('all');
                    setIsMobileIndexSheetOpen(false);
                  }}
                  className={`min-h-[42px] w-full rounded-2xl border px-4 py-2 text-xs font-semibold ${
                    selectedSectionKey === 'all'
                      ? isVedicModern
                        ? 'border-[#8A6529] bg-[#8A6529] text-[#FBF9F4]'
                        : 'border-[#F2B84B] bg-[#F2B84B] text-[#140D04]'
                      : isVedicModern
                        ? 'border-[#D8CEBC] bg-[#F3EDE0] text-[#1C1B18]'
                        : 'border-white/12 bg-white/[0.04] text-[#E2E8F0]'
                  }`}
                >
                  {t(`All Sections (${activeVerses.length})`, `सम्पूर्ण (${activeVerses.length})`)}
                </button>
              )}

              <div className="space-y-1.5">
                {(sectionSearchQuery.trim() ? filteredSectionsForSearch : verseSections).map((sec) => {
                  const isActive = selectedSectionKey === sec.key;
                  return (
                    <button
                      key={sec.key}
                      type="button"
                      onClick={() => {
                        setSelectedSectionKey(sec.key);
                        setSelectedVerseFilter('all');
                        setSectionSearchQuery('');
                        setIsMobileIndexSheetOpen(false);
                        scrollRef.current?.scrollTo({top: 160, behavior: 'auto'});
                      }}
                      className={`index-row-contain flex min-h-[46px] w-full items-center justify-between gap-2 rounded-2xl border px-3.5 py-2.5 text-left font-devanagari text-xs font-semibold ${
                        isActive
                          ? isVedicModern
                            ? 'border-[#8A6529] bg-[#8A6529] text-[#FBF9F4]'
                            : 'border-[#F2B84B]/70 bg-[#F2B84B]/18 text-[#FFF3D1]'
                          : isVedicModern
                            ? 'border-[#D8CEBC] bg-[#F3EDE0] text-[#1C1B18]'
                            : 'border-white/10 bg-white/[0.03] text-[#E2E8F0]'
                      }`}
                    >
                      <span className="truncate">{language === 'hi' ? sec.labelHi : sec.labelEn}</span>
                      <span className="shrink-0 font-mono text-[11px] opacity-75">({sec.indices.length})</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </MobileBottomSheet>
    </motion.div>
  );
});

