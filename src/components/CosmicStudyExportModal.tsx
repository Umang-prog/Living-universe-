import {useState} from 'react';
import {Check, Copy, Download, X} from 'lucide-react';
import {motion, AnimatePresence} from 'motion/react';
import type {ArchiveEntry} from '../types/universe';
import {useLanguage} from '../context/LanguageContext';
import {useTheme} from '../context/ThemeContext';
import {CyberVedicFrame, SacredMandalaCrest} from './HudFrame';

interface CosmicStudyExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  entry: ArchiveEntry;
}

export function CosmicStudyExportModal({
  isOpen,
  onClose,
  entry,
}: CosmicStudyExportModalProps) {
  const {language, t} = useLanguage();
  const {isVedicModern} = useTheme();
  const [copied, setCopied] = useState(false);
  const isVanmaya = entry.realm === 'vanmaya';

  if (!isOpen) return null;

  const title = language === 'hi' && entry.titleHi ? entry.titleHi : entry.title;
  const subtitle = language === 'hi' && entry.subtitleHi ? entry.subtitleHi : entry.subtitle;
  const verifiedSource = language === 'hi' && entry.verifiedSourceHi ? entry.verifiedSourceHi : entry.verifiedSource;

  const studyNotesList = (entry as any).studyNotes || [];
  const lineageOrDiscipline = isVanmaya
    ? (entry as any).tradition || (entry as any).granth || 'Vāṇmaya Archive'
    : (entry as any).discipline || 'Observatory Science';

  const exportText = `
[ ॐ ज्ञान-विज्ञानम् · STUDY SUMMARY SHEET ]
Title: ${title}
Subtitle: ${subtitle}
Index: ${entry.indexLabel} | Realm: ${entry.realm.toUpperCase()}
Source / Lineage: ${lineageOrDiscipline}
Verified Reference: ${verifiedSource}

--- STUDY NOTES ---
${studyNotesList.length > 0 ? studyNotesList.map((n: any, i: number) => `${i + 1}. ${n.topic}: ${n.detail}`).join('\n') : 'Complete academic study dossier.'}

Generated via Vedic & Quantum Science Observatory.
`.trim();

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(exportText);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
    } catch {
      // fallback
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        onClick={onClose}
        className={`fixed inset-0 z-[70] flex items-end justify-center p-0 backdrop-blur-xl sm:items-center sm:p-6 ${
          isVedicModern ? 'bg-[#1C1B18]/45' : 'bg-[#03050A]/82'
        }`}
      >
        <motion.div
          initial={{opacity: 0, y: 40}}
          animate={{opacity: 1, y: 0}}
          exit={{opacity: 0, y: 40}}
          transition={{type: 'spring', stiffness: 360, damping: 34}}
          onClick={(e) => e.stopPropagation()}
          className={
            isVedicModern
              ? `relative max-h-[88dvh] w-full max-w-2xl overflow-y-auto rounded-t-[28px] border-t border-x bg-[#FBF9F4] p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))] shadow-[0_-18px_52px_rgba(28,27,24,0.2)] sm:rounded-3xl sm:border sm:p-8 sm:shadow-[0_24px_60px_rgba(28,27,24,0.22)] ${
                  isVanmaya ? 'border-[#C9B38C]' : 'border-[#154734]/35'
                }`
              : `relative max-h-[88dvh] w-full max-w-2xl overflow-y-auto rounded-t-[28px] border-t border-x bg-[#080C16] p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))] shadow-[0_-20px_64px_rgba(0,0,0,0.85)] sm:rounded-3xl sm:border sm:p-8 sm:shadow-[0_25px_70px_rgba(0,0,0,0.85)] ${
                  isVanmaya ? 'border-[#F2B84B]/40' : 'border-[#38D4FF]/40'
                }`
          }
        >
          <div className="mb-3 flex justify-center sm:hidden" aria-hidden="true">
            <div className={`h-1 w-10 rounded-full ${isVedicModern ? 'bg-[#C4B497]' : 'bg-white/25'}`} />
          </div>
          <CyberVedicFrame
            tone={isVanmaya ? 'gold' : 'cyan'}
            activeTrails={!isVedicModern}
            corners="ornate"
          />

          <div className="relative z-10 flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <SacredMandalaCrest size="sm" tone={isVanmaya ? 'gold' : 'cyan'} />
              <div>
                <span
                  className={`font-mono text-xs font-semibold ${
                    isVedicModern
                      ? isVanmaya
                        ? 'text-[#8A6529]'
                        : 'text-[#154734]'
                      : isVanmaya
                        ? 'text-[#F5C96B]'
                        : 'text-[#7CE4FF]'
                  }`}
                >
                  {entry.indexLabel} ◇ {t('Study Sheet & Export', 'अध्ययन सारांश निर्यात')}
                </span>
                <h3
                  className={`font-display text-xl font-bold sm:text-2xl mt-0.5 ${
                    isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF8EC]'
                  }`}
                >
                  {title}
                </h3>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close export modal"
              className={
                isVedicModern
                  ? 'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D8CEBC] bg-[#F3EDE0] text-[#5C564D] hover:border-[#8A6529] hover:text-[#1C1B18]'
                  : 'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.15] bg-white/[0.04] text-[#A8B4C8] hover:text-white'
              }
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div
            className={`relative z-10 mt-6 rounded-2xl border p-4 font-mono text-xs max-h-60 overflow-y-auto whitespace-pre-wrap leading-relaxed select-all ${
              isVedicModern
                ? 'border-[#D8CEBC] bg-[#F3EDE0] text-[#2A2620]'
                : 'border-white/[0.1] bg-[#04070E]/90 text-[#C8D6EC]'
            }`}
          >
            {exportText}
          </div>

          <div className="relative z-10 mt-6 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={handleCopy}
              className={
                isVedicModern
                  ? `inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-5 py-2.5 text-xs font-semibold transition-all ${
                      copied
                        ? 'border-[#154734] bg-[#154734] text-[#FBF9F4]'
                        : isVanmaya
                          ? 'border-[#8A6529]/55 bg-[#8A6529]/12 text-[#7A561F] hover:bg-[#8A6529]/20'
                          : 'border-[#154734]/45 bg-[#154734]/10 text-[#154734] hover:bg-[#154734]/18'
                    }`
                  : `inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-5 py-2.5 text-xs font-semibold transition-all ${
                      copied
                        ? 'border-emerald-500/50 bg-emerald-500/20 text-emerald-300'
                        : isVanmaya
                          ? 'border-[#F2B84B]/40 bg-[#F2B84B]/12 text-[#FFE099] hover:bg-[#F2B84B]/22'
                          : 'border-[#38D4FF]/40 bg-[#38D4FF]/12 text-[#D6F5FF] hover:bg-[#38D4FF]/22'
                    }`
              }
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              <span>
                {copied
                  ? t('Copied to Clipboard!', 'क्लिपबोर्ड पर कॉपी हो गया!')
                  : t('Copy Summary Text', 'सारांश टेक्स्ट कॉपी करें')}
              </span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className={
                isVedicModern
                  ? 'inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#154734] bg-[#154734] px-5 py-2.5 text-xs font-semibold text-[#FBF9F4] hover:bg-[#103829]'
                  : 'inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/[0.2] bg-white/[0.08] px-5 py-2.5 text-xs font-semibold text-[#FFF8EC] hover:bg-white/[0.14]'
              }
            >
              <Download className="h-4 w-4" />
              <span>{t('Print / Save PDF', 'प्रिंट / पीडीएफ रूप में सहेजें')}</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
