import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {
  Atom,
  BookOpen,
  Brain,
  Check,
  Compass,
  Dna,
  ExternalLink,
  Orbit,
  Sparkles,
  Volume2,
  Waves,
  X,
} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {
  GLOSSARY_LOOKUP,
  GlossaryTerm,
  SCIENCE_GLOSSARY_TERMS,
} from '../data/scienceGlossary';
import {useLanguage} from '../context/LanguageContext';
import {useTheme} from '../context/ThemeContext';

interface AutoGlossaryPopoverProps {
  term: GlossaryTerm | null;
  anchorRect?: DOMRect | null;
  onClose: () => void;
  onSelectTerm?: (term: GlossaryTerm) => void;
  onOpenFullGlossary?: () => void;
}

export function AutoGlossaryPopover({
  term,
  onClose,
  onSelectTerm,
  onOpenFullGlossary,
}: AutoGlossaryPopoverProps) {
  const {language, t} = useLanguage();
  const {isVedicModern} = useTheme();
  const popoverRef = useRef<HTMLDivElement>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    const timer = setTimeout(() => {
      document.addEventListener('pointerdown', handlePointerDown);
    }, 50);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [onClose]);

  const handleSpeakDefinition = useCallback(() => {
    if (!term || typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    window.speechSynthesis.cancel();
    if (isPlayingAudio) {
      setIsPlayingAudio(false);
      return;
    }

    const textToSpeak =
      language === 'hi'
        ? `${term.termHi}। ${term.definitionHi}।`
        : `${term.term}. ${term.definition}`;

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.lang = language === 'hi' ? 'hi-IN' : 'en-US';
    utterance.rate = 0.92;
    utterance.pitch = 0.98;

    utterance.onstart = () => setIsPlayingAudio(true);
    utterance.onend = () => setIsPlayingAudio(false);
    utterance.onerror = () => setIsPlayingAudio(false);

    window.speechSynthesis.speak(utterance);
  }, [term, language, isPlayingAudio]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [term]);

  const handleCopyTerm = () => {
    if (!term) return;
    const text = `${term.term} (${term.termHi}): ${
      language === 'hi' ? term.definitionHi : term.definition
    }`;
    try {
      navigator.clipboard?.writeText?.(text)?.catch?.(() => {});
    } catch {
      // ignore
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!term) return null;

  const categoryIcon = () => {
    if (isVedicModern) {
      switch (term.category) {
        case 'quantum':
          return <Atom className="h-4 w-4 text-[#154734]" />;
        case 'psychology':
          return <Brain className="h-4 w-4 text-[#6B4C7A]" />;
        case 'microbiology':
          return <Dna className="h-4 w-4 text-[#154734]" />;
        case 'oceanography':
          return <Waves className="h-4 w-4 text-[#1E566E]" />;
        case 'astrophysics':
          return <Orbit className="h-4 w-4 text-[#8A6529]" />;
        case 'neuroscience':
          return <Brain className="h-4 w-4 text-[#8C3F4E]" />;
        default:
          return <Compass className="h-4 w-4 text-[#154734]" />;
      }
    }
    switch (term.category) {
      case 'quantum':
        return <Atom className="h-4 w-4 text-cyan-400" />;
      case 'psychology':
        return <Brain className="h-4 w-4 text-purple-400" />;
      case 'microbiology':
        return <Dna className="h-4 w-4 text-emerald-400" />;
      case 'oceanography':
        return <Waves className="h-4 w-4 text-blue-400" />;
      case 'astrophysics':
        return <Orbit className="h-4 w-4 text-amber-400" />;
      case 'neuroscience':
        return <Brain className="h-4 w-4 text-pink-400" />;
      default:
        return <Compass className="h-4 w-4 text-cyan-400" />;
    }
  };

  const relatedTerms = (term.relatedTermIds || [])
    .map((rId) => GLOSSARY_LOOKUP.get(rId))
    .filter(Boolean) as GlossaryTerm[];

  return (
    <AnimatePresence>
      <div
        className={`fixed inset-0 z-[70] flex items-end justify-center p-0 backdrop-blur-sm sm:items-center sm:p-4 ${
          isVedicModern ? 'bg-[#1C1B18]/45' : 'bg-black/60'
        }`}
      >
        <motion.div
          ref={popoverRef}
          role="dialog"
          aria-modal="true"
          aria-label={language === 'hi' ? term.termHi : term.term}
          initial={{opacity: 0, y: 40}}
          animate={{opacity: 1, y: 0}}
          exit={{opacity: 0, y: 40}}
          transition={{type: 'spring', stiffness: 360, damping: 34}}
          className={
            isVedicModern
              ? 'relative max-h-[86dvh] w-full max-w-lg overflow-y-auto rounded-t-[28px] border-t border-x border-[#C9B38C] bg-[#FBF9F4] p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))] text-left text-[#1C1B18] shadow-[0_-18px_52px_rgba(28,27,24,0.22)] sm:rounded-3xl sm:border sm:p-6'
              : 'relative max-h-[86dvh] w-full max-w-lg overflow-y-auto rounded-t-[28px] border-t border-x border-cyan-400/40 bg-[#06111E]/98 p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))] text-left text-[#E6EEF8] shadow-2xl shadow-cyan-950/80 backdrop-blur-2xl sm:rounded-3xl sm:border sm:p-6'
          }
        >
          <div className="mb-2.5 flex justify-center sm:hidden" aria-hidden="true">
            <div className={`h-1 w-10 rounded-full ${isVedicModern ? 'bg-[#C4B497]' : 'bg-white/25'}`} />
          </div>
          {/* Subtle Top Accent Line */}
          <div
            className={`hidden sm:block absolute inset-x-8 top-0 h-[2px] bg-gradient-to-r from-transparent to-transparent ${
              isVedicModern ? 'via-[#154734]/65' : 'via-cyan-400/80'
            }`}
          />

          {/* Top Bar */}
          <div
            className={`flex items-center justify-between gap-2 border-b pb-3 ${
              isVedicModern ? 'border-[#E2D9C8]' : 'border-white/[0.08]'
            }`}
          >
            <div className="flex items-center gap-2">
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-xl border ${
                  isVedicModern
                    ? 'border-[#154734]/25 bg-[#154734]/8'
                    : 'border-cyan-400/30 bg-cyan-950/40'
                }`}
              >
                {categoryIcon()}
              </span>
              <span
                className={`text-[11px] font-semibold uppercase tracking-wider ${
                  isVedicModern ? 'text-[#154734]' : 'text-cyan-300'
                }`}
              >
                {language === 'hi' && term.disciplineHi ? term.disciplineHi : term.discipline}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleSpeakDefinition}
                title={t('Listen to definition', 'परिभाषा सुनें')}
                aria-label={t('Listen to definition', 'परिभाषा सुनें')}
                className={
                  isVedicModern
                    ? `flex h-8 w-8 items-center justify-center rounded-xl border transition-colors ${
                        isPlayingAudio
                          ? 'border-[#154734] bg-[#154734] text-[#FBF9F4]'
                          : 'border-[#D8CEBC] bg-[#F3EDE0] text-[#154734] hover:border-[#154734]'
                      }`
                    : `flex h-8 w-8 items-center justify-center rounded-xl border transition-colors ${
                        isPlayingAudio
                          ? 'border-cyan-400 bg-cyan-400 text-black'
                          : 'border-white/[0.12] bg-white/[0.04] text-cyan-300 hover:bg-white/[0.1] hover:text-white'
                      }`
                }
              >
                <Volume2 className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={handleCopyTerm}
                title={t('Copy definition', 'परिभाषा कॉपी करें')}
                aria-label={t('Copy definition', 'परिभाषा कॉपी करें')}
                className={
                  isVedicModern
                    ? 'flex h-8 w-8 items-center justify-center rounded-xl border border-[#D8CEBC] bg-[#F3EDE0] text-[#5C564D] transition-colors hover:border-[#8A6529] hover:text-[#1C1B18]'
                    : 'flex h-8 w-8 items-center justify-center rounded-xl border border-white/[0.12] bg-white/[0.04] text-[#A5B4CB] transition-colors hover:bg-white/[0.1] hover:text-white'
                }
              >
                {copied ? (
                  <Check
                    className={`h-4 w-4 ${isVedicModern ? 'text-[#154734]' : 'text-emerald-400'}`}
                  />
                ) : (
                  <ExternalLink className="h-3.5 w-3.5" />
                )}
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label={t('Close definition', 'परिभाषा बन्द करें')}
                className={
                  isVedicModern
                    ? 'flex h-8 w-8 items-center justify-center rounded-xl border border-[#D8CEBC] bg-[#F3EDE0] text-[#5C564D] transition-colors hover:border-[#9B3D26] hover:text-[#9B3D26]'
                    : 'flex h-8 w-8 items-center justify-center rounded-xl border border-white/[0.12] bg-white/[0.04] text-[#A5B4CB] transition-colors hover:bg-red-950/40 hover:text-red-300'
                }
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Term Title & Transliteration */}
          <div className="mt-4">
            <div className="flex flex-wrap items-baseline gap-2.5">
              <h3
                className={`font-display text-xl font-bold sm:text-2xl ${
                  isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFFFFF]'
                }`}
              >
                {language === 'hi' ? term.termHi : term.term}
              </h3>
              <span
                className={`font-mono text-xs ${
                  isVedicModern ? 'text-[#8A6529]' : 'text-cyan-300/80'
                }`}
              >
                {language === 'hi' ? term.term : term.termHi}
              </span>
            </div>
          </div>

          {/* Primary Definition */}
          <div
            className={`mt-3.5 rounded-2xl border p-4 ${
              isVedicModern
                ? 'border-[#D3DBD6] bg-[#F3F6F3]'
                : 'border-cyan-500/20 bg-cyan-950/25'
            }`}
          >
            <p
              className={`text-xs font-semibold uppercase tracking-wider ${
                isVedicModern ? 'text-[#154734]' : 'text-cyan-400/90'
              }`}
            >
              {t('Verified Scientific Definition', 'प्रमाणित वैज्ञानिक परिभाषा')}
            </p>
            <p
              className={`mt-2 text-sm sm:text-[15px] leading-relaxed ${
                isVedicModern ? 'text-[#2A2620]' : 'text-[#EDF4FD]'
              } ${language === 'hi' ? 'font-devanagari' : ''}`}
            >
              {language === 'hi' ? term.definitionHi : term.definition}
            </p>
          </div>

          {/* Key Metric, Formula or Quantitative Anchor */}
          {term.keyMetricOrFormula && (
            <div
              className={`mt-3 flex items-baseline justify-between rounded-xl border px-3.5 py-2.5 ${
                isVedicModern
                  ? 'border-[#C9D8D1] bg-[#ECF3F0]'
                  : 'border-emerald-500/20 bg-emerald-950/20'
              }`}
            >
              <span
                className={`text-xs font-semibold ${
                  isVedicModern ? 'text-[#154734]' : 'text-emerald-300'
                }`}
              >
                {t('Mathematical Anchor / Metric: ', 'गणितीय आधार / सूत्र: ')}
              </span>
              <span
                className={`font-mono text-xs sm:text-sm font-bold ${
                  isVedicModern ? 'text-[#103829]' : 'text-emerald-200'
                }`}
              >
                {language === 'hi' && term.keyMetricOrFormulaHi
                  ? term.keyMetricOrFormulaHi
                  : term.keyMetricOrFormula}
              </span>
            </div>
          )}

          {/* Scientific Significance */}
          {term.significance && (
            <div
              className={`mt-3 rounded-xl border p-3.5 text-xs sm:text-[13px] leading-relaxed ${
                isVedicModern
                  ? 'border-[#DFD2B8] bg-[#F7F1E4]'
                  : 'border-amber-500/20 bg-amber-950/20'
              }`}
            >
              <span
                className={`font-semibold ${
                  isVedicModern ? 'text-[#8A6529]' : 'text-amber-300'
                }`}
              >
                {t('Scientific Significance: ', 'वैज्ञानिक महत्व: ')}
              </span>
              <span
                className={`${isVedicModern ? 'text-[#2E2A24]' : 'text-[#F4ECE1]'} ${
                  language === 'hi' ? 'font-devanagari' : ''
                }`}
              >
                {language === 'hi' && term.significanceHi ? term.significanceHi : term.significance}
              </span>
            </div>
          )}

          {/* Related Terms Navigation */}
          {relatedTerms.length > 0 && (
            <div
              className={`mt-4 border-t pt-3.5 ${
                isVedicModern ? 'border-[#E2D9C8]' : 'border-white/[0.08]'
              }`}
            >
              <p
                className={`text-[11px] font-semibold uppercase tracking-wider ${
                  isVedicModern ? 'text-[#6E6659]' : 'text-[#98A7BE]'
                }`}
              >
                {t('Related Scientific Terms', 'संबंधित वैज्ञानिक शब्दावली')}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {relatedTerms.map((rTerm) => (
                  <button
                    key={rTerm.id}
                    type="button"
                    onClick={() => onSelectTerm?.(rTerm)}
                    className={
                      isVedicModern
                        ? 'group inline-flex items-center gap-1 rounded-lg border border-[#154734]/25 bg-[#F3EDE0] px-2.5 py-1 text-xs text-[#154734] transition-all hover:border-[#154734] hover:bg-[#154734] hover:text-[#FBF9F4]'
                        : 'group inline-flex items-center gap-1 rounded-lg border border-cyan-500/25 bg-cyan-950/30 px-2.5 py-1 text-xs text-cyan-200 transition-all hover:border-cyan-400 hover:bg-cyan-900/50 hover:text-white'
                    }
                  >
                    <span>{language === 'hi' ? rTerm.termHi : rTerm.term}</span>
                    <Sparkles
                      className={`h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100 ${
                        isVedicModern ? 'text-[#FBF9F4]' : 'text-cyan-300'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Footer: Browse Full Glossary CTA */}
          {onOpenFullGlossary && (
            <div
              className={`mt-5 flex justify-end border-t pt-3 ${
                isVedicModern ? 'border-[#E2D9C8]' : 'border-white/[0.08]'
              }`}
            >
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenFullGlossary();
                }}
                className={`flex items-center gap-1.5 text-xs font-semibold transition-colors ${
                  isVedicModern
                    ? 'text-[#154734] hover:text-[#103829]'
                    : 'text-cyan-400 hover:text-cyan-300'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>
                  {t(
                    'Browse Complete Science Glossary (45+)',
                    'सम्पूर्ण विज्ञान शब्दावली देखें (४५+)'
                  )}
                </span>
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

interface FullGlossaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTerm: (term: GlossaryTerm) => void;
}

export function FullGlossaryModal({
  isOpen,
  onClose,
  onSelectTerm,
}: FullGlossaryModalProps) {
  const {language, t} = useLanguage();
  const {isVedicModern} = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const categories = [
    {id: 'all', label: 'All Disciplines', labelHi: 'समग्र विषय'},
    {id: 'quantum', label: 'Quantum Physics', labelHi: 'क्वांटम भौतिकी'},
    {id: 'psychology', label: 'Dark Psychology', labelHi: 'डार्क साइकोलॉजी'},
    {id: 'microbiology', label: 'Microbiology', labelHi: 'सूक्ष्मजीविकी'},
    {id: 'oceanography', label: 'Deep Ocean', labelHi: 'गहन महासागर'},
    {id: 'neuroscience', label: 'Neurobiology', labelHi: 'तंत्रिका विज्ञान'},
    {id: 'astrophysics', label: 'Milky Way & Cosmos', labelHi: 'आकाशगंगा व ब्रह्माण्ड'},
  ];

  const filteredTerms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SCIENCE_GLOSSARY_TERMS.filter((t) => {
      if (selectedCategory !== 'all' && t.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        t.term.toLowerCase().includes(q) ||
        t.termHi.toLowerCase().includes(q) ||
        t.definition.toLowerCase().includes(q) ||
        t.definitionHi.toLowerCase().includes(q) ||
        t.aliases.some((a) => a.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, selectedCategory]);

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className={`fixed inset-0 z-[70] flex items-end justify-center p-0 backdrop-blur-md sm:items-center sm:p-6 ${
        isVedicModern ? 'bg-[#1C1B18]/45' : 'bg-black/75'
      }`}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        initial={{opacity: 0, y: 40}}
        animate={{opacity: 1, y: 0}}
        exit={{opacity: 0, y: 40}}
        transition={{type: 'spring', stiffness: 360, damping: 34}}
        onClick={(e) => e.stopPropagation()}
        className={
          isVedicModern
            ? 'flex max-h-[88dvh] w-full max-w-3xl flex-col rounded-t-[28px] border-t border-x border-[#C9B38C] bg-[#FBF9F4] p-5 pb-[calc(1rem+env(safe-area-inset-bottom,0px))] shadow-[0_-18px_52px_rgba(28,27,24,0.22)] sm:rounded-3xl sm:border sm:p-7'
            : 'flex max-h-[88dvh] w-full max-w-3xl flex-col rounded-t-[28px] border-t border-x border-cyan-400/40 bg-[#06101D] p-5 pb-[calc(1rem+env(safe-area-inset-bottom,0px))] shadow-2xl shadow-cyan-950/80 sm:rounded-3xl sm:border sm:p-7'
        }
      >
        <div className="mb-2.5 flex shrink-0 justify-center sm:hidden" aria-hidden="true">
          <div className={`h-1 w-10 rounded-full ${isVedicModern ? 'bg-[#C4B497]' : 'bg-white/25'}`} />
        </div>
        {/* Header */}
        <div
          className={`flex items-center justify-between border-b pb-4 ${
            isVedicModern ? 'border-[#E2D9C8]' : 'border-white/[0.08]'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-2xl border ${
                isVedicModern
                  ? 'border-[#154734]/30 bg-[#154734]/10 text-[#154734]'
                  : 'border-cyan-400/40 bg-cyan-950/40 text-cyan-300'
              }`}
            >
              <BookOpen className="h-5 w-5" />
            </span>
            <div>
              <h2
                className={`font-display text-xl font-bold sm:text-2xl ${
                  isVedicModern ? 'text-[#1C1B18]' : 'text-white'
                }`}
              >
                {t('Living Science Auto-Glossary', 'जीवन्त विज्ञान शब्दावली')}
              </h2>
              <p
                className={`text-xs ${
                  isVedicModern ? 'text-[#154734]' : 'text-cyan-300/80'
                }`}
              >
                {t(
                  'Verified terms across Quantum, Dark Psychology, Microbiology, & Oceanography',
                  'क्वांटम, डार्क साइकोलॉजी, सूक्ष्मजीविकी एवं महासागर विज्ञान के प्रमाणित पद'
                )}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t('Close', 'बन्द करें')}
            className={
              isVedicModern
                ? 'flex h-8 w-8 items-center justify-center rounded-xl border border-[#D8CEBC] bg-[#F3EDE0] text-[#5C564D] hover:border-[#9B3D26] hover:text-[#9B3D26]'
                : 'flex h-8 w-8 items-center justify-center rounded-xl border border-white/[0.12] bg-white/[0.04] text-[#A5B4CB] hover:bg-red-950/40 hover:text-red-300'
            }
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Search Input & Category Filters */}
        <div className="mt-4 space-y-3">
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('Search scientific term, formula or keyword...', 'वैज्ञानिक शब्द, सूत्र या पद खोजें...')}
            className={
              isVedicModern
                ? 'w-full rounded-xl border border-[#D8CEBC] bg-[#F6F2E9] px-4 py-2.5 text-sm text-[#1C1B18] placeholder-[#7E7668] focus:border-[#154734] focus:outline-none'
                : 'w-full rounded-xl border border-cyan-400/30 bg-[#091526] px-4 py-2.5 text-sm text-[#F0F6FF] placeholder-[#6C7E98] focus:border-cyan-400 focus:outline-none'
            }
          />

          <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1">
            {categories.map((c) => {
              const active = selectedCategory === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedCategory(c.id)}
                  className={
                    isVedicModern
                      ? `min-h-[32px] shrink-0 whitespace-nowrap rounded-xl border px-3 py-1 text-xs font-semibold transition-colors ${
                          active
                            ? 'border-[#154734] bg-[#154734] text-[#FBF9F4]'
                            : 'border-[#D8CEBC] bg-[#F3EDE0] text-[#4E4940] hover:border-[#154734]/45 hover:text-[#1C1B18]'
                        }`
                      : `min-h-[32px] shrink-0 whitespace-nowrap rounded-xl border px-3 py-1 text-xs font-semibold transition-colors ${
                          active
                            ? 'border-cyan-400 bg-cyan-400/20 text-cyan-100 shadow-sm shadow-cyan-500/20'
                            : 'border-white/[0.08] bg-white/[0.02] text-[#93A1B6] hover:text-white'
                        }`
                  }
                >
                  {language === 'hi' ? c.labelHi : c.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results List */}
        <div className="mt-4 flex-1 space-y-3 overflow-y-auto pr-1">
          {filteredTerms.length === 0 ? (
            <div
              className={`py-12 text-center text-sm ${
                isVedicModern ? 'text-[#6E6659]' : 'text-[#7D8FA7]'
              }`}
            >
              {t('No scientific terms matched your query.', 'कोई मेल खाता हुआ वैज्ञानिक शब्द नहीं मिला।')}
            </div>
          ) : (
            filteredTerms.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  onSelectTerm(item);
                  onClose();
                }}
                className={
                  isVedicModern
                    ? 'group cursor-pointer rounded-2xl border border-[#D8CEBC] bg-[#F6F2E9] p-4 transition-all hover:border-[#154734]/55 hover:bg-[#EFE8DA]'
                    : 'group cursor-pointer rounded-2xl border border-white/[0.08] bg-[#091424]/75 p-4 transition-all hover:border-cyan-400/50 hover:bg-[#0c1a2e]'
                }
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`font-semibold ${
                        isVedicModern
                          ? 'text-[#1C1B18] group-hover:text-[#154734]'
                          : 'text-white group-hover:text-cyan-200'
                      }`}
                    >
                      {language === 'hi' ? item.termHi : item.term}
                    </span>
                    <span
                      className={`font-mono text-xs ${
                        isVedicModern ? 'text-[#8A6529]' : 'text-cyan-400/80'
                      }`}
                    >
                      ({language === 'hi' ? item.term : item.termHi})
                    </span>
                  </div>
                  <span
                    className={`text-[10px] font-semibold uppercase tracking-wider ${
                      isVedicModern ? 'text-[#154734]' : 'text-cyan-300/70'
                    }`}
                  >
                    {language === 'hi' ? item.disciplineHi : item.discipline}
                  </span>
                </div>

                <p
                  className={`mt-2 text-xs sm:text-[13px] leading-relaxed ${
                    isVedicModern ? 'text-[#4E4940]' : 'text-[#BCCCDC]'
                  } ${language === 'hi' ? 'font-devanagari' : ''}`}
                >
                  {language === 'hi' ? item.definitionHi : item.definition}
                </p>

                {item.keyMetricOrFormula && (
                  <div
                    className={`mt-2 inline-block rounded-md border px-2 py-0.5 font-mono text-[11px] ${
                      isVedicModern
                        ? 'border-[#C9D8D1] bg-[#ECF3F0] text-[#154734]'
                        : 'border-emerald-500/20 bg-emerald-950/20 text-emerald-300'
                    }`}
                  >
                    {item.keyMetricOrFormula}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </motion.div>
    </div>
  );
}

interface AnnotatedScienceTextProps {
  text: string;
  isGlossaryEnabled?: boolean;
  onSelectTerm: (term: GlossaryTerm, event: React.MouseEvent) => void;
  className?: string;
}

export function AnnotatedScienceText({
  text,
  isGlossaryEnabled = true,
  onSelectTerm,
  className = '',
}: AnnotatedScienceTextProps) {
  const {language} = useLanguage();
  const {isVedicModern} = useTheme();

  const renderedContent = useMemo(() => {
    if (!isGlossaryEnabled || !text) {
      return text;
    }

    const termsWithPatterns: {term: GlossaryTerm; pattern: string}[] = [];

    SCIENCE_GLOSSARY_TERMS.forEach((term) => {
      const names = [term.term, term.termHi, ...term.aliases];
      names.forEach((name) => {
        if (!name || name.length < 3) return;
        const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        termsWithPatterns.push({term, pattern: escaped});
      });
    });

    termsWithPatterns.sort((a, b) => b.pattern.length - a.pattern.length);

    const combinedPattern = termsWithPatterns.map((t) => t.pattern).join('|');
    const regex = new RegExp(`(${combinedPattern})`, 'gi');

    const parts = text.split(regex);
    if (parts.length <= 1) {
      return text;
    }

    return parts.map((part, idx) => {
      if (!part) return null;
      const lowerPart = part.toLowerCase();
      const matchedTerm = GLOSSARY_LOOKUP.get(lowerPart);

      if (matchedTerm) {
        return (
          <button
            key={idx}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectTerm(matchedTerm, e);
            }}
            title={
              language === 'hi'
                ? `वैज्ञानिक परिभाषा: ${matchedTerm.termHi}`
                : `Scientific Definition: ${matchedTerm.term}`
            }
            className={
              isVedicModern
                ? 'group/term mx-0.5 inline-flex cursor-pointer items-baseline rounded border-b border-dashed border-[#154734]/75 px-1 py-0 text-[#154734] transition-all hover:border-[#154734] hover:bg-[#154734]/10 hover:text-[#103829] focus-visible:outline-2 focus-visible:outline-[#154734]'
                : 'group/term mx-0.5 inline-flex cursor-pointer items-baseline rounded border-b border-dashed border-cyan-400/80 px-1 py-0 text-cyan-200 transition-all hover:border-cyan-300 hover:bg-cyan-950/40 hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400'
            }
          >
            <span className="font-medium underline-offset-4">{part}</span>
            <span
              aria-hidden="true"
              className={`ml-0.5 inline-block text-[9px] transition-transform group-hover/term:scale-125 ${
                isVedicModern ? 'text-[#8A6529]' : 'text-cyan-400/90'
              }`}
            >
              ✦
            </span>
          </button>
        );
      }

      return part;
    });
  }, [text, isGlossaryEnabled, language, isVedicModern, onSelectTerm]);

  return <span className={className}>{renderedContent}</span>;
}
