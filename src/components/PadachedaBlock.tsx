import {memo, useMemo, useState} from 'react';
import {ChevronDown, ChevronUp, Volume2} from 'lucide-react';
import type {AppLanguage, SacredVerse} from '../types/universe';
import {useTheme} from '../context/ThemeContext';
import {extractVersePadacheda} from '../utils/padachedaParser';
import {toDevanagariNum} from '../utils/padaParser';
import {VedicSvaraText} from './VedicSvaraText';

interface PadachedaBlockProps {
  verse: Pick<
    SacredVerse,
    'id' | 'sanskritDevanagari' | 'padapatha' | 'anvayaHi' | 'padas' | 'padapathaStatus' | 'padapathaSource'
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
  onSpeakWord?: (word: string) => void;
}

const DEFAULT_VISIBLE_TOKENS = 12;

/**
 * Editorial Padacheda (पदच्छेद — word-by-word separation & etymological breakdown)
 * displayed cleanly beneath the line-by-line arth in EntryReader.
 */
export const PadachedaBlock = memo(function PadachedaBlock({
  verse,
  language,
  showTranslit,
  showSvaras = true,
  chamberScale,
  isSpeechSupported,
  onSpeakWord,
}: PadachedaBlockProps) {
  const {isVedicModern} = useTheme();
  const analysis = useMemo(
    () => extractVersePadacheda(verse),
    [verse.id, verse.sanskritDevanagari, verse.padapatha, verse.anvayaHi, verse.padas]
  );

  const [isExpanded, setIsExpanded] = useState(false);

  if (verse.padapathaStatus === 'unresolved') {
    return (
      <section
        aria-label={language === 'hi' ? 'पदपाठ स्थिति' : 'Padapāṭha Status'}
        className={`mt-6 border-t pt-4 text-left ${
          isVedicModern ? 'border-[#D8CEBC]' : 'border-[#F2B84B]/16'
        }`}
      >
        <p
          className={`font-devanagari text-xs ${
            isVedicModern ? 'text-[#6E6557]' : 'text-[#C9AE79]/85'
          }`}
        >
          <span
            className={`font-semibold ${
              isVedicModern ? 'text-[#154734]' : 'text-[#E5B85C]'
            }`}
          >
            {language === 'hi' ? 'पदपाठ: ' : 'Padapāṭha: '}
          </span>
          {language === 'hi'
            ? 'असत्यापित / सत्यापनाधीन (Unresolved — प्रामाणिक स्रोत से मिलान शेष है; अनुमानित पाठ नहीं जोड़ा गया है।)'
            : 'Unresolved — pending verified source confirmation (no guessed text inserted).'}
        </p>
      </section>
    );
  }

  if (analysis.tokens.length === 0) return null;

  const hasOverflow = analysis.tokens.length > DEFAULT_VISIBLE_TOKENS;
  const visibleTokens =
    hasOverflow && !isExpanded
      ? analysis.tokens.slice(0, DEFAULT_VISIBLE_TOKENS)
      : analysis.tokens;

  const isShaunaka = verse.id.startsWith('avs-');
  const isPaippalada = verse.id.startsWith('avp-');
  const sourceLabel =
    analysis.sourceType === 'padapatha'
      ? isShaunaka
        ? language === 'hi'
          ? 'शौनक पदपाठ'
          : 'Śaunaka Padapāṭha'
        : isPaippalada
          ? language === 'hi'
            ? 'पैप्पलाद पदपाठ'
            : 'Paippalāda Padapāṭha'
          : language === 'hi'
            ? 'शाकल्य पदपाठ'
            : 'Śākalya Padapāṭha'
      : analysis.sourceType === 'curated'
        ? language === 'hi'
          ? 'सन्धि-विच्छेद एवं व्युत्पत्ति'
          : 'Sandhi Separation & Etymology'
        : language === 'hi'
          ? 'पद-विभाग'
          : 'Word-by-Word Separation';

  const countLabel =
    language === 'hi'
      ? `${toDevanagariNum(analysis.tokens.length).replace(/^०/, '')} पद`
      : `${analysis.tokens.length} words`;

  return (
    <section
      aria-label={
        language === 'hi'
          ? 'पदच्छेद — शब्द-विभाग एवं व्युत्पत्ति'
          : 'Padacheda — Word-by-Word Etymological Separation'
      }
      className={`mt-6 border-t pt-5 text-left ${
        isVedicModern ? 'border-[#D8CEBC]' : 'border-[#F2B84B]/16'
      }`}
    >
      {/* Quiet Unboxed Archival Section Header */}
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <h4
            className={`font-devanagari text-xs font-semibold tracking-wide ${
              isVedicModern ? 'text-[#154734]' : 'text-[#E5B85C]'
            }`}
          >
            {language === 'hi' ? 'पदच्छेद (Padacheda)' : 'Padacheda (Word-by-Word Separation)'}
          </h4>
          <span
            aria-hidden="true"
            className={`text-xs ${isVedicModern ? 'text-[#A89A82]' : 'text-[#C9AE79]/50'}`}
          >
            ·
          </span>
          <span
            className={`font-devanagari text-xs ${
              isVedicModern ? 'text-[#6E6557]' : 'text-[#C9AE79]/85'
            }`}
          >
            {sourceLabel}
          </span>
          <span
            aria-hidden="true"
            className={`text-xs ${isVedicModern ? 'text-[#A89A82]' : 'text-[#C9AE79]/50'}`}
          >
            ·
          </span>
          <span
            className={`font-mono text-[11px] tabular-nums ${
              isVedicModern ? 'text-[#8A6529]' : 'text-[#C9AE79]/80'
            }`}
          >
            {countLabel}
          </span>
        </div>

        {hasOverflow && (
          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            className={`inline-flex min-h-[30px] items-center gap-1 whitespace-nowrap text-xs font-medium transition-colors ${
              isVedicModern
                ? 'text-[#154734] hover:text-[#103829] focus-visible:outline-2 focus-visible:outline-[#154734]'
                : 'text-[#E8C37E] hover:text-[#FFF0C9] focus-visible:outline-2 focus-visible:outline-[#F2B84B]'
            }`}
          >
            <span>
              {isExpanded
                ? language === 'hi'
                  ? 'संक्षिप्त करें'
                  : 'Show fewer'
                : language === 'hi'
                  ? `सभी ${analysis.tokens.length} पद देखें`
                  : `Show all ${analysis.tokens.length} words`}
            </span>
            {isExpanded ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>
        )}
      </div>

      {/* Continuous Sandhi-Separated Padacheda Line */}
      <p
        className={`font-bhojpatra-sa leading-[1.95] tracking-wide ${
          isVedicModern ? 'text-[#1C1B18]' : 'text-[#F7E5BC]'
        } ${chamberScale.hindi}`}
      >
        {analysis.tokens.map((token, idx) => (
          <span key={`${verse.id}-pc-line-${idx}`}>
            <VedicSvaraText
              text={token.word}
              enabled={showSvaras}
              language={language}
            />
            {idx < analysis.tokens.length - 1 && (
              <span
                aria-hidden="true"
                className={`mx-1.5 select-none font-normal ${
                  isVedicModern ? 'text-[#8A6529]/70' : 'text-[#E5B85C]/55'
                }`}
              >
                {analysis.sourceType === 'padapatha' ? '।' : '+'}
              </span>
            )}
          </span>
        ))}
      </p>

      {/* Hairline-Divided Etymological Word Study Grid */}
      <dl
        className={`mt-4 grid grid-cols-1 gap-x-6 sm:grid-cols-2 lg:grid-cols-3 border-t ${
          isVedicModern ? 'border-[#D8CEBC]' : 'border-[#F2B84B]/12'
        }`}
      >
        {visibleTokens.map((token) => {
          const indexStr =
            language === 'hi'
              ? toDevanagariNum(token.index)
              : String(token.index).padStart(2, '0');
          const meaning =
            language === 'hi'
              ? token.meaningHi || token.meaningEn
              : token.meaningEn || token.meaningHi;
          const etymology =
            language === 'hi'
              ? token.etymologyHi || token.etymologyEn
              : token.etymologyEn || token.etymologyHi;

          return (
            <div
              key={`${verse.id}-pc-tok-${token.index}`}
              className={`flex items-start gap-2.5 border-b py-3 transition-colors duration-150 ${
                isVedicModern
                  ? 'border-[#E5DDD0] hover:bg-[#EFE8DA]/55'
                  : 'border-[#F2B84B]/10 hover:bg-[#F2B84B]/[0.025]'
              }`}
            >
              <span
                aria-hidden="true"
                className={`mt-0.5 shrink-0 font-mono text-[11px] font-medium tabular-nums ${
                  isVedicModern ? 'text-[#8A6529]' : 'text-[#C9A45A]/75'
                }`}
              >
                {indexStr}
              </span>

              <div className="min-w-0 flex-1">
                <dt className="flex items-start justify-between gap-1.5">
                  <div className="min-w-0">
                    <span
                      className={`font-bhojpatra-sa text-base font-semibold tracking-wide ${
                        isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF4D6]'
                      }`}
                    >
                      <VedicSvaraText
                        text={token.word}
                        enabled={showSvaras}
                        language={language}
                      />
                    </span>
                    {token.compoundParts && token.compoundParts.length > 1 && (
                      <span
                        className={`ml-1.5 font-devanagari text-xs ${
                          isVedicModern ? 'text-[#8A6529]' : 'text-[#E5B85C]/85'
                        }`}
                      >
                        ({token.compoundParts.join(' + ')})
                      </span>
                    )}
                    {showTranslit && token.transliteration && (
                      <span
                        className={`block font-pothi-en text-xs italic ${
                          isVedicModern ? 'text-[#5E5443]' : 'text-[#CDB88D]/85'
                        }`}
                      >
                        {token.transliteration}
                      </span>
                    )}
                  </div>

                  {isSpeechSupported && onSpeakWord && (
                    <button
                      type="button"
                      onClick={() => onSpeakWord(token.word)}
                      aria-label={
                        language === 'hi'
                          ? `${token.normalized} शब्द का उच्चारण सुनें`
                          : `Pronounce ${token.transliteration || token.normalized}`
                      }
                      title={
                        language === 'hi'
                          ? 'इस पद का उच्चारण सुनें'
                          : 'Pronounce this word'
                      }
                      className={
                        isVedicModern
                          ? 'inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[#7A5E2B] transition-colors hover:bg-[#154734]/10 hover:text-[#154734] focus-visible:outline-2 focus-visible:outline-[#154734]'
                          : 'inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[#C9A45A]/65 transition-colors hover:bg-[#F2B84B]/12 hover:text-[#FFE39F] focus-visible:outline-2 focus-visible:outline-[#F2B84B]'
                      }
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </dt>

                {meaning && (
                  <dd
                    className={`mt-1 text-xs leading-relaxed ${
                      isVedicModern ? 'text-[#2A2620]' : 'text-[#EFE6D4]'
                    } ${language === 'hi' ? 'font-devanagari' : 'font-pothi-en'}`}
                  >
                    {meaning}
                  </dd>
                )}

                {etymology && (
                  <dd
                    className={`mt-0.5 font-devanagari text-[11px] leading-snug ${
                      isVedicModern ? 'text-[#6E6557]' : 'text-[#C9B387]/80'
                    }`}
                  >
                    {etymology}
                  </dd>
                )}
              </div>
            </div>
          );
        })}
      </dl>
    </section>
  );
});
