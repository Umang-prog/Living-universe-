import {memo, useEffect, useMemo, useState} from 'react';
import {
  Area,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowUpRight,
  Atom,
  BarChart3,
  BookOpen,
  Clock,
  Layers,
  TrendingUp,
} from 'lucide-react';
import {
  AGE_OF_EARTH_YEARS,
  AGE_OF_UNIVERSE_YEARS,
  COSMIC_EPOCH_PAIRS,
  DEEP_TIME_CONTINUUM,
  formatConvertedDuration,
  SECONDS_PER_YEAR,
  YUGA_HARMONIC_BREAKDOWN,
  type CosmicEpochPair,
  type TimeDisplayUnit,
} from '../data/cosmicTimeScales';
import {useLanguage} from '../context/LanguageContext';
import {useTheme} from '../context/ThemeContext';
import type {RealmType} from '../types/universe';

type ChartMode = 'epochs' | 'continuum' | 'yuga';
type SeriesFocus = 'both' | 'vedic' | 'astro';

interface CosmicTimeScaleComparatorProps {
  onOpenDualLens?: (options: {
    topicId?: string | null;
    initialLens?: RealmType;
  }) => void;
  compact?: boolean;
}

interface CustomTooltipPayloadItem {
  dataKey?: string;
  value?: number;
  name?: string;
  color?: string;
  payload?: Record<string, unknown>;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: CustomTooltipPayloadItem[];
  mode: ChartMode;
  unit: TimeDisplayUnit;
  language: 'en' | 'hi';
  isVedicModern: boolean;
}

function formatPowerOfTen(exp: number): string {
  const rounded = Number.isInteger(exp) ? String(exp) : exp.toFixed(1);
  return `10^${rounded}`;
}

