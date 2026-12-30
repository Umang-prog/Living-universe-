import {memo} from 'react';
import {useTheme} from '../context/ThemeContext';

interface SacredMandalaCrestProps {
  size?: 'sm' | 'md' | 'lg' | 'hero';
  tone?: 'gold' | 'cyan' | 'combo';
  spinning?: boolean;
  className?: string;
}

export const SacredMandalaCrest = memo(function SacredMandalaCrest({
  size = 'sm',
  tone = 'combo',
  spinning = false,
  className = '',
}: SacredMandalaCrestProps) {
  const {isVedicModern, vedicMood} = useTheme();
  const dim =
    size === 'hero' ? 228 : size === 'lg' ? 54 : size === 'md' ? 34 : 26;

  const vedicAccent =
    vedicMood === 'surya'
      ? '#822B1B'
      : vedicMood === 'sandhya'
        ? '#1A3A5C'
        : '#134633';
  const vedicAccentBright =
    vedicMood === 'surya'
      ? '#A83823'
      : vedicMood === 'sandhya'
        ? '#2C5885'
        : '#1F634A';

  const gold = isVedicModern ? '#9A6B22' : '#F2B84B';
  const brightGold = isVedicModern ? '#C49238' : '#FFE4A3';
  const cyan = isVedicModern ? vedicAccent : '#38D4FF';
  const brightCyan = isVedicModern ? vedicAccentBright : '#B8F0FF';

  const primary = tone === 'cyan' ? cyan : gold;
  const secondary = tone === 'gold' ? brightGold : tone === 'cyan' ? brightCyan : cyan;

  const outerSpinCls = '';
  const lotusSpinCls = '';
  const starSpinCls = '';
  const centerOrigin = {
    transformBox: 'view-box' as const,
    transformOrigin: '60px 60px',
  };

  const petals = Array.from({length: 12}, (_, i) => i * 30);

  return (
    <svg
      width={dim}
      height={dim}
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* Expanding Radar Energy Wave (Futuristic hero/lg only) */}
      {!isVedicModern && (size === 'hero' || size === 'lg') && (
        <>
          <circle
            cx="60"
            cy="60"
            r="46"
            stroke={secondary}
            strokeOpacity="0.4"
            strokeWidth="0.9"
            className={spinning ? 'animate-radar-wave' : ''}
            style={{transformOrigin: '60px 60px'}}
          />
          <circle
            cx="60"
            cy="60"
            r="46"
            stroke={primary}
            strokeOpacity="0.35"
            strokeWidth="0.9"
            className={spinning ? 'animate-radar-wave-delayed' : ''}
            style={{transformOrigin: '60px 60px'}}
          />
        </>
      )}

      {/* Outer Calibrated Astrolabe Ring */}
      <g className={outerSpinCls} style={centerOrigin}>
        <circle
          cx="60"
          cy="60"
          r="54"
          stroke={primary}
          strokeOpacity={isVedicModern ? '0.76' : '0.55'}
          strokeWidth="1.25"
          strokeDasharray="16 6 3 6"
        />
        <circle
          cx="60"
          cy="60"
          r="49"
          stroke={secondary}
          strokeOpacity={isVedicModern ? '0.52' : '0.35'}
          strokeWidth="0.85"
          strokeDasharray="2 5"
        />
        {/* Cardinal Ticks */}
        <path
          d="M60 2V11M60 109V118M2 60H11M109 60H118"
          stroke={primary}
          strokeOpacity="0.95"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M19 19L25 25M95 95L101 101M101 19L95 25M25 95L19 101"
          stroke={secondary}
          strokeOpacity="0.85"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </g>

      {/* 12-Petal Padma (Lotus) Mandala Ring */}
      <g className={lotusSpinCls} style={centerOrigin}>
        {petals.map((angle) => (
          <path
            key={angle}
            d="M60 17 C64 25, 64 31, 60 36 C56 31, 56 25, 60 17 Z"
            transform={`rotate(${angle} 60 60)`}
            stroke={primary}
            strokeOpacity={isVedicModern ? '0.72' : '0.62'}
            strokeWidth="1"
            fill={primary}
            fillOpacity={isVedicModern ? '0.13' : '0.08'}
          />
        ))}
        <circle
          cx="60"
          cy="60"
          r="35"
          stroke={secondary}
          strokeOpacity="0.56"
          strokeWidth="1"
        />
      </g>

      {/* Interlocking Sacred Śrī Yantra Star Triangles */}
      <g className={starSpinCls} style={centerOrigin}>
        <polygon
          points="60,25 90,77 30,77"
          stroke={primary}
          strokeOpacity="0.92"
          strokeWidth="1.4"
          fill={primary}
          fillOpacity={isVedicModern ? '0.09' : '0.06'}
        />
        <polygon
          points="60,95 90,43 30,43"
          stroke={secondary}
          strokeOpacity="0.88"
          strokeWidth="1.4"
          fill={secondary}
          fillOpacity={isVedicModern ? '0.07' : '0.05'}
        />
        <polygon
          points="60,36 80,71 40,71"
          stroke={brightGold}
          strokeOpacity="0.78"
          strokeWidth="1"
        />
        <polygon
          points="60,84 80,49 40,49"
          stroke={brightCyan}
          strokeOpacity="0.78"
          strokeWidth="1"
        />
      </g>

      {/* Bindu Core */}
      <g className={!isVedicModern && spinning ? 'animate-bindu-glow' : ''}>
        <circle cx="60" cy="60" r="6.5" stroke={secondary} strokeOpacity="0.72" strokeWidth="1" />
        <circle
          cx="60"
          cy="60"
          r="3.2"
          fill={isVedicModern ? (tone === 'cyan' ? vedicAccent : '#A83823') : brightGold}
        />
      </g>
    </svg>
  );
});

