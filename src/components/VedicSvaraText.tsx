import {memo, useMemo, useState} from 'react';
import {ChevronDown, ChevronUp, HelpCircle} from 'lucide-react';
import type {AppLanguage} from '../types/universe';
import {useTheme} from '../context/ThemeContext';
import {hasVedicSvaras, parseVedicSvaras, type VedicSvaraType} from '../utils/vedicSvara';

interface VedicSvaraTextProps {
  text: string;
  enabled: boolean;
  language: AppLanguage;
}

const SVARA_TITLES: Record<Exclude<VedicSvaraType, 'neutral'>, {hi: string; en: string}> = {
  udatta: {
    hi: 'उदात्त (उच्च स्वर)',
    en: 'Udātta (High / raised pitch)',
  },
  anudatta: {
    hi: 'अनुदात्त (निम्न स्वर)',
    en: 'Anudātta (Low / grave pitch)',
  },
  svarita: {
    hi: 'स्वरित (उच्च-निम्न समाहार स्वर)',
    en: 'Svarita (Rising-falling glide)',
  },
};

/**
 * Renders Vedic Devanagari text with subtle, traditional typographic
 * Svara highlighting (Udātta, Anudātta, Svarita) while keeping every
 * conjunct ligature, matra, and original Vedic accent glyph intact.
 */
export const VedicSvaraText = memo(function VedicSvaraText({
  text,
  enabled,
  language,
}: VedicSvaraTextProps) {
  const segments = useMemo(() => {
    if (!enabled || !hasVedicSvaras(text)) return null;
    return parseVedicSvaras(text);
  }, [text, enabled]);

  if (!segments) {
    return <>{text}</>;
  }

  return (
    <>
      {segments.map((seg, idx) => {
        if (seg.svara === 'neutral') {
          return <span key={idx}>{seg.text}</span>;
        }

        const label =
          language === 'hi'
            ? SVARA_TITLES[seg.svara].hi
            : SVARA_TITLES[seg.svara].en;

        return (
          <span
            key={idx}
            className={`svara-akshar svara-${seg.svara}`}
            title={label}
            data-svara={seg.svara}
          >
            {seg.text}
          </span>
        );
      })}
    </>
  );
});

interface VedicSvaraLegendProps {
  language: AppLanguage;
}

/**
 * Small, collapsible 'Svara Guide' legend explaining the visual significance
 * of Udātta, Anudātta, and Svarita under-dots/markers.
 */
