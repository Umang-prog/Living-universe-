import {memo, useMemo} from 'react';
import {Volume2} from 'lucide-react';
import type {AppLanguage, SacredVerse} from '../types/universe';
import {useTheme} from '../context/ThemeContext';
import {extractVersePadas, toDevanagariNum} from '../utils/padaParser';
import {VedicSvaraText} from './VedicSvaraText';

interface PadaByPadaBlockProps {
  verse: Pick<
    SacredVerse,
    | 'id'
    | 'sanskritDevanagari'
    | 'sanskritTransliteration'
    | 'translation'
    | 'translationHi'
    | 'padas'
  >;
  language: AppLanguage;
  showTranslit: boolean;
  showSvaras?: boolean;
  chamberScale: {
    sanskrit: string;
    translit: string;
    hindi: string;
    prose: string;
  };
  isSpeechSupported?: boolean;
  onSpeakPada?: (sanskrit: string, arth: string) => void;
}

/**
 * Editorial line-by-line / pāda-by-pāda presentation pairing each original
 * Sanskrit pāda directly adjacent to its context-specific literal arth.
 */
export const PadaByPadaBlock = memo(function PadaByPadaBlock({
  verse,
  language,
  showTranslit,
  showSvaras = true,
  chamberScale,
  isSpeechSupported,
  onSpeakPada,
}: PadaByPadaBlockProps) {
  const {isVedicModern} = useTheme();
  const padas = useMemo(
    () => extractVersePadas(verse),
    [
      verse.id,
      verse.sanskritDevanagari,
      verse.sanskritTransliteration,
      verse.translation,
      verse.translationHi,
      verse.padas,
    ]
  );

  const hasAnyLexiconFallback = useMemo(
    () => padas.some((p) => p.isLexiconGloss),
    [padas]
  );

  return (
    <div className="w-full text-left">
      {/* Quiet Editorial Column Headers (Desktop / Tablet) */}
      <div
        className={`hidden md:grid md:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] md:gap-6 border-b pb-2.5 text-xs font-medium tracking-wide ${
          isVedicModern
            ? 'border-[#D8CEBC] text-[#7A5E2B]'
            : 'border-[#F2B84B]/14 text-[#C9AE79]'
        }`}
      >
        <div className="flex items-center gap-2">
          <span className="font-devanagari">
            {language === 'hi' ? 'मूल संस्कृत पाद' : 'Sanskrit Pāda'}
          </span>
        </div>
        <div className="md:pl-6 flex items-center justify-between gap-2">
          <span className="font-devanagari">
            {language === 'hi'
              ? hasAnyLexiconFallback
                ? 'पदार्थ (शब्दशः शाब्दिक अर्थ)'
                : 'संदर्भित शाब्दिक अर्थ'
              : hasAnyLexiconFallback
                ? 'Literal Word-by-Word Arth'
                : 'Literal Arth (Context-Specific)'}
          </span>
        </div>
      </div>

      {/* Line-by-line / Pāda-by-pāda Rows separated by subtle hairlines */}
      <ol
        className={`divide-y ${
          isVedicModern ? 'divide-[#E2D9C8]' : 'divide-[#F2B84B]/12'
        }`}
      >
        {padas.map((pada, idx) => {
          const arthText =
            language === 'hi'
              ? pada.arthHi || pada.arthEn
              : pada.arthEn || pada.arthHi;
          const padarthaText =
            language === 'hi' ? pada.padarthaHi : pada.padarthaEn;
          const indexStr =
            language === 'hi'
              ? toDevanagariNum(idx + 1)
              : String(idx + 1).padStart(2, '0');

          return (
            <li
              key={`${verse.id}-pada-${idx}`}
              className={`group grid grid-cols-1 gap-3 py-4 transition-colors duration-150 md:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] md:items-start md:gap-6 md:py-5 ${
                isVedicModern
                  ? 'hover:bg-[#EFE8DA]/55'
                  : 'hover:bg-[#F2B84B]/[0.025]'
              }`}
            >
              {/* Left Column: Original Sanskrit Pāda + Optional IAST */}
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className={`mt-1.5 shrink-0 font-mono text-[11px] font-semibold tabular-nums ${
                    isVedicModern ? 'text-[#8A6529]' : 'text-[#C9A45A]/80'
                  }`}
                >
                  {indexStr}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <p
                      className={`font-bhojpatra-sa font-semibold tracking-wide ${
                        isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF5DA]'
                      } ${chamberScale.sanskrit}`}
                    >
                      <VedicSvaraText
                        text={pada.sanskrit}
                        enabled={showSvaras}
                        language={language}
                      />
                    </p>
                    {isSpeechSupported && onSpeakPada && (
                      <button
                        type="button"
                        onClick={() => onSpeakPada(pada.sanskrit, arthText)}
                        aria-label={
                          language === 'hi'
                            ? `पाद ${idx + 1} एवं उसका अर्थ सुनें`
                            : `Listen to pāda ${idx + 1} and its literal meaning`
                        }
                        title={
                          language === 'hi'
                            ? 'इस पाद का उच्चारण व अर्थ सुनें'
                            : 'Recite this pāda and its literal arth'
                        }
                        className={
                          isVedicModern
                            ? 'mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#7A5E2B] opacity-80 transition-colors hover:bg-[#154734]/10 hover:text-[#154734] hover:opacity-100 focus-visible:outline-2 focus-visible:outline-[#154734]'
                            : 'mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#C9A45A]/70 opacity-75 transition-colors hover:bg-[#F2B84B]/12 hover:text-[#FFE39F] hover:opacity-100 focus-visible:outline-2 focus-visible:outline-[#F2B84B]'
                        }
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>

                  {showTranslit && pada.transliteration && (
                    <p
                      className={`mt-1.5 font-pothi-en italic ${
                        isVedicModern ? 'text-[#5E5443]' : 'text-[#CDB88D]/85'
                      } ${chamberScale.translit}`}
                    >
                      {pada.transliteration}
                    </p>
                  )}
                </div>
              </div>

              {/* Right Column: Directly Adjacent Context-Specific Literal Arth */}
              <div
                className={`border-t pt-2.5 pl-7 md:border-t-0 md:border-l md:pl-6 md:pt-0 ${
                  isVedicModern
                    ? 'border-[#E2D9C8] md:border-[#D8CEBC]'
                    : 'border-[#F2B84B]/10 md:border-[#F2B84B]/14'
                }`}
              >
                <span
                  className={`mb-1 block font-devanagari text-[11px] font-medium tracking-wide md:hidden ${
                    isVedicModern ? 'text-[#8A6529]' : 'text-[#C9AE79]/85'
                  }`}
                >
                  {language === 'hi'
                    ? pada.isLexiconGloss
                      ? 'शब्दशः पदार्थ'
                      : 'शाब्दिक अर्थ'
                    : pada.isLexiconGloss
                      ? 'Word-by-Word Arth'
                      : 'Literal Arth'}
                </span>

                <p
                  className={`${
                    language === 'hi' ? 'font-devanagari' : 'font-pothi-en'
                  } ${isVedicModern ? 'text-[#2A2620]' : 'text-[#F2EAD9]'} ${chamberScale.hindi}`}
                >
                  {arthText}
                </p>

                {padarthaText && !pada.isLexiconGloss && (
                  <p
                    className={`mt-2 font-devanagari text-xs leading-relaxed ${
                      isVedicModern ? 'text-[#5C5447]' : 'text-[#C9B387]/85'
                    }`}
                  >
                    <span
                      className={`font-semibold ${
                        isVedicModern ? 'text-[#154734]' : 'text-[#E5B85C]/90'
                      }`}
                    >
                      {language === 'hi' ? 'शब्दार्थ: ' : 'Words: '}
                    </span>
                    {padarthaText}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
});
