import {memo} from 'react';
import type {LearningBook} from '../../data/learningBooksData';

interface BookCoverEmblemProps {
  symbol: LearningBook['coverSymbol'];
  accentColor: string;
}

export const BookCoverEmblem = memo(function BookCoverEmblem({
  symbol,
  accentColor,
}: BookCoverEmblemProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      className="h-20 w-20 opacity-85 transition-transform duration-500 group-hover:scale-110"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="60"
        cy="60"
        r="52"
        stroke={accentColor}
        strokeWidth="1.2"
        strokeDasharray="4 4"
        opacity="0.55"
      />
      <circle
        cx="60"
        cy="60"
        r="40"
        stroke={accentColor}
        strokeWidth="1.4"
        opacity="0.75"
      />
      {symbol === 'compass' && (
        <>
          <polygon
            points="60,16 70,54 60,46 50,54"
            fill={accentColor}
            opacity="0.85"
          />
          <polygon
            points="60,104 70,66 60,74 50,66"
            stroke={accentColor}
            strokeWidth="1.6"
          />
          <circle cx="60" cy="60" r="5" fill={accentColor} />
        </>
      )}
      {symbol === 'lotus' && (
        <>
          <path
            d="M60 22 C72 40 72 62 60 82 C48 62 48 40 60 22 Z"
            stroke={accentColor}
            strokeWidth="1.8"
            fill={accentColor}
            fillOpacity="0.18"
          />
          <path
            d="M60 82 C42 74 28 56 32 36 C46 44 54 58 60 82 Z"
            stroke={accentColor}
            strokeWidth="1.5"
          />
          <path
            d="M60 82 C78 74 92 56 88 36 C74 44 66 58 60 82 Z"
            stroke={accentColor}
            strokeWidth="1.5"
          />
        </>
      )}
      {symbol === 'anchor' && (
        <>
          <circle cx="60" cy="32" r="7" stroke={accentColor} strokeWidth="2" />
          <line x1="60" y1="39" x2="60" y2="90" stroke={accentColor} strokeWidth="2.2" />
          <line x1="42" y1="52" x2="78" y2="52" stroke={accentColor} strokeWidth="2" />
          <path
            d="M34 72 C36 86 48 94 60 94 C72 94 84 86 86 72"
            stroke={accentColor}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </>
      )}
      {symbol === 'labyrinth' && (
        <>
          <circle cx="60" cy="60" r="28" stroke={accentColor} strokeWidth="1.6" strokeDasharray="36 10" />
          <circle cx="60" cy="60" r="18" stroke={accentColor} strokeWidth="1.6" strokeDasharray="22 8" />
          <circle cx="60" cy="60" r="7" fill={accentColor} />
        </>
      )}
      {symbol === 'neural' && (
        <>
          <circle cx="60" cy="30" r="5" fill={accentColor} />
          <circle cx="34" cy="54" r="5" fill={accentColor} />
          <circle cx="86" cy="54" r="5" fill={accentColor} />
          <circle cx="44" cy="84" r="5" fill={accentColor} />
          <circle cx="76" cy="84" r="5" fill={accentColor} />
          <circle cx="60" cy="60" r="6" stroke={accentColor} strokeWidth="2" />
          <path
            d="M60 30 L34 54 L44 84 L76 84 L86 54 Z M60 30 L60 54 M34 54 L54 60 M86 54 L66 60 M44 84 L57 65 M76 84 L63 65"
            stroke={accentColor}
            strokeWidth="1.3"
          />
        </>
      )}
      {symbol === 'mirror' && (
        <>
          <polygon
            points="60,22 92,60 60,98 28,60"
            stroke={accentColor}
            strokeWidth="1.8"
            fill={accentColor}
            fillOpacity="0.14"
          />
          <line x1="60" y1="22" x2="60" y2="98" stroke={accentColor} strokeWidth="1.4" />
          <circle cx="60" cy="60" r="10" stroke={accentColor} strokeWidth="1.6" />
        </>
      )}
      {symbol === 'bonsai' && (
        <>
          <circle cx="46" cy="48" r="16" stroke={accentColor} strokeWidth="1.5" />
          <circle cx="74" cy="48" r="16" stroke={accentColor} strokeWidth="1.5" />
          <circle cx="60" cy="70" r="16" stroke={accentColor} strokeWidth="1.5" />
          <circle cx="60" cy="56" r="5" fill={accentColor} />
        </>
      )}
      {symbol === 'chess' && (
        <>
          <path
            d="M44 88 L76 88 L72 76 L48 76 Z"
            fill={accentColor}
            opacity="0.7"
          />
          <path
            d="M50 76 L54 44 L44 38 L44 28 L52 28 L52 34 L57 34 L57 26 L63 26 L63 34 L68 34 L68 28 L76 28 L76 38 L66 44 L70 76 Z"
            stroke={accentColor}
            strokeWidth="1.8"
          />
        </>
      )}
      {symbol === 'prism' && (
        <>
          <polygon
            points="60,24 92,84 28,84"
            stroke={accentColor}
            strokeWidth="2"
            fill={accentColor}
            fillOpacity="0.14"
          />
          <line x1="60" y1="24" x2="60" y2="84" stroke={accentColor} strokeWidth="1.3" />
          <line x1="44" y1="54" x2="96" y2="46" stroke={accentColor} strokeWidth="1.4" />
          <line x1="44" y1="54" x2="98" y2="62" stroke={accentColor} strokeWidth="1.4" />
        </>
      )}
      {symbol === 'lattice' && (
        <>
          <polygon points="60,24 88,40 88,76 60,92 32,76 32,40" stroke={accentColor} strokeWidth="1.8" />
          <line x1="60" y1="24" x2="60" y2="60" stroke={accentColor} strokeWidth="1.5" />
          <line x1="60" y1="60" x2="88" y2="76" stroke={accentColor} strokeWidth="1.5" />
          <line x1="60" y1="60" x2="32" y2="76" stroke={accentColor} strokeWidth="1.5" />
          <circle cx="60" cy="60" r="5" fill={accentColor} />
        </>
      )}
      {symbol === 'hourglass' && (
        <>
          <polygon
            points="38,28 82,28 60,60 82,92 38,92 60,60"
            stroke={accentColor}
            strokeWidth="1.8"
            fill={accentColor}
            fillOpacity="0.15"
          />
          <line x1="34" y1="28" x2="86" y2="28" stroke={accentColor} strokeWidth="2.2" />
          <line x1="34" y1="92" x2="86" y2="92" stroke={accentColor} strokeWidth="2.2" />
        </>
      )}
      {symbol === 'flame' && (
        <>
          <path
            d="M60 22 C76 42 84 58 76 76 C72 86 64 92 60 92 C56 92 48 86 44 76 C36 58 44 42 60 22 Z"
            stroke={accentColor}
            strokeWidth="1.8"
            fill={accentColor}
            fillOpacity="0.16"
          />
          <path
            d="M60 48 C67 58 70 68 65 78 C63 82 60 85 60 85 C60 85 57 82 55 78 C50 68 53 58 60 48 Z"
            fill={accentColor}
            opacity="0.7"
          />
        </>
      )}
    </svg>
  );
});
