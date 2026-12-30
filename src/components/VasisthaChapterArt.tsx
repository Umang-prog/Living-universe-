import type {VasisthaArtVariant} from '../data/gita/vasisthaChapters';

interface VasisthaChapterArtProps {
  variant: VasisthaArtVariant;
  className?: string;
}

export function VasisthaChapterArt({variant, className = ''}: VasisthaChapterArtProps) {
  if (variant === 'vasana-kshaya') {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#070A15] via-[#110C18] to-[#1D1206] ${className}`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 640 360"
          className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <radialGradient id="vg7-glow" cx="50%" cy="46%" r="52%">
              <stop offset="0%" stopColor="#F5C45E" stopOpacity="0.48" />
              <stop offset="45%" stopColor="#B86E24" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#070A15" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="vg7-ring" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFE6A8" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#C97F2B" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <rect width="640" height="360" fill="url(#vg7-glow)" />
          {/* Dissolving concentric waves of impressions into empty light */}
          {[46, 76, 108, 144, 184].map((r, i) => (
            <circle
              key={r}
              cx="320"
              cy="170"
              r={r}
              fill="none"
              stroke="url(#vg7-ring)"
              strokeWidth={1.6 - i * 0.22}
              strokeDasharray={i % 2 === 0 ? '6 10' : '14 8'}
              opacity={0.75 - i * 0.12}
            />
          ))}
          {/* Canvasless floating lotus embers */}
          <path
            d="M320 98 C338 136, 338 194, 320 232 C302 194, 302 136, 320 98 Z"
            fill="#F8D27A"
            fillOpacity="0.22"
            stroke="#FFE5A3"
            strokeWidth="1.2"
          />
          <path
            d="M254 166 C292 148, 348 148, 386 166 C348 184, 292 184, 254 166 Z"
            fill="#F8D27A"
            fillOpacity="0.16"
            stroke="#FFE5A3"
            strokeWidth="1"
          />
          <circle cx="320" cy="166" r="10" fill="#FFF3CC" />
          {[
            [140, 72],
            [492, 86],
            [192, 248],
            [454, 232],
            [260, 62],
            [388, 54],
            [540, 178],
            [102, 168],
          ].map(([cx, cy], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r={idx % 2 === 0 ? 2 : 1.4}
              fill="#FFE4A1"
              opacity="0.7"
            />
          ))}
        </svg>
      </div>
    );
  }

  if (variant === 'cinmatra') {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-b from-[#060C1A] via-[#0B172B] to-[#0E0B07] ${className}`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 640 360"
          className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <radialGradient id="vg8-moon" cx="50%" cy="32%" r="45%">
              <stop offset="0%" stopColor="#FFF7DE" stopOpacity="0.85" />
              <stop offset="28%" stopColor="#7FD8FF" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#060C1A" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="vg8-wave" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F2B84B" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#FFE5A3" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#38D4FF" stopOpacity="0.15" />
            </linearGradient>
          </defs>
          <rect width="640" height="360" fill="url(#vg8-moon)" />
          {/* Full moon of pure awareness */}
          <circle cx="320" cy="112" r="32" fill="#FFF8E3" opacity="0.92" />
          <circle cx="320" cy="112" r="46" fill="none" stroke="#FFE39E" strokeWidth="1" opacity="0.45" />
          <circle cx="320" cy="112" r="64" fill="none" stroke="#7AD8FF" strokeWidth="0.9" opacity="0.3" />
          {/* Starfield */}
          {[
            [92, 48],
            [176, 84],
            [236, 36],
            [408, 42],
            [476, 78],
            [556, 52],
            [132, 134],
            [506, 126],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="1.5" fill="#E6F6FF" opacity="0.75" />
          ))}
          {/* Calm mirror ocean ripples */}
          <line x1="0" y1="210" x2="640" y2="210" stroke="url(#vg8-wave)" strokeWidth="1.2" opacity="0.7" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <ellipse
              key={i}
              cx="320"
              cy={228 + i * 20}
              rx={70 + i * 44}
              ry={7 + i * 2.2}
              fill="none"
              stroke="url(#vg8-wave)"
              strokeWidth={1.3 - i * 0.15}
              opacity={0.72 - i * 0.09}
            />
          ))}
        </svg>
      </div>
    );
  }

  if (variant === 'vasistha-gita') {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#1A1005] via-[#0D0906] to-[#080B18] ${className}`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 640 360"
          className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <radialGradient id="vg9-aura" cx="50%" cy="48%" r="54%">
              <stop offset="0%" stopColor="#FFE08C" stopOpacity="0.6" />
              <stop offset="42%" stopColor="#D69228" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#0D0906" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="640" height="360" fill="url(#vg9-aura)" />
          {/* 12-petal sacred Advaita lotus yantra */}
          <g transform="translate(320 172)">
            <circle r="118" fill="none" stroke="#F2B84B" strokeWidth="1" strokeOpacity="0.35" />
            <circle r="96" fill="none" stroke="#FFE29E" strokeWidth="1.2" strokeOpacity="0.55" />
            <circle r="66" fill="none" stroke="#F2B84B" strokeWidth="0.9" strokeOpacity="0.45" />
            {Array.from({length: 12}).map((_, idx) => {
              const deg = idx * 30;
              return (
                <g key={deg} transform={`rotate(${deg})`}>
                  <path
                    d="M0 -94 C14 -68, 14 -36, 0 -22 C-14 -36, -14 -68, 0 -94 Z"
                    fill="#F2B84B"
                    fillOpacity="0.14"
                    stroke="#FFE29E"
                    strokeWidth="1"
                    strokeOpacity="0.65"
                  />
                </g>
              );
            })}
            {/* Golden inner Bindu & flame */}
            <polygon
              points="0,-40 34,20 -34,20"
              fill="none"
              stroke="#FFF0C4"
              strokeWidth="1.2"
              opacity="0.7"
            />
            <polygon
              points="0,40 34,-20 -34,-20"
              fill="none"
              stroke="#F2B84B"
              strokeWidth="1.2"
              opacity="0.7"
            />
            <circle r="11" fill="#FFF6D6" />
            <circle r="20" fill="#F2B84B" fillOpacity="0.25" />
          </g>
        </svg>
      </div>
    );
  }

  // svabhava-vishranti (Adhyaya 10)
  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-b from-[#08101E] via-[#121622] to-[#1B1207] ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 640 360"
        className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="vg10-dawn" cx="50%" cy="62%" r="60%">
            <stop offset="0%" stopColor="#FFD27D" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#9D6424" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#08101E" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="640" height="360" fill="url(#vg10-dawn)" />
        {/* Dawn Sun resting quietly */}
        <circle cx="320" cy="206" r="46" fill="#FFE19D" opacity="0.32" />
        <circle cx="320" cy="206" r="28" fill="#FFF3CF" opacity="0.68" />
        {/* Layered Himalayan silhouettes */}
        <path
          d="M0 264 L110 176 L205 224 L320 132 L438 220 L535 168 L640 246 L640 360 L0 360 Z"
          fill="#0C111E"
          fillOpacity="0.88"
        />
        <path
          d="M0 294 L145 218 L258 262 L366 196 L494 268 L640 218 L640 360 L0 360 Z"
          fill="#070910"
        />
        {/* Golden ridge highlight */}
        <path
          d="M205 224 L320 132 L438 220"
          fill="none"
          stroke="#FFE09C"
          strokeWidth="1.2"
          opacity="0.55"
        />
        {[
          [110, 62],
          [224, 48],
          [320, 38],
          [422, 54],
          [532, 72],
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="1.4" fill="#FFF1C7" opacity="0.65" />
        ))}
      </svg>
    </div>
  );
}
