import type {RigvedaArtVariant} from '../data/rigveda/mandalasData';

interface RigvedaMandalaArtProps {
  variant: RigvedaArtVariant;
  className?: string;
}

export function RigvedaMandalaArt({variant, className = ''}: RigvedaMandalaArtProps) {
  if (variant === 'varuna-rta') {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-b from-[#060C1D] via-[#0B172C] to-[#1A1008] ${className}`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 640 360"
          className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <radialGradient id="rv7-dawn" cx="50%" cy="54%" r="54%">
              <stop offset="0%" stopColor="#FFB87A" stopOpacity="0.52" />
              <stop offset="45%" stopColor="#6D4B8C" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#060C1D" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="rv7-rta" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFE39E" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#68D8FF" stopOpacity="0.25" />
            </linearGradient>
          </defs>
          <rect width="640" height="360" fill="url(#rv7-dawn)" />
          {/* Orbit rings symbolizing Cosmic Moral Law (Rta) */}
          <ellipse
            cx="320"
            cy="165"
            rx="168"
            ry="54"
            transform="rotate(-14 320 165)"
            fill="none"
            stroke="url(#rv7-rta)"
            strokeWidth="1.4"
            opacity="0.7"
          />
          <ellipse
            cx="320"
            cy="165"
            rx="168"
            ry="54"
            transform="rotate(14 320 165)"
            fill="none"
            stroke="#F2B84B"
            strokeWidth="1.1"
            strokeDasharray="6 7"
            opacity="0.55"
          />
          {/* Luminous Dawn / Varuna Eye Orb */}
          <circle cx="320" cy="165" r="34" fill="#FFF0C9" opacity="0.2" />
          <circle cx="320" cy="165" r="18" fill="#FFE5A3" opacity="0.88" />
          {/* Cosmic Ocean Waves of Varuna */}
          {[0, 1, 2, 3].map((i) => (
            <path
              key={i}
              d={`M0 ${252 + i * 24} Q160 ${236 + i * 24}, 320 ${252 + i * 24} T640 ${252 + i * 24}`}
              fill="none"
              stroke={i === 0 ? '#FFE29E' : '#7AD8FF'}
              strokeWidth={1.3 - i * 0.2}
              opacity={0.55 - i * 0.1}
            />
          ))}
          {[
            [118, 62],
            [214, 46],
            [438, 52],
            [528, 84],
            [154, 148],
            [486, 140],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="1.6" fill="#E8F6FF" opacity="0.75" />
          ))}
        </svg>
      </div>
    );
  }

  if (variant === 'kanva-pragatha') {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#0E0A16] via-[#120D08] to-[#08101C] ${className}`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 640 360"
          className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <radialGradient id="rv8-sound" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F5C45E" stopOpacity="0.45" />
              <stop offset="55%" stopColor="#8F4C1E" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#0E0A16" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="640" height="360" fill="url(#rv8-sound)" />
          {/* Harmonic Vedic Meter Acoustic Waves (Pragatha Chandas) */}
          {[0, 1, 2, 3, 4].map((idx) => (
            <path
              key={idx}
              d={`M0 180 Q160 ${100 + idx * 24}, 320 180 T640 180`}
              fill="none"
              stroke="#FFE39F"
              strokeWidth={1.6 - idx * 0.22}
              opacity={0.75 - idx * 0.11}
            />
          ))}
          {[0, 1, 2].map((idx) => (
            <path
              key={`inv-${idx}`}
              d={`M0 180 Q160 ${260 - idx * 28}, 320 180 T640 180`}
              fill="none"
              stroke="#38D4FF"
              strokeWidth="1"
              opacity={0.38 - idx * 0.08}
            />
          ))}
          {/* Resonance Mandala at center */}
          <circle cx="320" cy="180" r="68" fill="none" stroke="#F2B84B" strokeWidth="1" strokeDasharray="4 6" opacity="0.55" />
          <circle cx="320" cy="180" r="38" fill="none" stroke="#FFE6A8" strokeWidth="1.2" opacity="0.7" />
          <circle cx="320" cy="180" r="9" fill="#FFF3CF" />
        </svg>
      </div>
    );
  }

  if (variant === 'pavamana-soma') {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-b from-[#08131D] via-[#0F101E] to-[#1A1106] ${className}`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 640 360"
          className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <radialGradient id="rv9-soma" cx="50%" cy="42%" r="54%">
              <stop offset="0%" stopColor="#FFE59C" stopOpacity="0.62" />
              <stop offset="42%" stopColor="#D69228" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#08131D" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="640" height="360" fill="url(#rv9-soma)" />
          {/* Ascending & Descending Golden Streams of Pavamana Soma */}
          <path
            d="M320 34 C336 92, 344 136, 320 174 C296 136, 304 92, 320 34 Z"
            fill="#FFE29E"
            fillOpacity="0.26"
            stroke="#FFF0C4"
            strokeWidth="1.2"
          />
          {/* Sacred Soma Chalice / Crescent */}
          <path
            d="M236 178 C248 232, 392 232, 404 178 C374 198, 266 198, 236 178 Z"
            fill="#F2B84B"
            fillOpacity="0.22"
            stroke="#FFE39F"
            strokeWidth="1.4"
          />
          {/* Rippling elixir rings */}
          <ellipse cx="320" cy="178" rx="84" ry="16" fill="none" stroke="#FFF2CC" strokeWidth="1.2" opacity="0.7" />
          <ellipse cx="320" cy="256" rx="130" ry="18" fill="none" stroke="#F2B84B" strokeWidth="1" opacity="0.4" />
          <ellipse cx="320" cy="282" rx="176" ry="22" fill="none" stroke="#70D6FF" strokeWidth="0.9" opacity="0.28" />
          {/* Radiant Drops */}
          {[132, 152, 224].map((cy, idx) => (
            <circle key={cy} cx="320" cy={cy} r={4 - idx * 0.7} fill="#FFF6D8" opacity="0.9" />
          ))}
        </svg>
      </div>
    );
  }

  // nasadiya-hiranyagarbha (Mandala 10)
  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#04050B] via-[#0B0914] to-[#190F05] ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 640 360"
        className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id="rv10-womb" cx="50%" cy="50%" r="48%">
            <stop offset="0%" stopColor="#FFF4D0" stopOpacity="0.88" />
            <stop offset="22%" stopColor="#F2B84B" stopOpacity="0.45" />
            <stop offset="56%" stopColor="#7C4B16" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#04050B" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="640" height="360" fill="url(#rv10-womb)" />
        {/* Hiranyagarbha Golden Cosmic Egg & Primordial Spanda Rays */}
        {Array.from({length: 16}).map((_, idx) => {
          const deg = idx * 22.5;
          return (
            <line
              key={deg}
              x1="320"
              y1="180"
              x2={320 + Math.cos((deg * Math.PI) / 180) * 165}
              y2={180 + Math.sin((deg * Math.PI) / 180) * 165}
              stroke="#FFE39F"
              strokeWidth="0.7"
              strokeOpacity="0.28"
            />
          );
        })}
        <circle cx="320" cy="180" r="112" fill="none" stroke="#F2B84B" strokeWidth="1" strokeOpacity="0.32" />
        <ellipse cx="320" cy="180" rx="54" ry="72" fill="#F2B84B" fillOpacity="0.16" stroke="#FFE39E" strokeWidth="1.5" />
        <ellipse cx="320" cy="180" rx="30" ry="42" fill="#FFE29E" fillOpacity="0.24" stroke="#FFF4D4" strokeWidth="1.2" />
        <circle cx="320" cy="180" r="12" fill="#FFF9E6" />
        {[
          [88, 66],
          [166, 286],
          [498, 72],
          [552, 266],
          [224, 48],
          [428, 304],
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="1.5" fill="#FFE6A8" opacity="0.7" />
        ))}
      </svg>
    </div>
  );
}