export const VedicSvaraLegend = memo(function VedicSvaraLegend({
  language,
}: VedicSvaraLegendProps) {
  const {isVedicModern} = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      role="region"
      aria-label={
        language === 'hi'
          ? 'वैदिक स्वर निर्देशिका (Svara Guide)'
          : 'Vedic Svara Guide'
      }
      className={
        isVedicModern
          ? 'rounded-xl border border-[#D8CEBC] bg-[#FBF9F4] px-4 py-3 text-xs text-[#2E2A24] transition-all shadow-xs'
          : 'rounded-xl border border-[#F2B84B]/22 bg-[#0E0B07]/88 px-4 py-3 text-xs text-[#EAD8B5] transition-all shadow-sm'
      }
    >
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`flex w-full items-center justify-between gap-2 text-left font-devanagari font-semibold transition-colors ${
          isVedicModern
            ? 'text-[#1C1B18] hover:text-[#154734] focus-visible:outline-2 focus-visible:outline-[#154734]'
            : 'text-[#FFE39F] hover:text-white focus-visible:outline-2 focus-visible:outline-[#F2B84B]'
        }`}
      >
        <div className="flex items-center gap-2">
          <HelpCircle
            className={`h-4 w-4 shrink-0 ${
              isVedicModern ? 'text-[#8A6529]' : 'text-[#F2B84B]'
            }`}
          />
          <span>
            {language === 'hi'
              ? 'वैदिक स्वर निर्देशिका (Svara Guide)'
              : 'Vedic Svara Guide (Pitch Accents)'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span
            className={`font-mono text-[10px] ${
              isVedicModern ? 'text-[#6E6557]' : 'text-[#C9AE79]'
            }`}
          >
            {isOpen
              ? language === 'hi'
                ? 'छुपाइए'
                : 'Collapse'
              : language === 'hi'
                ? 'विवरण देखें'
                : 'View Legend'}
          </span>
          {isOpen ? (
            <ChevronUp
              className={`h-3.5 w-3.5 ${
                isVedicModern ? 'text-[#8A6529]' : 'text-[#F2B84B]'
              }`}
            />
          ) : (
            <ChevronDown
              className={`h-3.5 w-3.5 ${
                isVedicModern ? 'text-[#8A6529]' : 'text-[#F2B84B]'
              }`}
            />
          )}
        </div>
      </button>

      {isOpen && (
        <div
          className={`mt-3 space-y-3 border-t pt-3 text-[11.5px] leading-relaxed ${
            isVedicModern
              ? 'border-[#E2D9C8] text-[#4E4940]'
              : 'border-[#F2B84B]/16 text-[#E5D7BD]'
          }`}
        >
          <p
            className={`font-devanagari ${
              isVedicModern ? 'text-[#5C5447]' : 'text-[#DFC48C]'
            }`}
          >
            {language === 'hi'
              ? 'परंपरागत वैदिक सस्वर पाठ में स्वर-साधना एवं शुद्ध उच्चारण हेतु तीन मुख्य वैदिक स्वरों का प्रयोग होता है:'
              : 'Traditional Vedic chanting utilizes three precise pitch accents for acoustic resonance and precise pronunciation:'}
          </p>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            <div
              className={`rounded-lg border p-2.5 ${
                isVedicModern
                  ? 'border-[#C9B38C] bg-[#F3EDE0]'
                  : 'border-[#F2B84B]/20 bg-black/40'
              }`}
            >
              <div
                className={`flex items-center gap-2 font-semibold ${
                  isVedicModern ? 'text-[#8A5A14]' : 'text-[#FFE39F]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`inline-block h-2 w-2 rounded-full shrink-0 ${
                    isVedicModern ? 'bg-[#9A691C]' : 'bg-[#F2B84B]'
                  }`}
                />
                <span className="font-devanagari">
                  {language === 'hi' ? 'उदात्त (Udātta)' : 'Udātta (High)'}
                </span>
              </div>
              <p
                className={`mt-1 font-devanagari text-[10.5px] ${
                  isVedicModern ? 'text-[#5C5447]' : 'text-[#C9B387]'
                }`}
              >
                {language === 'hi'
                  ? 'उच्च स्वर · स्वर्ण-बिन्दु (Under-dot)'
                  : 'Raised high pitch · bronze under-dot'}
              </p>
            </div>

            <div
              className={`rounded-lg border p-2.5 ${
                isVedicModern
                  ? 'border-[#D5A394] bg-[#F8EFEA]'
                  : 'border-[#E67E5D]/28 bg-black/40'
              }`}
            >
              <div
                className={`flex items-center gap-2 font-semibold ${
                  isVedicModern ? 'text-[#9B3D26]' : 'text-[#F7B299]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`inline-block h-[2.5px] w-3.5 rounded-full shrink-0 ${
                    isVedicModern ? 'bg-[#A8452C]' : 'bg-[#E67E5D]'
                  }`}
                />
                <span className="font-devanagari">
                  {language === 'hi' ? 'अनुदात्त (Anudātta)' : 'Anudātta (Low)'}
                </span>
              </div>
              <p
                className={`mt-1 font-devanagari text-[10.5px] ${
                  isVedicModern ? 'text-[#5C5447]' : 'text-[#C9B387]'
                }`}
              >
                {language === 'hi'
                  ? 'निम्न स्वर · टेराकोटा रेखा (Under-bar)'
                  : 'Grave low pitch · terracotta bar'}
              </p>
            </div>

            <div
              className={`rounded-lg border p-2.5 ${
                isVedicModern
                  ? 'border-[#A7C5BA] bg-[#ECF3F0]'
                  : 'border-[#63CDE8]/28 bg-black/40'
              }`}
            >
              <div
                className={`flex items-center gap-2 font-semibold ${
                  isVedicModern ? 'text-[#15594C]' : 'text-[#B5E6F2]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`inline-block h-2 w-2 rotate-45 shrink-0 ${
                    isVedicModern ? 'bg-[#196B5C]' : 'bg-[#63CDE8]'
                  }`}
                />
                <span className="font-devanagari">
                  {language === 'hi' ? 'स्वरित (Svarita)' : 'Svarita (Glide)'}
                </span>
              </div>
              <p
                className={`mt-1 font-devanagari text-[10.5px] ${
                  isVedicModern ? 'text-[#5C5447]' : 'text-[#C9B387]'
                }`}
              >
                {language === 'hi'
                  ? 'समाहार स्वर · हरित हीरा (Diamond)'
                  : 'Rising-falling glide · emerald diamond'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
});