function PrecisionTooltip({
  active,
  payload,
  mode,
  unit,
  language,
  isVedicModern,
}: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  const row = payload[0]?.payload;
  if (!row) return null;

  const containerClass = isVedicModern
    ? 'rounded-xl border border-[#C8B898] bg-[#FDFBF4]/98 px-3.5 py-2.5 text-[#1C1915] shadow-[0_12px_28px_rgba(28,25,21,0.16)]'
    : 'rounded-xl border border-white/[0.16] bg-[#070B14]/96 px-3.5 py-2.5 text-[#F6EFE2] shadow-[0_14px_34px_rgba(0,0,0,0.72)] backdrop-blur-md';

  const mutedClass = isVedicModern ? 'text-[#5C5447]' : 'text-[#9BA8BE]';
  const vedicColorClass = isVedicModern ? 'text-[#8F6014]' : 'text-[#F5C96B]';
  const astroColorClass = isVedicModern ? 'text-[#124834]' : 'text-[#67E3FF]';

  if (mode === 'epochs') {
    const pair = row as unknown as CosmicEpochPair;
    return (
      <div className={`${containerClass} max-w-[260px]`}>
        <p className="font-mono text-[10px] tracking-wider uppercase opacity-70">
          {pair.tierIndex} · {language === 'hi' ? pair.shortLabelHi : pair.shortLabelEn}
        </p>
        <p className="mt-0.5 font-display text-sm font-bold leading-snug">
          {language === 'hi' ? pair.tierTitleHi : pair.tierTitleEn}
        </p>
        <div className="mt-2 space-y-1.5 border-t border-current/10 pt-2 text-xs">
          <div>
            <p className={`font-semibold ${vedicColorClass}`}>
              {language === 'hi' ? pair.vedicNameHi : pair.vedicNameEn}
            </p>
            <p className="font-mono text-[11px] tabular-nums">
              {formatConvertedDuration(pair.vedicYears, unit, language)} (
              {unit === 'seconds'
                ? `${formatPowerOfTen(pair.vedicLog10Seconds)} s`
                : `${formatPowerOfTen(pair.vedicLog10Years)} yr`}
              )
            </p>
          </div>
          <div>
            <p className={`font-semibold ${astroColorClass}`}>
              {language === 'hi' ? pair.astroNameHi : pair.astroNameEn}
            </p>
            <p className="font-mono text-[11px] tabular-nums">
              {formatConvertedDuration(pair.astroYears, unit, language)} (
              {unit === 'seconds'
                ? `${formatPowerOfTen(pair.astroLog10Seconds)} s`
                : `${formatPowerOfTen(pair.astroLog10Years)} yr`}
              )
            </p>
          </div>
        </div>
        <p className={`mt-2 border-t border-current/10 pt-1.5 font-mono text-[10.5px] tabular-nums ${mutedClass}`}>
          {language === 'hi' ? 'परिमाण अनुपात' : 'Scale ratio'}: {pair.ratioLabel}
        </p>
      </div>
    );
  }

  if (mode === 'continuum') {
    const vedicLog = row.vedicLogSec as number | null;
    const astroLog = row.astroLogSec as number | null;
    return (
      <div className={`${containerClass} max-w-[260px]`}>
        <p className="font-mono text-[10px] tracking-wider uppercase opacity-70">
          {String(row.step)} · {language === 'hi' ? String(row.labelHi) : String(row.labelEn)}
        </p>
        <div className="mt-1.5 space-y-1.5 text-xs">
          <div>
            <p className={`font-semibold ${vedicColorClass}`}>
              {language === 'hi' ? 'वैदिक काल' : 'Vedic Kāla'}{' '}
              {vedicLog !== null ? `· ${formatPowerOfTen(vedicLog)} s` : ''}
            </p>
            <p className={`text-[11px] leading-snug ${mutedClass}`}>
              {language === 'hi' ? String(row.vedicTermHi) : String(row.vedicTermEn)}
            </p>
          </div>
          <div>
            <p className={`font-semibold ${astroColorClass}`}>
              {language === 'hi' ? 'आधुनिक खगोलभौतिकी' : 'Astrophysics'}{' '}
              {astroLog !== null ? `· ${formatPowerOfTen(astroLog)} s` : ''}
            </p>
            <p className={`text-[11px] leading-snug ${mutedClass}`}>
              {language === 'hi' ? String(row.astroTermHi) : String(row.astroTermEn)}
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Yuga Harmonics mode
  return (
    <div className={`${containerClass} max-w-[250px]`}>
      <p className="font-mono text-[10px] tracking-wider uppercase opacity-70">
        {String(row.sanskrit)} · {String(row.ratioWeight)}/10 {language === 'hi' ? 'चतुर्युग' : 'Caturyuga'}
      </p>
      <p className="mt-0.5 font-display text-sm font-bold">
        {language === 'hi' ? String(row.nameHi) : String(row.nameEn)}
      </p>
      <div className="mt-2 space-y-1 border-t border-current/10 pt-2 text-xs">
        <p className={`font-mono text-[11px] tabular-nums ${vedicColorClass}`}>
          {language === 'hi' ? 'वैदिक अवधि' : 'Vedic'}: {Number(row.yearsMillions).toFixed(3)}{' '}
          {language === 'hi' ? 'दस लाख वर्ष' : 'Myr'} ({Number(row.divyaYears).toLocaleString()}{' '}
          {language === 'hi' ? 'दिव्य वर्ष' : 'Divya yr'})
        </p>
        <p className={`font-mono text-[11px] tabular-nums ${astroColorClass}`}>
          {language === 'hi' ? 'भू-खगोलीय समकक्ष' : 'Paleoclimate'}:{' '}
          {Number(row.astroYearsMillions).toFixed(3)} {language === 'hi' ? 'दस लाख वर्ष' : 'Myr'}
        </p>
        <p className={`text-[11px] leading-snug ${mutedClass}`}>
          {language === 'hi' ? String(row.astroBenchmarkHi) : String(row.astroBenchmarkEn)}
        </p>
      </div>
    </div>
  );
}

export const CosmicTimeScaleComparator = memo(function CosmicTimeScaleComparator({
  onOpenDualLens,
  compact = false,
}: CosmicTimeScaleComparatorProps) {
  const {language, t} = useLanguage();
  const {isVedicModern} = useTheme();

  const [mode, setMode] = useState<ChartMode>('epochs');
  const [unit, setUnit] = useState<TimeDisplayUnit>('years');
  const [seriesFocus, setSeriesFocus] = useState<SeriesFocus>('both');
  // Default focus on Kalpa vs Age of Earth (0.95x closest landmark match!)
  const [selectedEpochId, setSelectedEpochId] = useState<string>('epoch-kalpa-earth');
  const [isNarrowMobile, setIsNarrowMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 520 : false,
  );

  // Keep X-axis tick labels crisp and collision-free on narrow phones
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 519px)');
    const onChange = () => setIsNarrowMobile(mq.matches);
    onChange();
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const selectedEpoch = useMemo(
    () =>
      COSMIC_EPOCH_PAIRS.find((item) => item.id === selectedEpochId) ||
      COSMIC_EPOCH_PAIRS[4],
    [selectedEpochId],
  );

  // Calibrated theme tokens (high contrast WCAG AA in both themes)
  const palette = useMemo(
    () =>
      isVedicModern
        ? {
            vedicFill: '#9A6B22',
            vedicMuted: '#C9AD79',
            astroFill: '#134633',
            astroMuted: '#6D9385',
            grid: 'rgba(138, 101, 41, 0.16)',
            axisText: '#574F43',
            earthRef: '#9A6B22',
            universeRef: '#134633',
            cursorFill: 'rgba(154, 107, 34, 0.08)',
          }
        : {
            vedicFill: '#F2B84B',
            vedicMuted: 'rgba(242, 184, 75, 0.42)',
            astroFill: '#38D4FF',
            astroMuted: 'rgba(56, 212, 255, 0.42)',
            grid: 'rgba(255, 255, 255, 0.09)',
            axisText: '#9DAAC0',
            earthRef: '#F5C96B',
            universeRef: '#6CE0FF',
            cursorFill: 'rgba(255, 255, 255, 0.05)',
          },
    [isVedicModern],
  );

  const COMPACT_MOBILE_AXIS: Record<string, {en: string; hi: string}> = {
    'epoch-human': {en: '100y', hi: 'शताब्दी'},
    'epoch-kali-holocene': {en: 'Kali', hi: 'कलि'},
    'epoch-caturyuga-hominin': {en: 'Yuga', hi: 'युग'},
    'epoch-manvantara-galactic': {en: 'Manu', hi: 'मनु'},
    'epoch-kalpa-earth': {en: 'Kalpa', hi: 'कल्प'},
    'epoch-ahoratra-universe': {en: 'Univ', hi: 'ब्रह्मा'},
    'epoch-mahakalpa-stelliferous': {en: 'Mahā', hi: 'महा'},
  };

  const epochChartData = useMemo(
    () =>
      COSMIC_EPOCH_PAIRS.map((item) => ({
        ...item,
        axisLabel: isNarrowMobile
          ? language === 'hi'
            ? COMPACT_MOBILE_AXIS[item.id]?.hi || item.tierIndex
            : COMPACT_MOBILE_AXIS[item.id]?.en || item.tierIndex
          : language === 'hi'
            ? item.shortLabelHi
            : item.shortLabelEn,
        vedicPlot: unit === 'seconds' ? item.vedicLog10Seconds : item.vedicLog10Years,
        astroPlot: unit === 'seconds' ? item.astroLog10Seconds : item.astroLog10Years,
      })),
    [isNarrowMobile, language, unit],
  );

  const continuumChartData = useMemo(
    () =>
      DEEP_TIME_CONTINUUM.map((pt) => ({
        ...pt,
        axisLabel: language === 'hi' ? pt.labelHi : pt.labelEn,
      })),
    [language],
  );

  const yugaChartData = useMemo(
    () =>
      YUGA_HARMONIC_BREAKDOWN.map((item) => ({
        ...item,
        axisLabel: language === 'hi' ? item.nameHi : item.nameEn,
      })),
    [language],
  );

  const earthRefVal =
    unit === 'seconds'
      ? Number(Math.log10(AGE_OF_EARTH_YEARS * SECONDS_PER_YEAR).toFixed(2))
      : Number(Math.log10(AGE_OF_EARTH_YEARS).toFixed(2));

  const universeRefVal =
    unit === 'seconds'
      ? Number(Math.log10(AGE_OF_UNIVERSE_YEARS * SECONDS_PER_YEAR).toFixed(2))
      : Number(Math.log10(AGE_OF_UNIVERSE_YEARS).toFixed(2));

  const modeTabs: {
    id: ChartMode;
    labelEn: string;
    shortEn: string;
    labelHi: string;
    shortHi: string;
    icon: typeof BarChart3;
  }[] = [
    {id: 'epochs', labelEn: 'Epoch Alignment', shortEn: 'Epochs', labelHi: 'युग-तुलना', shortHi: 'युग', icon: BarChart3},
    {id: 'continuum', labelEn: '66-Order Sweep', shortEn: '66-Order', labelHi: 'महाकाल क्रम', shortHi: 'महाकाल', icon: TrendingUp},
    {id: 'yuga', labelEn: '4:3:2:1 Yugas', shortEn: '4:3:2:1', labelHi: 'चतुर्युग अनुपात', shortHi: '४:३:२:१', icon: Layers},
  ];

  const unitOptions: {id: TimeDisplayUnit; labelEn: string; labelHi: string}[] = [
    {id: 'years', labelEn: 'Years', labelHi: 'वर्ष'},
    {id: 'seconds', labelEn: 'Seconds', labelHi: 'सेकण्ड'},
    {id: 'earthAges', labelEn: 'Earth Ages', labelHi: 'पृथ्वी आयु'},
    {id: 'universeAges', labelEn: 'Universe Ages', labelHi: 'ब्रह्माण्ड आयु'},
  ];

  return (
    <section
      data-no-tab-swipe="true"
      aria-label={t(
        'Vedic and Modern Astrophysics Cosmological Time Scales',
        'वैदिक एवं आधुनिक खगोलभौतिकी कालमान तुलना',
      )}
      className={
        compact
          ? 'section-contain'
          : `section-contain border-t pt-5 sm:pt-10 ${
              isVedicModern ? 'border-[var(--vm-border,#D8CBB4)]' : 'border-white/[0.1]'
            }`
      }
    >
      <div
        className={`relative overflow-hidden rounded-2xl sm:rounded-3xl border p-3.5 sm:p-6 lg:p-7 ${
          isVedicModern
            ? 'border-[var(--vm-border-strong,#B68A3E)]/60 bg-[var(--vm-surface,#FDFBF4)] shadow-[0_8px_22px_rgba(28,25,21,0.07)] sm:shadow-[0_10px_30px_rgba(28,25,21,0.07)]'
            : 'border-white/[0.14] bg-[#070B14]/94 sm:bg-[#070B14]/88 shadow-[0_10px_28px_rgba(0,0,0,0.52)] sm:shadow-[0_16px_44px_rgba(0,0,0,0.58)] sm:backdrop-blur-xl'
        }`}
      >
        {/* Top Specular Hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[1px]"
          style={{
            background: isVedicModern
              ? 'linear-gradient(90deg, transparent 5%, rgba(154,107,34,0.45) 35%, rgba(19,70,51,0.45) 70%, transparent 95%)'
              : 'linear-gradient(90deg, transparent 5%, rgba(242,184,75,0.52) 35%, rgba(56,212,255,0.48) 70%, transparent 95%)',
          }}
        />

        {/* Header Row: Clean Unboxed Metadata + Display Title + Mode Segmented Control */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div
              className={`flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[10.5px] sm:text-xs ${
                isVedicModern ? 'text-[#7A5A23]' : 'text-[#A8B6CC]'
              }`}
            >
              <span className={isVedicModern ? 'font-semibold text-[#8F6014]' : 'font-semibold text-[#F5C96B]'}>
                {t('Sūrya-Siddhānta & Purāṇas', 'सूर्य-सिद्धान्त व पुराण')}
              </span>
              <span aria-hidden="true">·</span>
              <span className={isVedicModern ? 'font-semibold text-[#134633]' : 'font-semibold text-[#67E3FF]'}>
                {t('ΛCDM Astrophysics', 'आधुनिक खगोलभौतिकी')}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {t('10⁻⁴⁴ s → 10²² s', '10⁻⁴⁴ से. → 10²² से.')}
              </span>
            </div>

            <h2
              className={`mt-1 font-display text-lg font-bold tracking-tight text-balance sm:text-2xl lg:text-[1.75rem] ${
                isVedicModern ? 'text-[var(--vm-ink,#1C1915)]' : 'text-[#FFF8EC]'
              }`}
            >
              {t(
                'Cosmological Time Scales: Vedic Kāla vs. Modern Astrophysics',
                'ब्रह्माण्डीय कालमान: वैदिक कालगणना बनाम आधुनिक खगोलभौतिकी',
              )}
            </h2>

            <p
              className={`mt-1 text-xs leading-relaxed sm:text-sm ${
                isVedicModern ? 'text-[var(--vm-ink-muted,#595247)]' : 'text-[#AEBBD0]'
              }`}
            >
              {t(
                'Compare classical Sanskrit deep-time epochs against radiometric, galactic, and ΛCDM measurements across logarithmic orders of magnitude. Tap any bar to inspect primary sources.',
                'लघुगणकीय (लॉग) पैमाने पर वैदिक कालचक्र की तुलना आधुनिक रेडियोमीट्रिक, मन्दाकिनी एवं ब्रह्माण्ड आयु मापन से करें। स्रोतों के लिए किसी भी स्तम्भ को स्पर्श करें।',
              )}
            </p>
          </div>

          {/* Interactive Chart Mode Switcher */}
          <div
            role="tablist"
            aria-label={t('Chart visualization view', 'चार्ट दृश्य चयन')}
            className={`grid w-full grid-cols-3 sm:inline-flex sm:w-auto shrink-0 items-center gap-1 rounded-xl border p-1 ${
              isVedicModern
                ? 'border-[var(--vm-border,#D8CBB4)] bg-[var(--vm-surface-2,#F2EADB)]'
                : 'border-white/[0.12] bg-[#04070E]/90'
            }`}
          >
            {modeTabs.map((tab) => {
              const Icon = tab.icon;
              const active = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMode(tab.id)}
                  className={`inline-flex min-h-[36px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-2 sm:px-3 py-1.5 text-[11px] sm:text-xs font-semibold transition-colors ${
                    active
                      ? isVedicModern
                        ? 'bg-[var(--vm-accent,#134633)] text-[#FBF9F4] shadow-xs'
                        : 'bg-[#F2B84B]/22 text-[#FFF3D1] ring-1 ring-[#F2B84B]/55'
                      : isVedicModern
                        ? 'text-[var(--vm-ink-muted,#595247)] hover:text-[var(--vm-ink,#1C1915)]'
                        : 'text-[#9AA8BE] hover:text-[#FFF8EC]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span className="sm:hidden">
                    {language === 'hi' ? tab.shortHi : tab.shortEn}
                  </span>
                  <span className="hidden sm:inline">
                    {language === 'hi' ? tab.labelHi : tab.labelEn}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Calibration Toolbar: Series Filter + Unit Reference Switcher + Legend */}
        <div
          className={`mt-3.5 flex flex-col gap-2.5 border-y py-2.5 sm:flex-row sm:items-center sm:justify-between ${
            isVedicModern ? 'border-[var(--vm-border,#D8CBB4)]/80' : 'border-white/[0.08]'
          }`}
        >
          {/* Left: Clean Legend + Series Filter */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <div
              role="group"
              aria-label={t('Filter chart series', 'डेटा श्रेणी फ़िल्टर')}
              className="inline-flex items-center gap-1"
            >
              {(
                [
                  {id: 'both', labelEn: 'Both', labelHi: 'दोनों'},
                  {id: 'vedic', labelEn: 'Vedic Kāla', labelHi: 'वैदिक काल'},
                  {id: 'astro', labelEn: 'Astrophysics', labelHi: 'खगोलभौतिकी'},
                ] as {id: SeriesFocus; labelEn: string; labelHi: string}[]
              ).map((opt) => {
                const active = seriesFocus === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSeriesFocus(opt.id)}
                    className={`inline-flex min-h-[32px] items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 text-[11px] font-semibold transition-colors ${
                      active
                        ? opt.id === 'astro'
                          ? isVedicModern
                            ? 'border-[#134633] bg-[#134633]/12 text-[#134633]'
                            : 'border-[#38D4FF]/65 bg-[#38D4FF]/16 text-[#CCF4FF]'
                          : opt.id === 'vedic'
                            ? isVedicModern
                              ? 'border-[#9A6B22] bg-[#9A6B22]/12 text-[#7A5112]'
                              : 'border-[#F2B84B]/65 bg-[#F2B84B]/16 text-[#FFE4A3]'
                            : isVedicModern
                              ? 'border-[#9A6B22]/60 bg-[#F3ECE0] text-[#1C1915]'
                              : 'border-white/25 bg-white/[0.09] text-[#FFF8EC]'
                        : isVedicModern
                          ? 'border-transparent text-[#6A6256] hover:text-[#1C1915]'
                          : 'border-transparent text-[#8F9DB4] hover:text-[#FFF8EC]'
                    }`}
                  >
                    {opt.id === 'vedic' && (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-[2px]"
                        style={{backgroundColor: palette.vedicFill}}
                      />
                    )}
                    {opt.id === 'astro' && (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-[2px]"
                        style={{backgroundColor: palette.astroFill}}
                      />
                    )}
                    <span>{language === 'hi' ? opt.labelHi : opt.labelEn}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Unit Reference Switcher (active on Epoch & Inspector readouts) */}
          <div className="no-scrollbar flex items-center gap-1 overflow-x-auto">
            <span
              className={`mr-1 shrink-0 font-mono text-[10px] uppercase tracking-wider ${
                isVedicModern ? 'text-[#736A5D]' : 'text-[#8392A9]'
              }`}
            >
              {t('Unit:', 'इकाई:')}
            </span>
            {unitOptions.map((u) => {
              const active = unit === u.id;
              return (
                <button
                  key={u.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setUnit(u.id)}
                  className={`min-h-[30px] shrink-0 whitespace-nowrap rounded-lg px-2 py-1 font-mono text-[10.5px] font-semibold transition-colors ${
                    active
                      ? isVedicModern
                        ? 'bg-[#1C1915] text-[#FBF9F4]'
                        : 'bg-white/[0.15] text-[#FFF8EC]'
                      : isVedicModern
                        ? 'text-[#6A6256] hover:bg-black/[0.05] hover:text-[#1C1915]'
                        : 'text-[#8F9DB4] hover:bg-white/[0.06] hover:text-[#FFF8EC]'
                  }`}
                >
                  {language === 'hi' ? u.labelHi : u.labelEn}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Interactive Recharts Stage */}
        <div className="mt-3.5">
          <div className="mb-1.5 flex items-center justify-between gap-2 font-mono text-[10px] tabular-nums">
            <span className={isVedicModern ? 'text-[#6A6256]' : 'text-[#8C9BB2]'}>
              {mode === 'epochs'
                ? unit === 'seconds'
                  ? t('Y-Axis: Logarithmic scale · log₁₀(seconds)', 'Y-अक्ष: लघुगणकीय पैमाना · log₁₀(सेकण्ड)')
                  : t('Y-Axis: Logarithmic scale · log₁₀(years)', 'Y-अक्ष: लघुगणकीय पैमाना · log₁₀(वर्ष)')
                : mode === 'continuum'
                  ? t('Y-Axis: 66 Orders of Magnitude · log₁₀(seconds)', 'Y-अक्ष: ६६ परिमाण स्तर · log₁₀(सेकण्ड)')
                  : t('Y-Axis: Linear scale · Millions of Years (Myr)', 'Y-अक्ष: रैखिक पैमाना · दस लाख वर्ष (Myr)')}
            </span>
            <div className="hidden sm:flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2.5 rounded-[2px]"
                  style={{backgroundColor: palette.vedicFill}}
                />
                <span className={isVedicModern ? 'text-[#5C5447]' : 'text-[#C2CEE2]'}>
                  {t('Vedic Kāla', 'वैदिक काल')}
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2.5 rounded-[2px]"
                  style={{backgroundColor: palette.astroFill}}
                />
                <span className={isVedicModern ? 'text-[#5C5447]' : 'text-[#C2CEE2]'}>
                  {t('Astrophysics', 'खगोलभौतिकी')}
                </span>
              </span>
            </div>
          </div>

          <div
            className="h-[250px] w-full sm:h-[310px]"
            role="img"
            aria-label={t(
              'Interactive chart comparing Vedic cosmological time scales with modern astrophysics durations',
              'वैदिक ब्रह्माण्डीय कालमान और आधुनिक खगोलभौतिकी अवधि का तुलनात्मक चार्ट',
            )}
          >
            <ResponsiveContainer width="100%" height="100%">
              {mode === 'epochs' ? (
                <BarChart
                  data={epochChartData}
                  margin={{top: 16, right: 12, left: -12, bottom: 4}}
                  barGap={3}
                  barCategoryGap="22%"
                  onClick={(state) => {
                    const idx = state?.activeTooltipIndex;
                    if (typeof idx === 'number' && COSMIC_EPOCH_PAIRS[idx]) {
                      setSelectedEpochId(COSMIC_EPOCH_PAIRS[idx].id);
                    }
                  }}
                >
                  <CartesianGrid
                    vertical={false}
                    stroke={palette.grid}
                    strokeDasharray="3 4"
                  />
                  <XAxis
                    dataKey="axisLabel"
                    tick={{fill: palette.axisText, fontSize: 10.5}}
                    axisLine={{stroke: palette.grid}}
                    tickLine={false}
                    interval={0}
                    height={36}
                  />
                  <YAxis
                    domain={unit === 'seconds' ? [8, 24] : [0, 16]}
                    tick={{fill: palette.axisText, fontSize: 10.5}}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(val: number) => `10^${val}`}
                    width={48}
                  />
                  <Tooltip
                    cursor={{fill: palette.cursorFill}}
                    content={
                      <PrecisionTooltip
                        mode="epochs"
                        unit={unit}
                        language={language}
                        isVedicModern={isVedicModern}
                      />
                    }
                  />
                  <ReferenceLine
                    y={earthRefVal}
                    stroke={palette.earthRef}
                    strokeDasharray="4 4"
                    strokeOpacity={0.55}
                    label={{
                      value: language === 'hi' ? 'पृथ्वी · 4.54 Gyr' : 'Earth · 4.54 Gyr',
                      position: 'insideTopLeft',
                      fill: palette.earthRef,
                      fontSize: 9.5,
                      dy: 12,
                    }}
                  />
                  <ReferenceLine
                    y={universeRefVal}
                    stroke={palette.universeRef}
                    strokeDasharray="4 4"
                    strokeOpacity={0.62}
                    label={{
                      value: language === 'hi' ? 'ब्रह्माण्ड · 13.8 Gyr' : 'Universe · 13.8 Gyr',
                      position: 'insideTopLeft',
                      fill: palette.universeRef,
                      fontSize: 9.5,
                      dy: -14,
                    }}
                  />
                  {seriesFocus !== 'astro' && (
                    <Bar
                      dataKey="vedicPlot"
                      name={t('Vedic Kāla', 'वैदिक काल')}
                      radius={[5, 5, 0, 0]}
                      maxBarSize={28}
                      cursor="pointer"
                      onClick={(data) => {
                        if (data?.id) setSelectedEpochId(String(data.id));
                      }}
                    >
                      {epochChartData.map((entry) => (
                        <Cell
                          key={`vedic-${entry.id}`}
                          fill={
                            entry.id === selectedEpoch.id
                              ? palette.vedicFill
                              : palette.vedicMuted
                          }
                        />
                      ))}
                    </Bar>
                  )}
                  {seriesFocus !== 'vedic' && (
                    <Bar
                      dataKey="astroPlot"
                      name={t('Astrophysics', 'खगोलभौतिकी')}
                      radius={[5, 5, 0, 0]}
                      maxBarSize={28}
                      cursor="pointer"
                      onClick={(data) => {
                        if (data?.id) setSelectedEpochId(String(data.id));
                      }}
                    >
                      {epochChartData.map((entry) => (
                        <Cell
                          key={`astro-${entry.id}`}
                          fill={
                            entry.id === selectedEpoch.id
                              ? palette.astroFill
                              : palette.astroMuted
                          }
                        />
                      ))}
                    </Bar>
                  )}
                </BarChart>
              ) : mode === 'continuum' ? (
                <ComposedChart
                  data={continuumChartData}
                  margin={{top: 16, right: 12, left: -10, bottom: 4}}
                >
                  <defs>
                    <linearGradient id="vedicSweepGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={palette.vedicFill} stopOpacity={0.32} />
                      <stop offset="95%" stopColor={palette.vedicFill} stopOpacity={0.02} />
                    </linearGradient>
                    <linearGradient id="astroSweepGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={palette.astroFill} stopOpacity={0.28} />
                      <stop offset="95%" stopColor={palette.astroFill} stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    vertical={false}
                    stroke={palette.grid}
                    strokeDasharray="3 4"
                  />
                  <XAxis
                    dataKey="axisLabel"
                    tick={{fill: palette.axisText, fontSize: 10}}
                    axisLine={{stroke: palette.grid}}
                    tickLine={false}
                    interval="preserveStartEnd"
                    height={32}
                  />
                  <YAxis
                    domain={[-46, 25]}
                    ticks={[-40, -20, 0, 10, 20]}
                    tick={{fill: palette.axisText, fontSize: 10.5}}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(val: number) => `10^${val}`}
                    width={52}
                  />
                  <Tooltip
                    content={
                      <PrecisionTooltip
                        mode="continuum"
                        unit="seconds"
                        language={language}
                        isVedicModern={isVedicModern}
                      />
                    }
                  />
                  <ReferenceLine
                    y={0}
                    stroke={palette.axisText}
                    strokeDasharray="3 3"
                    strokeOpacity={0.5}
                    label={{
                      value: language === 'hi' ? '1 सेकण्ड (10⁰)' : '1 Second (10⁰ s)',
                      position: 'insideTopRight',
                      fill: palette.axisText,
                      fontSize: 10,
                    }}
                  />
                  <ReferenceLine
                    y={17.16}
                    stroke={palette.earthRef}
                    strokeDasharray="4 4"
                    strokeOpacity={0.5}
                    label={{
                      value: language === 'hi' ? 'कल्प / पृथ्वी (~10¹⁷ s)' : 'Kalpa / Earth (~10¹⁷ s)',
                      position: 'insideTopLeft',
                      fill: palette.earthRef,
                      fontSize: 10,
                    }}
                  />
                  {seriesFocus !== 'vedic' && (
                    <Area
                      type="monotone"
                      dataKey="astroLogSec"
                      name={t('Astrophysics', 'खगोलभौतिकी')}
                      stroke={palette.astroFill}
                      strokeWidth={2}
                      fill="url(#astroSweepGrad)"
                      dot={{r: 3.5, fill: palette.astroFill, strokeWidth: 0}}
                      activeDot={{r: 5.5}}
                      connectNulls
                    />
                  )}
                  {seriesFocus !== 'astro' && (
                    <Line
                      type="monotone"
                      dataKey="vedicLogSec"
                      name={t('Vedic Kāla', 'वैदिक काल')}
                      stroke={palette.vedicFill}
                      strokeWidth={2.5}
                      dot={{r: 4, fill: palette.vedicFill, strokeWidth: 0}}
                      activeDot={{r: 6}}
                      connectNulls={false}
                    />
                  )}
                </ComposedChart>
              ) : (
                <BarChart
                  data={yugaChartData}
                  margin={{top: 16, right: 12, left: -12, bottom: 4}}
                  barGap={6}
                  barCategoryGap="24%"
                >
                  <CartesianGrid
                    vertical={false}
                    stroke={palette.grid}
                    strokeDasharray="3 4"
                  />
                  <XAxis
                    dataKey="axisLabel"
                    tick={{fill: palette.axisText, fontSize: 11}}
                    axisLine={{stroke: palette.grid}}
                    tickLine={false}
                    height={32}
                  />
                  <YAxis
                    domain={[0, 2]}
                    tick={{fill: palette.axisText, fontSize: 10.5}}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(val: number) => `${val.toFixed(1)}M`}
                    width={46}
                  />
                  <Tooltip
                    cursor={{fill: palette.cursorFill}}
                    content={
                      <PrecisionTooltip
                        mode="yuga"
                        unit="years"
                        language={language}
                        isVedicModern={isVedicModern}
                      />
                    }
                  />
                  {seriesFocus !== 'astro' && (
                    <Bar
                      dataKey="yearsMillions"
                      name={t('Vedic Yuga (4:3:2:1)', 'वैदिक युग (४:३:२:१)')}
                      fill={palette.vedicFill}
                      radius={[6, 6, 0, 0]}
                      maxBarSize={42}
                    />
                  )}
                  {seriesFocus !== 'vedic' && (
                    <Bar
                      dataKey="astroYearsMillions"
                      name={t('Quaternary / Orbital Benchmark', 'भू-खगोलीय मानक')}
                      fill={palette.astroFill}
                      radius={[6, 6, 0, 0]}
                      maxBarSize={42}
                    />
                  )}
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        {/* Interactive Epoch Quick-Select Strip (ensures 1-tap accessibility on touch screens) */}
        <div
          role="tablist"
          aria-label={t('Select cosmological epoch to inspect', 'निरीक्षण हेतु कालखण्ड चुनें')}
          className="no-scrollbar mt-3 flex items-center gap-1.5 overflow-x-auto pb-0.5"
        >
          {COSMIC_EPOCH_PAIRS.map((pair) => {
            const active = pair.id === selectedEpoch.id;
            return (
              <button
                key={pair.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedEpochId(pair.id);
                  if (mode !== 'epochs') setMode('epochs');
                }}
                className={`inline-flex min-h-[34px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                  active
                    ? isVedicModern
                      ? 'border-[var(--vm-accent,#134633)] bg-[var(--vm-accent,#134633)] text-[#FBF9F4]'
                      : 'border-[#F2B84B]/70 bg-[#F2B84B]/18 text-[#FFE8B3]'
                    : isVedicModern
                      ? 'border-[var(--vm-border,#D8CBB4)] bg-[var(--vm-surface-2,#F2EADB)]/70 text-[#4E473D] hover:border-[#9A6B22]'
                      : 'border-white/[0.1] bg-white/[0.03] text-[#9BAAC0] hover:border-white/[0.22] hover:text-[#FFF8EC]'
                }`}
              >
                <span className="font-mono text-[10px] opacity-70">{pair.tierIndex}</span>
                <span>{language === 'hi' ? pair.shortLabelHi : pair.shortLabelEn}</span>
              </button>
            );
          })}
        </div>

        {/* Precision Telemetry & Provenance Inspector for Selected Epoch */}
        <div
          className={`mt-3.5 border-t pt-3.5 sm:pt-4 ${
            isVedicModern ? 'border-[var(--vm-border,#D8CBB4)]' : 'border-white/[0.09]'
          }`}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p
                className={`font-mono text-[10.5px] uppercase tracking-wider ${
                  isVedicModern ? 'text-[#7A5A23]' : 'text-[#96A5BC]'
                }`}
              >
                {t('Selected Tier', 'चयनित कालस्तर')} {selectedEpoch.tierIndex} ·{' '}
                {t('Magnitude Ratio', 'परिमाण अनुपात')}:{' '}
                <span
                  className={`font-bold tabular-nums ${
                    isVedicModern ? 'text-[#134633]' : 'text-[#FFE29E]'
                  }`}
                >
                  {selectedEpoch.ratioLabel}
                </span>
              </p>
              <h3
                className={`mt-0.5 font-display text-base font-bold sm:text-lg ${
                  isVedicModern ? 'text-[#1C1915]' : 'text-[#FFF8EC]'
                }`}
              >
                {language === 'hi' ? selectedEpoch.tierTitleHi : selectedEpoch.tierTitleEn}
              </h3>
            </div>

            {onOpenDualLens && (
              <button
                type="button"
                onClick={() =>
                  onOpenDualLens({
                    topicId: 'dual-time-spacetime',
                    initialLens: 'vanmaya',
                  })
                }
                className={`inline-flex min-h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  isVedicModern
                    ? 'border-[#134633]/35 bg-[#134633]/10 text-[#134633] hover:bg-[#134633] hover:text-[#FBF9F4]'
                    : 'border-[#38D4FF]/45 bg-[#38D4FF]/12 text-[#C4F3FF] hover:bg-[#38D4FF]/22'
                }`}
              >
                <Clock className="h-3.5 w-3.5 shrink-0" />
                <span>{t('Study Time in Dual-Lens', 'द्वि-दृष्टि में काल अध्ययन')}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
              </button>
            )}
          </div>

          {/* 2-Column Side-by-Side Readout (Separated by clean grid + hairline border, zero card-in-card clutter) */}
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5">
            {/* Vedic Kāla Readout */}
            <div
              className={`rounded-xl border p-3 sm:p-4 ${
                isVedicModern
                  ? 'border-[#D5C3A1] bg-[#F7F1E3]/75'
                  : 'border-[#F2B84B]/24 bg-[#0C101B]/80'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                <span
                  className={`inline-flex items-center gap-1.5 ${
                    isVedicModern ? 'text-[#8F6014]' : 'text-[#F5C96B]'
                  }`}
                >
                  <BookOpen className="h-3.5 w-3.5 shrink-0" />
                  <span>{t('Vāṇmaya · Classical Kāla', 'वाङ्मय · वैदिक काल')}</span>
                </span>
                <span className="font-devanagari text-xs opacity-85">
                  {selectedEpoch.vedicSanskrit}
                </span>
              </div>

              <p
                className={`mt-1.5 font-mono text-lg font-bold tabular-nums sm:text-xl ${
                  isVedicModern ? 'text-[#1C1915]' : 'text-[#FFF8EC]'
                }`}
              >
                {formatConvertedDuration(selectedEpoch.vedicYears, unit, language)}
              </p>

              <p
                className={`mt-0.5 text-xs font-medium ${
                  isVedicModern ? 'text-[#4E473D]' : 'text-[#D2DCEB]'
                }`}
              >
                {language === 'hi' ? selectedEpoch.vedicNameHi : selectedEpoch.vedicNameEn}
              </p>

              <div
                className={`mt-2 space-y-0.5 border-t pt-2 text-[11px] ${
                  isVedicModern
                    ? 'border-[#DDD0B6] text-[#665D4F]'
                    : 'border-white/[0.08] text-[#98A6BD]'
                }`}
              >
                <p>{language === 'hi' ? selectedEpoch.vedicFormulaHi : selectedEpoch.vedicFormulaEn}</p>
                <p className="font-mono text-[10.5px]">
                  {language === 'hi' ? selectedEpoch.vedicSourceHi : selectedEpoch.vedicSourceEn}
                </p>
              </div>
            </div>

            {/* Modern Astrophysics Readout */}
            <div
              className={`rounded-xl border p-3 sm:p-4 ${
                isVedicModern
                  ? 'border-[#C2D1C9] bg-[#F2F7F4]/75'
                  : 'border-[#38D4FF]/24 bg-[#09101C]/80'
              }`}
            >
              <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                <span
                  className={`inline-flex items-center gap-1.5 ${
                    isVedicModern ? 'text-[#134633]' : 'text-[#67E3FF]'
                  }`}
                >
                  <Atom className="h-3.5 w-3.5 shrink-0" />
                  <span>{t('Astrophysics · Empirical Scale', 'खगोलभौतिकी · प्रायोगिक माप')}</span>
                </span>
                <span className="font-mono text-[10.5px] tabular-nums opacity-85">
                  {unit === 'seconds'
                    ? `${formatPowerOfTen(selectedEpoch.astroLog10Seconds)} s`
                    : `${formatPowerOfTen(selectedEpoch.astroLog10Years)} yr`}
                </span>
              </div>

              <p
                className={`mt-1.5 font-mono text-lg font-bold tabular-nums sm:text-xl ${
                  isVedicModern ? 'text-[#1C1915]' : 'text-[#FFF8EC]'
                }`}
              >
                {formatConvertedDuration(selectedEpoch.astroYears, unit, language)}
              </p>

              <p
                className={`mt-0.5 text-xs font-medium ${
                  isVedicModern ? 'text-[#394A42]' : 'text-[#D2DCEB]'
                }`}
              >
                {language === 'hi' ? selectedEpoch.astroNameHi : selectedEpoch.astroNameEn}
              </p>

              <div
                className={`mt-2 space-y-0.5 border-t pt-2 text-[11px] ${
                  isVedicModern
                    ? 'border-[#D0DDD6] text-[#55635C]'
                    : 'border-white/[0.08] text-[#98A6BD]'
                }`}
              >
                <p>{language === 'hi' ? selectedEpoch.astroMethodHi : selectedEpoch.astroMethodEn}</p>
                <p className="font-mono text-[10.5px]">
                  {language === 'hi' ? selectedEpoch.astroSourceHi : selectedEpoch.astroSourceEn}
                </p>
              </div>
            </div>
          </div>

          {/* Methodological Comparative Note */}
          <p
            className={`mt-3 text-xs leading-relaxed ${
              isVedicModern ? 'text-[#544C41]' : 'text-[#B8C5DA]'
            }`}
          >
            {language === 'hi' ? selectedEpoch.insightHi : selectedEpoch.insightEn}
          </p>
        </div>
      </div>
    </section>
  );
});

export default CosmicTimeScaleComparator;