export {SuryaSiddhantaAstrolabe} from './SuryaSiddhantaAstrolabe';

interface CyberVedicFrameProps {
  tone?: 'gold' | 'cyan' | 'combo';
  activeTrails?: boolean;
  corners?: 'standard' | 'ornate';
}

function VedicFiligreeCorner({
  sizeClass,
  gold,
  goldLight,
  accent,
  positionClass,
  flip,
}: {
  sizeClass: string;
  gold: string;
  goldLight: string;
  accent: string;
  positionClass: string;
  flip: string;
}) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute ${sizeClass} ${positionClass}`}
      style={{
        transform: flip,
        filter: 'drop-shadow(0 1px 2px rgba(24, 18, 8, 0.24))',
      }}
    >
      {/* Outer Stepped Temple-Arch Filigree Frame */}
      <path
        d="M3 36 V11 C3 6.5 6.5 3 11 3 H36"
        stroke={gold}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      {/* Highlight Gold-Leaf Rim */}
      <path
        d="M6.5 31 V12.5 C6.5 9.2 9.2 6.5 12.5 6.5 H31"
        stroke={goldLight}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Lotus Scroll Flourish & Kalasha Curl */}
      <path
        d="M11 22 C11 15 15 11 22 11"
        stroke={gold}
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M13 13 C17 13 18.5 16 15.5 18 C13 19.5 11 17 13 13 Z"
        fill={goldLight}
        fillOpacity="0.45"
        stroke={gold}
        strokeWidth="1"
      />
      {/* Jewel Diamond Vertex */}
      <polygon points="8,8 11.2,11.2 8,14.4 4.8,11.2" fill={accent} stroke={goldLight} strokeWidth="0.7" />
      <circle cx="25.5" cy="6.5" r="1.4" fill={goldLight} />
      <circle cx="6.5" cy="25.5" r="1.4" fill={goldLight} />
    </svg>
  );
}

export const CyberVedicFrame = memo(function CyberVedicFrame({
  tone = 'combo',
  activeTrails = false,
  corners = 'standard',
}: CyberVedicFrameProps) {
  const {isVedicModern, vedicMood} = useTheme();

  if (isVedicModern) {
    const palette =
      vedicMood === 'surya'
        ? {
            gold: '#A8620E',
            goldLight: '#E8B243',
            accent: '#8B2814',
            insetBorder: 'rgba(168, 98, 14, 0.42)',
          }
        : vedicMood === 'sandhya'
          ? {
              gold: '#A37622',
              goldLight: '#E5C068',
              accent: '#183661',
              insetBorder: 'rgba(163, 118, 34, 0.40)',
            }
          : {
              gold: '#B07D22',
              goldLight: '#E6BD63',
              accent: '#124834',
              insetBorder: 'rgba(176, 125, 34, 0.38)',
            };

    const primaryStroke = tone === 'cyan' ? palette.accent : palette.gold;
    const jewelAccent = tone === 'gold' ? palette.gold : palette.accent;
    const sizeClass =
      corners === 'ornate'
        ? 'h-[26px] w-[26px] sm:h-[38px] sm:w-[38px]'
        : 'h-[20px] w-[20px] sm:h-[26px] sm:w-[26px]';
    const offsetCls = corners === 'ornate' ? '3px' : '2px';

    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[inherit]"
      >
        {/* Continuous Inner Gilded Filigree Inset Border */}
        <span
          className="absolute inset-[5px] rounded-[inherit]"
          style={{
            border: `1px solid ${palette.insetBorder}`,
            boxShadow: `inset 0 0 0 0.5px rgba(255, 246, 214, 0.45)`,
          }}
        />

        {/* Top Illuminated Gilded Archival Hairline + Center Lotus-Diamond Finial */}
        <span className="vedic-archival-hairline absolute inset-x-8 top-0 h-[2px] opacity-90" />
        <span className="vedic-archival-hairline absolute inset-x-10 bottom-0 h-[1.5px] opacity-70" />

        {corners === 'ornate' && (
          <div className="absolute top-[2px] left-1/2 -translate-x-1/2 flex items-center gap-1.5 opacity-95">
            <span
              className="h-[1px] w-7"
              style={{background: `linear-gradient(90deg, transparent, ${palette.gold})`}}
            />
            <span
              className="h-2 w-2 rotate-45 border"
              style={{backgroundColor: palette.goldLight, borderColor: palette.gold}}
            />
            <span
              className="h-[1px] w-7"
              style={{background: `linear-gradient(270deg, transparent, ${palette.gold})`}}
            />
          </div>
        )}

        {/* Four Ornate Vedic Golden Filigree Corner Brackets */}
        <VedicFiligreeCorner
          sizeClass={sizeClass}
          gold={primaryStroke}
          goldLight={palette.goldLight}
          accent={jewelAccent}
          positionClass={offsetCls === '3px' ? 'top-[3px] left-[3px]' : 'top-[2px] left-[2px]'}
          flip="none"
        />
        <VedicFiligreeCorner
          sizeClass={sizeClass}
          gold={primaryStroke}
          goldLight={palette.goldLight}
          accent={jewelAccent}
          positionClass={offsetCls === '3px' ? 'top-[3px] right-[3px]' : 'top-[2px] right-[2px]'}
          flip="scaleX(-1)"
        />
        <VedicFiligreeCorner
          sizeClass={sizeClass}
          gold={primaryStroke}
          goldLight={palette.goldLight}
          accent={jewelAccent}
          positionClass={offsetCls === '3px' ? 'bottom-[3px] left-[3px]' : 'bottom-[2px] left-[2px]'}
          flip="scaleY(-1)"
        />
        <VedicFiligreeCorner
          sizeClass={sizeClass}
          gold={primaryStroke}
          goldLight={palette.goldLight}
          accent={jewelAccent}
          positionClass={offsetCls === '3px' ? 'right-[3px] bottom-[3px]' : 'right-[2px] bottom-[2px]'}
          flip="scale(-1, -1)"
        />
      </div>
    );
  }

  const goldBorder = 'border-[#F2B84B]/80';
  const cyanBorder = 'border-[#38D4FF]/80';

  const tl = tone === 'cyan' ? cyanBorder : goldBorder;
  const tr = tone === 'gold' ? goldBorder : cyanBorder;
  const bl = tone === 'gold' ? goldBorder : cyanBorder;
  const br = tone === 'cyan' ? cyanBorder : goldBorder;

  const topTrail =
    tone === 'cyan'
      ? 'from-transparent via-[#38D4FF] to-transparent'
      : tone === 'gold'
        ? 'from-transparent via-[#F2B84B] to-transparent'
        : 'from-transparent via-[#F2B84B] to-[#38D4FF]';

  const bottomTrail =
    tone === 'gold'
      ? 'from-transparent via-[#FFE099] to-transparent'
      : tone === 'cyan'
        ? 'from-transparent via-[#7CE4FF] to-transparent'
        : 'from-transparent via-[#38D4FF] to-[#F2B84B]';

  const nodeColorTop = tone === 'cyan' ? 'bg-[#38D4FF]' : 'bg-[#F2B84B]';
  const nodeColorBottom = tone === 'gold' ? 'bg-[#F2B84B]' : 'bg-[#38D4FF]';

  const bracketSize = corners === 'ornate' ? 'h-4 w-4' : 'h-3 w-3';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[inherit]"
    >
      {/* Stepped Sci-Fi HUD Corner Brackets + Glowing Temple Diamond Vertices */}
      <span
        className={`absolute top-2.5 left-2.5 ${bracketSize} border-t-[1.5px] border-l-[1.5px] ${tl}`}
      />
      <span
        className={`absolute top-2.5 right-2.5 ${bracketSize} border-t-[1.5px] border-r-[1.5px] ${tr}`}
      />
      <span
        className={`absolute bottom-2.5 left-2.5 ${bracketSize} border-b-[1.5px] border-l-[1.5px] ${bl}`}
      />
      <span
        className={`absolute right-2.5 bottom-2.5 ${bracketSize} border-r-[1.5px] border-b-[1.5px] ${br}`}
      />

      {corners === 'ornate' && (
        <>
          <span
            className={`absolute top-2 left-2 h-1.5 w-1.5 rotate-45 ${nodeColorTop} shadow-[0_0_8px_currentColor]`}
          />
          <span
            className={`absolute top-2 right-2 h-1.5 w-1.5 rotate-45 ${nodeColorBottom} shadow-[0_0_8px_currentColor]`}
          />
          <span
            className={`absolute bottom-2 left-2 h-1.5 w-1.5 rotate-45 ${nodeColorBottom} shadow-[0_0_8px_currentColor]`}
          />
          <span
            className={`absolute right-2 bottom-2 h-1.5 w-1.5 rotate-45 ${nodeColorTop} shadow-[0_0_8px_currentColor]`}
          />
        </>
      )}

      {/* Dual Animated Neon-Amber & Electric-Cyan Perimeter Light Trails */}
      {activeTrails && (
        <>
          <span
            className={`absolute top-0 left-0 h-[1.5px] w-1/2 bg-gradient-to-r ${topTrail} opacity-90 shadow-[0_0_12px_rgba(242,184,75,0.8)] animate-hud-trail-right`}
          />
          <span
            className={`absolute bottom-0 left-0 h-[1.5px] w-1/2 bg-gradient-to-r ${bottomTrail} opacity-85 shadow-[0_0_12px_rgba(56,212,255,0.75)] animate-hud-trail-left`}
          />
        </>
      )}
    </div>
  );
});

interface SectionCalligraphyDividerProps {
  tone?: 'gold' | 'cyan' | 'combo';
  sanskritMotif?: string;
}

export const SectionCalligraphyDivider = memo(function SectionCalligraphyDivider({
  tone = 'combo',
  sanskritMotif,
}: SectionCalligraphyDividerProps) {
  const {isVedicModern} = useTheme();

  if (isVedicModern) {
    return (
      <div
        aria-hidden="true"
        className="flex items-center justify-center gap-3.5 py-2.5"
      >
        <div className="flex flex-1 flex-col gap-[3px]">
          <span className="h-[1px] w-full bg-gradient-to-r from-transparent via-[var(--vm-gold,#9A6B22)]/40 to-[var(--vm-gold,#9A6B22)]/65" />
          <span className="h-[0.5px] w-full bg-gradient-to-r from-transparent via-[var(--vm-accent,#134633)]/25 to-[var(--vm-accent,#134633)]/40" />
        </div>
        <span className="h-1.5 w-1.5 rotate-45 bg-[var(--vm-gold,#9A6B22)]" />
        {sanskritMotif ? (
          <div className="flex items-center gap-2.5">
            <SacredMandalaCrest size="sm" tone={tone} spinning />
            <span className="font-devanagari text-xs font-semibold tracking-[0.22em] text-[var(--vm-ink-muted,#595247)]">
              {sanskritMotif}
            </span>
          </div>
        ) : (
          <SacredMandalaCrest size="sm" tone={tone} spinning />
        )}
        <span className="h-1.5 w-1.5 rotate-45 bg-[var(--vm-accent,#134633)]" />
        <div className="flex flex-1 flex-col gap-[3px]">
          <span className="h-[1px] w-full bg-gradient-to-l from-transparent via-[var(--vm-gold,#9A6B22)]/40 to-[var(--vm-gold,#9A6B22)]/65" />
          <span className="h-[0.5px] w-full bg-gradient-to-l from-transparent via-[var(--vm-accent,#134633)]/25 to-[var(--vm-accent,#134633)]/40" />
        </div>
      </div>
    );
  }

  const leftGrad =
    tone === 'cyan'
      ? 'from-transparent via-[#38D4FF]/45 to-[#38D4FF]/80'
      : 'from-transparent via-[#F2B84B]/45 to-[#F2B84B]/80';
  const rightGrad =
    tone === 'gold'
      ? 'from-[#F2B84B]/80 via-[#F2B84B]/45 to-transparent'
      : 'from-[#38D4FF]/80 via-[#38D4FF]/45 to-transparent';

  return (
    <div
      aria-hidden="true"
      className="flex items-center justify-center gap-3 py-1"
    >
      <span className={`h-[1px] flex-1 bg-gradient-to-r ${leftGrad}`} />
      <span className="h-1.5 w-1.5 rotate-45 bg-[#F2B84B] shadow-[0_0_8px_rgba(242,184,75,0.85)]" />
      {sanskritMotif ? (
        <span className="font-devanagari text-xs font-medium tracking-widest text-[#F5D692]/90">
          {sanskritMotif}
        </span>
      ) : (
        <SacredMandalaCrest size="sm" tone={tone} />
      )}
      <span className="h-1.5 w-1.5 rotate-45 bg-[#38D4FF] shadow-[0_0_8px_rgba(56,212,255,0.85)]" />
      <span className={`h-[1px] flex-1 bg-gradient-to-r ${rightGrad}`} />
    </div>
  );
});
