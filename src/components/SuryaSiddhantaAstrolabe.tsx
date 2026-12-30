import {memo, useId} from 'react';
import {useTheme} from '../context/ThemeContext';

export interface SuryaSiddhantaAstrolabeProps {
  className?: string;
  /** Optional display variant: full hero astrolabe (default) or compact folio dial */
  variant?: 'hero' | 'compact';
}

const NAKSHATRA_TICKS = Array.from({length: 27}, (_, i) => (i * 360) / 27);
const RASHI_TICKS = Array.from({length: 12}, (_, i) => i * 30);
const FINE_DEGREES = Array.from({length: 72}, (_, i) => i * 5);
const LOTUS_PETALS = Array.from({length: 8}, (_, i) => i * 45);
const STAR_POINTERS = [20, 74, 132, 198, 256, 314];

/**
 * Detailed Sūrya-Siddhānta / Yantrarāja brass astrolabe SVG component.
 * Performs a slow, constant clockwise rotation via `animate-vedic-astrolabe-cw`
 * paired with smooth CSS transitions across Vedic Modern atmosphere moods.
 */
export const SuryaSiddhantaAstrolabe = memo(function SuryaSiddhantaAstrolabe({
  className = '',
  variant = 'hero',
}: SuryaSiddhantaAstrolabeProps) {
  const {vedicMood} = useTheme();
  const uid = useId().replace(/:/g, '');
  const goldGradId = `surya-astro-gold-${uid}`;
  const goldBevelId = `surya-astro-bevel-${uid}`;
  const glowGradId = `surya-astro-glow-${uid}`;

  const colors =
    vedicMood === 'surya'
      ? {
          goldDark: '#854B0A',
          goldMid: '#C9831B',
          goldBright: '#FCE292',
          accent: '#8B2814',
          halo: 'rgba(218, 146, 28, 0.36)',
        }
      : vedicMood === 'sandhya'
        ? {
            goldDark: '#875F18',
            goldMid: '#D4A548',
            goldBright: '#FFF1BE',
            accent: '#28528A',
            halo: 'rgba(222, 180, 92, 0.34)',
          }
        : {
            goldDark: '#7A5212',
            goldMid: '#C5902C',
            goldBright: '#FBE59E',
            accent: '#124834',
            halo: 'rgba(207, 150, 46, 0.32)',
          };

  const centerOrigin = {
    transformBox: 'view-box' as const,
    transformOrigin: '160px 160px',
  };

  return (
    <svg
      viewBox="0 0 320 320"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none transition-[filter,opacity,transform] duration-500 ease-out ${className}`}
      style={{filter: `drop-shadow(0 6px 20px ${colors.halo})`}}
    >
      <defs>
        <linearGradient id={goldGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={colors.goldBright} />
          <stop offset="46%" stopColor={colors.goldMid} />
          <stop offset="100%" stopColor={colors.goldDark} />
        </linearGradient>
        <linearGradient id={goldBevelId} x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={colors.goldDark} />
          <stop offset="50%" stopColor={colors.goldBright} />
          <stop offset="100%" stopColor={colors.goldMid} />
        </linearGradient>
        <radialGradient id={glowGradId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={colors.goldBright} stopOpacity="0.28" />
          <stop offset="65%" stopColor={colors.goldMid} stopOpacity="0.09" />
          <stop offset="100%" stopColor={colors.goldMid} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft Luminous Brass Aura */}
      <circle
        cx="160"
        cy="160"
        r="152"
        fill={`url(#${glowGradId})`}
        className="transition-opacity duration-500 ease-out"
      />

      {/* Primary Calibrated Mater Ring & 27-Nakshatra / 12-Rāśi Rim (Slow Constant Clockwise Rotation) */}
      <g className="animate-vedic-astrolabe-cw" style={centerOrigin}>
        {/* Outer Yantrarāja Bezel & Engraved Mater Scale */}
        <circle
          cx="160"
          cy="160"
          r="148"
          stroke={`url(#${goldGradId})`}
          strokeWidth="2.5"
          className="transition-[stroke] duration-500 ease-out"
        />
        <circle
          cx="160"
          cy="160"
          r="141"
          stroke={`url(#${goldBevelId})`}
          strokeOpacity="0.9"
          strokeWidth="1.2"
          className="transition-[stroke] duration-500 ease-out"
        />
        <circle
          cx="160"
          cy="160"
          r="128"
          stroke={colors.goldDark}
          strokeOpacity="0.76"
          strokeWidth="1.35"
          strokeDasharray="10 4 2 4"
          className="transition-[stroke] duration-500 ease-out"
        />

        {/* 72 Fine 5-Degree Vernier Graduations */}
        {FINE_DEGREES.map((deg) => (
          <line
            key={`deg-${deg}`}
            x1="160"
            y1="14"
            x2="160"
            y2={deg % 30 === 0 ? '25' : '19'}
            stroke={deg % 30 === 0 ? colors.goldBright : colors.goldMid}
            strokeWidth={deg % 30 === 0 ? '1.65' : '0.85'}
            strokeOpacity={deg % 30 === 0 ? '0.96' : '0.72'}
            transform={`rotate(${deg} 160 160)`}
            className="transition-[stroke] duration-500 ease-out"
          />
        ))}

        {/* 27-Nakshatra Lunar Mansion Calibration Marks */}
        {NAKSHATRA_TICKS.map((deg) => (
          <line
            key={`nak-${deg}`}
            x1="160"
            y1="26"
            x2="160"
            y2="34.5"
            stroke={colors.accent}
            strokeWidth="1.4"
            strokeOpacity="0.88"
            transform={`rotate(${deg} 160 160)`}
            className="transition-[stroke] duration-500 ease-out"
          />
        ))}

        {/* 12 Rāśi Golden Diamond Cardinal & Zodiacal Nodes */}
        {RASHI_TICKS.map((deg) => (
          <rect
            key={`rashi-${deg}`}
            x="157.5"
            y="18.5"
            width="5"
            height="5"
            fill={colors.goldBright}
            stroke={colors.goldDark}
            strokeWidth="0.75"
            transform={`rotate(${deg} 160 160) rotate(45 160 21)`}
            className="transition-[fill,stroke] duration-500 ease-out"
          />
        ))}

        {/* Subtle Inner Equatorial Almucantar Arcs (Hero Detail) */}
        {variant === 'hero' && (
          <>
            <circle
              cx="160"
              cy="160"
              r="114"
              stroke={colors.goldMid}
              strokeOpacity="0.52"
              strokeWidth="0.85"
              strokeDasharray="2 5"
            />
            <circle
              cx="160"
              cy="176"
              r="98"
              stroke={colors.accent}
              strokeOpacity="0.34"
              strokeWidth="0.85"
            />
          </>
        )}
      </g>

      {/* Counter-Rotating Sūrya Ecliptic Rete & Armillary Meridian Arcs */}
      <g className="animate-vedic-astrolabe-ccw" style={centerOrigin}>
        {/* Tilted Solar & Lunar Armillary Ellipses */}
        <ellipse
          cx="160"
          cy="160"
          rx="124"
          ry="44"
          transform="rotate(-28 160 160)"
          stroke={`url(#${goldGradId})`}
          strokeWidth="1.65"
          className="transition-[stroke] duration-500 ease-out"
        />
        <ellipse
          cx="160"
          cy="160"
          rx="124"
          ry="44"
          transform="rotate(32 160 160)"
          stroke={colors.accent}
          strokeOpacity="0.74"
          strokeWidth="1.3"
          className="transition-[stroke] duration-500 ease-out"
        />

        {/* Off-Center Sūrya Ecliptic Rete Band */}
        <circle
          cx="160"
          cy="142"
          r="76"
          stroke={`url(#${goldGradId})`}
          strokeWidth="2.15"
        />
        <circle
          cx="160"
          cy="142"
          r="69"
          stroke={colors.goldBright}
          strokeOpacity="0.84"
          strokeWidth="0.95"
          strokeDasharray="4 4"
        />

        {/* Fixed-Star Rete Dagger Pointers */}
        {STAR_POINTERS.map((deg) => (
          <path
            key={`star-${deg}`}
            d="M160 55 L163.2 71 L160 67 L156.8 71 Z"
            fill={colors.goldBright}
            stroke={colors.goldDark}
            strokeWidth="0.65"
            transform={`rotate(${deg} 160 160)`}
            className="transition-[fill,stroke] duration-500 ease-out"
          />
        ))}
      </g>

      {/* Stationary Horizon & Prime Meridian Sightlines */}
      <circle
        cx="160"
        cy="160"
        r="96"
        stroke={colors.goldMid}
        strokeOpacity="0.62"
        strokeWidth="1"
        className="transition-[stroke] duration-500 ease-out"
      />
      <line
        x1="20"
        y1="160"
        x2="300"
        y2="160"
        stroke={colors.goldMid}
        strokeOpacity="0.56"
        strokeWidth="1"
        className="transition-[stroke] duration-500 ease-out"
      />
      <line
        x1="160"
        y1="20"
        x2="160"
        y2="300"
        stroke={colors.goldMid}
        strokeOpacity="0.56"
        strokeWidth="1"
        className="transition-[stroke] duration-500 ease-out"
      />

      {/* 8-Petal Inner Lotus Compass Rose & Calibrated Alidade Sight Rule */}
      <g className="animate-vedic-mandala-slow" style={centerOrigin}>
        {LOTUS_PETALS.map((deg) => (
          <path
            key={`petal-${deg}`}
            d="M160 116 C167 130, 167 142, 160 152 C153 142, 153 130, 160 116 Z"
            fill={colors.goldMid}
            fillOpacity="0.22"
            stroke={`url(#${goldGradId})`}
            strokeWidth="1.25"
            transform={`rotate(${deg} 160 160)`}
            className="transition-[fill,stroke] duration-500 ease-out"
          />
        ))}

        {/* Calibrated Alidade Rule & Vane Pointers */}
        <line
          x1="160"
          y1="44"
          x2="160"
          y2="276"
          stroke={`url(#${goldGradId})`}
          strokeWidth="2.25"
          strokeLinecap="round"
        />
        <polygon
          points="160,36 165,48 155,48"
          fill={colors.goldBright}
          stroke={colors.goldDark}
          strokeWidth="0.7"
        />
        <polygon
          points="160,284 165,272 155,272"
          fill={colors.goldBright}
          stroke={colors.goldDark}
          strokeWidth="0.7"
        />
      </g>

      {/* Central Solar Bindu Axis */}
      <circle
        cx="160"
        cy="160"
        r="16"
        fill={colors.goldMid}
        fillOpacity="0.25"
        stroke={`url(#${goldGradId})`}
        strokeWidth="1.85"
        className="transition-[fill,stroke] duration-500 ease-out"
      />
      <circle
        cx="160"
        cy="160"
        r="6.5"
        fill={colors.goldBright}
        stroke={colors.goldDark}
        strokeWidth="1.15"
        className="transition-[fill,stroke] duration-500 ease-out"
      />
      <circle
        cx="160"
        cy="160"
        r="2.4"
        fill={colors.accent}
        className="transition-[fill] duration-500 ease-out"
      />
    </svg>
  );
});
