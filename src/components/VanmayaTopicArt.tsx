import type {VanmayaArtVariant} from '../types/universe';

interface VanmayaTopicArtProps {
  variant: VanmayaArtVariant;
  className?: string;
}

export function VanmayaTopicArt({variant, className = ''}: VanmayaTopicArtProps) {
  switch (variant) {
    case 'krishna-yajurveda':
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-br from-[#140905] via-[#210D07] to-[#080B14] ${className}`}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 640 360"
            className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <radialGradient id="kyv-glow" cx="50%" cy="54%" r="55%">
                <stop offset="0%" stopColor="#FF9642" stopOpacity="0.52" />
                <stop offset="50%" stopColor="#B83B18" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#09070B" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="640" height="360" fill="url(#kyv-glow)" />
            {/* Śyenaciti Falcon-Shaped Vedic Brick Altar Geometry */}
            <polygon
              points="320,70 355,145 480,155 385,205 405,278 320,238 235,278 255,205 160,155 285,145"
              fill="rgba(242, 184, 75, 0.09)"
              stroke="#F2B84B"
              strokeWidth="1.6"
            />
            <polygon
              points="320,104 342,155 426,162 364,195 378,244 320,218 262,244 276,195 214,162 298,155"
              fill="none"
              stroke="#FFE099"
              strokeWidth="1"
              strokeDasharray="5 4"
              opacity="0.7"
            />
            {/* Rudra Flame & Triśūla Crest */}
            <path
              d="M320 96 C334 128, 344 152, 320 184 C296 152, 306 128, 320 96 Z"
              fill="#FFD17C"
              opacity="0.72"
            />
            <circle cx="320" cy="176" r="68" fill="none" stroke="#FFAA54" strokeWidth="0.9" opacity="0.45" />
            <text x="320" y="318" textAnchor="middle" fill="#FFE099" fontSize="14" opacity="0.72" className="font-devanagari">
              नमः शम्भवाय च मयोभवाय च
            </text>
          </svg>
        </div>
      );

    case 'brahmana-aitareya':
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-b from-[#170E06] via-[#261608] to-[#0A0A12] ${className}`}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 640 360"
            className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <radialGradient id="bra-ait" cx="50%" cy="62%" r="58%">
                <stop offset="0%" stopColor="#F5B84B" stopOpacity="0.6" />
                <stop offset="55%" stopColor="#9C5418" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#0A0A12" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="640" height="360" fill="url(#bra-ait)" />
            {/* Solar Chariot Wheel & Endless Horizon Path (Caraiveti) */}
            <circle cx="320" cy="164" r="64" fill="none" stroke="#FFE099" strokeWidth="1.6" opacity="0.82" />
            <circle cx="320" cy="164" r="46" fill="none" stroke="#F2B84B" strokeWidth="0.9" opacity="0.5" />
            {Array.from({length: 12}).map((_, idx) => {
              const rad = (idx * Math.PI) / 6;
              return (
                <line
                  key={idx}
                  x1={320 + Math.cos(rad) * 16}
                  y1={164 + Math.sin(rad) * 16}
                  x2={320 + Math.cos(rad) * 64}
                  y2={164 + Math.sin(rad) * 64}
                  stroke="#FFE29E"
                  strokeWidth="1"
                  opacity="0.6"
                />
              );
            })}
            <circle cx="320" cy="164" r="14" fill="#FFF0C4" opacity="0.88" />
            <path d="M80 286 L285 215 M560 286 L355 215" stroke="#F2B84B" strokeWidth="1.4" opacity="0.6" />
            <text x="320" y="320" textAnchor="middle" fill="#FFE099" fontSize="15" opacity="0.78" className="font-devanagari">
              चरैवेति चरैवेति
            </text>
          </svg>
        </div>
      );

    case 'brahmana-shatapatha':
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-br from-[#0F0C08] via-[#1C150C] to-[#080C14] ${className}`}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 640 360"
            className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <radialGradient id="bra-sha" cx="50%" cy="48%" r="55%">
                <stop offset="0%" stopColor="#FFE099" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#080C14" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="640" height="360" fill="url(#bra-sha)" />
            {/* 100-Path Sacred Grid (Śatapatha) */}
            {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((i) => (
              <rect
                key={i}
                x={320 - Math.abs(i) * 26 - 18}
                y={170 - Math.abs(i) * 14 - 14}
                width={Math.abs(i) * 52 + 36}
                height={Math.abs(i) * 28 + 28}
                rx="3"
                fill="none"
                stroke="#F2B84B"
                strokeWidth={i === 0 ? 1.8 : 0.9}
                opacity={0.75 - Math.abs(i) * 0.11}
              />
            ))}
            <circle cx="320" cy="170" r="10" fill="#FFE8A8" />
            <text x="320" y="320" textAnchor="middle" fill="#FFE099" fontSize="14" opacity="0.72" className="font-devanagari">
              शतपथ ब्राह्मणम् · १–१०० अध्यायाः
            </text>
          </svg>
        </div>
      );

    case 'brahmana-trayee':
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-tr from-[#0B0D18] via-[#1B130B] to-[#0D1418] ${className}`}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 640 360"
            className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
            preserveAspectRatio="xMidYMid slice"
          >
            <circle cx="250" cy="165" r="78" fill="none" stroke="#F2B84B" strokeWidth="1.4" opacity="0.7" />
            <circle cx="390" cy="165" r="78" fill="none" stroke="#62D8FF" strokeWidth="1.4" opacity="0.65" />
            <circle cx="320" cy="215" r="78" fill="none" stroke="#FFE099" strokeWidth="1.4" opacity="0.7" />
            <circle cx="320" cy="182" r="18" fill="#FFF0C4" opacity="0.82" />
            <text x="320" y="325" textAnchor="middle" fill="#FFE099" fontSize="13.5" opacity="0.72" className="font-devanagari">
              तैत्तिरीय · पञ्चविंश · गोपथ ब्राह्मणम्
            </text>
          </svg>
        </div>
      );

    case 'upanishad-brihadaranyaka':
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-b from-[#090B16] via-[#19120A] to-[#08090F] ${className}`}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 640 360"
            className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <radialGradient id="up-brih" cx="50%" cy="46%" r="55%">
                <stop offset="0%" stopColor="#FFF0C4" stopOpacity="0.68" />
                <stop offset="40%" stopColor="#F2B84B" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#090B16" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="640" height="360" fill="url(#up-brih)" />
            {/* Twin Fullness Spheres (Pūrṇamadaḥ Pūrṇamidam) */}
            <circle cx="248" cy="168" r="74" fill="none" stroke="#FFE29E" strokeWidth="1.5" opacity="0.72" />
            <circle cx="392" cy="168" r="74" fill="none" stroke="#76DCFF" strokeWidth="1.5" opacity="0.68" />
            <circle cx="320" cy="168" r="96" fill="none" stroke="#F2B84B" strokeWidth="1" strokeDasharray="4 5" opacity="0.55" />
            <circle cx="320" cy="168" r="14" fill="#FFF6DC" opacity="0.9" />
            <text x="320" y="316" textAnchor="middle" fill="#FFE29E" fontSize="14.5" opacity="0.8" className="font-devanagari">
              अहं ब्रह्मास्मि · पूर्णमदः पूर्णमिदम्
            </text>
          </svg>
        </div>
      );

    case 'upanishad-chandogya':
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-br from-[#08121B] via-[#111920] to-[#1A1208] ${className}`}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 640 360"
            className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <radialGradient id="up-chan" cx="50%" cy="50%" r="55%">
                <stop offset="0%" stopColor="#80E4FF" stopOpacity="0.45" />
                <stop offset="50%" stopColor="#F2B84B" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#08121B" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="640" height="360" fill="url(#up-chan)" />
            {/* Udgītha Acoustic Concentric Ripples around Nyagrodha Seed */}
            {[28, 52, 78, 106, 136].map((r, i) => (
              <circle
                key={r}
                cx="320"
                cy="168"
                r={r}
                fill="none"
                stroke={i % 2 === 0 ? '#FFE099' : '#6FD8FF'}
                strokeWidth={1.5 - i * 0.2}
                opacity={0.78 - i * 0.12}
              />
            ))}
            <circle cx="320" cy="168" r="8" fill="#FFF5D6" />
            <text x="320" y="320" textAnchor="middle" fill="#FFE099" fontSize="14.5" opacity="0.8" className="font-devanagari">
              तत्त्वमसि · सर्वं खल्विदं ब्रह्म
            </text>
          </svg>
        </div>
      );

    case 'upanishad-kaushitaki':
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-b from-[#070B19] via-[#111830] to-[#160F08] ${className}`}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 640 360"
            className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
            preserveAspectRatio="xMidYMid slice"
          >
            <defs>
              <radialGradient id="up-kau" cx="50%" cy="38%" r="55%">
                <stop offset="0%" stopColor="#B8EAFF" stopOpacity="0.52" />
                <stop offset="60%" stopColor="#F2B84B" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#070B19" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="640" height="360" fill="url(#up-kau)" />
            {/* Crescent Moon Portal & Ascending Devayāna Rays */}
            <path
              d="M320 68 A64 64 0 1 0 382 148 A48 48 0 1 1 320 68 Z"
              fill="#D4F2FF"
              opacity="0.85"
            />
            {[200, 260, 320, 380, 440].map((x, idx) => (
              <path
                key={x}
                d={`M${x} 290 Q320 215, 320 135`}
                fill="none"
                stroke={idx === 2 ? '#FFE099' : '#76DAFF'}
                strokeWidth="1.2"
                opacity="0.52"
              />
            ))}
            <text x="320" y="320" textAnchor="middle" fill="#FFE099" fontSize="14" opacity="0.78" className="font-devanagari">
              प्राणो ब्रह्मेति · प्रज्ञात्मा
            </text>
          </svg>
        </div>
      );

    case 'upanishad-maitri':
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-br from-[#120D07] via-[#211509] to-[#0A0E17] ${className}`}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 640 360"
            className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
            preserveAspectRatio="xMidYMid slice"
          >
            {/* Ṣaḍaṅga Yoga 6-Pointed Star Yantra */}
            <polygon
              points="320,76 404,222 236,222"
              fill="rgba(242,184,75,0.08)"
              stroke="#FFE099"
              strokeWidth="1.5"
            />
            <polygon
              points="320,270 404,124 236,124"
              fill="rgba(56,212,255,0.06)"
              stroke="#76DAFF"
              strokeWidth="1.5"
            />
            <circle cx="320" cy="173" r="24" fill="#F2B84B" opacity="0.28" />
            <circle cx="320" cy="173" r="10" fill="#FFF3D1" />
            <text x="320" y="320" textAnchor="middle" fill="#FFE099" fontSize="14" opacity="0.78" className="font-devanagari">
              षडङ्ग योग · शान्त आत्मा
            </text>
          </svg>
        </div>
      );

    case 'vedanga-shiksha':
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-br from-[#120A07] via-[#1C120B] to-[#08101C] ${className}`}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 640 360"
            className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
            preserveAspectRatio="xMidYMid slice"
          >
            {/* Udātta / Anudātta / Svarita Harmonic Acoustic Waveforms */}
            <path
              d="M60 175 C130 95, 190 255, 260 175 C330 95, 390 255, 460 175 C515 110, 545 215, 580 175"
              fill="none"
              stroke="#FFE099"
              strokeWidth="2.2"
              opacity="0.88"
            />
            <path
              d="M60 175 C140 240, 200 110, 280 175 C360 240, 420 110, 500 175 C540 205, 560 155, 580 175"
              fill="none"
              stroke="#68D8FF"
              strokeWidth="1.4"
              opacity="0.65"
            />
            <line x1="60" y1="175" x2="580" y2="175" stroke="#F2B84B" strokeDasharray="4 6" opacity="0.45" />
            <text x="320" y="316" textAnchor="middle" fill="#FFE099" fontSize="14.5" opacity="0.82" className="font-devanagari">
              शिक्षा · उदात्त · अनुदात्त · स्वरित
            </text>
          </svg>
        </div>
      );

    case 'vedanga-kalpa':
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-br from-[#160D06] via-[#201308] to-[#090C14] ${className}`}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 640 360"
            className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
            preserveAspectRatio="xMidYMid slice"
          >
            <rect x="225" y="88" width="190" height="190" fill="none" stroke="#F2B84B" strokeWidth="1.5" opacity="0.78" />
            <rect
              x="253"
              y="116"
              width="134"
              height="134"
              transform="rotate(45 320 183)"
              fill="rgba(242,184,75,0.08)"
              stroke="#FFE099"
              strokeWidth="1.3"
            />
            <circle cx="320" cy="183" r="36" fill="none" stroke="#70D6FF" strokeWidth="1.3" opacity="0.72" />
            <circle cx="320" cy="183" r="10" fill="#FFE49F" />
            <text x="320" y="320" textAnchor="middle" fill="#FFE099" fontSize="14" opacity="0.78" className="font-devanagari">
              कल्पसूत्र · यज्ञ-विधि-विन्यासः
            </text>
          </svg>
        </div>
      );

    case 'vedanga-vyakarana':
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-b from-[#0A0E1C] via-[#131424] to-[#171007] ${className}`}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 640 360"
            className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
            preserveAspectRatio="xMidYMid slice"
          >
            {/* Śiva Ḍamaru Hourglass & 14 Māheśvara Sūtra Nodes */}
            <polygon points="240,86 400,86 320,175" fill="rgba(242,184,75,0.1)" stroke="#FFE099" strokeWidth="1.6" />
            <polygon points="240,264 400,264 320,175" fill="rgba(56,212,255,0.08)" stroke="#74DCFF" strokeWidth="1.6" />
            {Array.from({length: 7}).map((_, i) => (
              <circle key={`top-${i}`} cx={245 + i * 25} cy={72} r="3" fill="#FFE099" opacity="0.82" />
            ))}
            {Array.from({length: 7}).map((_, i) => (
              <circle key={`bot-${i}`} cx={245 + i * 25} cy={278} r="3" fill="#74DCFF" opacity="0.82" />
            ))}
            <circle cx="320" cy="175" r="12" fill="#FFF3D1" />
            <text x="320" y="322" textAnchor="middle" fill="#FFE099" fontSize="14" opacity="0.78" className="font-devanagari">
              अइउण् ऋऌक् · अष्टाध्यायी व्याकरणम्
            </text>
          </svg>
        </div>
      );

    case 'vedanga-nirukta':
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-tr from-[#0C1214] via-[#17140A] to-[#080B14] ${className}`}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 640 360"
            className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
            preserveAspectRatio="xMidYMid slice"
          >
            {/* Root Dhātu Branching into 4 Padajātas */}
            <circle cx="320" cy="242" r="22" fill="#F2B84B" opacity="0.28" stroke="#FFE099" strokeWidth="1.5" />
            <circle cx="320" cy="242" r="7" fill="#FFF2CD" />
            {[150, 260, 380, 490].map((tx, idx) => (
              <g key={tx}>
                <path
                  d={`M320 220 Q320 155, ${tx} 112`}
                  fill="none"
                  stroke={idx % 2 === 0 ? '#FFE099' : '#6FD8FF'}
                  strokeWidth="1.6"
                  opacity="0.8"
                />
                <circle cx={tx} cy={104} r="14" fill="rgba(242,184,75,0.12)" stroke="#FFE099" strokeWidth="1.2" />
              </g>
            ))}
            <text x="320" y="318" textAnchor="middle" fill="#FFE099" fontSize="14" opacity="0.78" className="font-devanagari">
              नाम · आख्यात · उपसर्ग · निपात (निरुक्तम्)
            </text>
          </svg>
        </div>
      );

    case 'vedanga-chanda':
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-b from-[#0E0B18] via-[#1A130B] to-[#080B12] ${className}`}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 640 360"
            className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
            preserveAspectRatio="xMidYMid slice"
          >
            {/* Piṅgala Meru-Prastāra Combinatorial Pyramid */}
            {[0, 1, 2, 3, 4].map((row) =>
              Array.from({length: row + 1}).map((_, col) => {
                const cx = 320 + (col - row / 2) * 54;
                const cy = 84 + row * 42;
                return (
                  <g key={`${row}-${col}`}>
                    <polygon
                      points={`${cx},${cy - 14} ${cx + 18},${cy} ${cx},${cy + 14} ${cx - 18},${cy}`}
                      fill="rgba(242,184,75,0.14)"
                      stroke={col === 0 || col === row ? '#FFE099' : '#6FD8FF'}
                      strokeWidth="1.2"
                    />
                  </g>
                );
              }),
            )}
            <text x="320" y="320" textAnchor="middle" fill="#FFE099" fontSize="14" opacity="0.78" className="font-devanagari">
              मेरु-प्रस्तार · पिङ्गल छन्दःशास्त्रम्
            </text>
          </svg>
        </div>
      );

    case 'vedanga-jyotisha':
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-b from-[#050A18] via-[#0B162D] to-[#140E08] ${className}`}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 640 360"
            className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
            preserveAspectRatio="xMidYMid slice"
          >
            {/* 27 Nakṣatra Ecliptic Astrolabe */}
            <circle cx="320" cy="172" r="102" fill="none" stroke="#6CD6FF" strokeWidth="1.4" opacity="0.7" />
            <circle cx="320" cy="172" r="76" fill="none" stroke="#F2B84B" strokeWidth="1.2" opacity="0.8" />
            <ellipse cx="320" cy="172" rx="102" ry="34" transform="rotate(-18 320 172)" fill="none" stroke="#FFE099" strokeWidth="1" opacity="0.65" />
            {Array.from({length: 27}).map((_, i) => {
              const a = (i * 2 * Math.PI) / 27;
              return (
                <circle
                  key={i}
                  cx={320 + Math.cos(a) * 102}
                  cy={172 + Math.sin(a) * 102}
                  r={i % 3 === 0 ? 2.6 : 1.4}
                  fill={i % 3 === 0 ? '#FFE29E' : '#9CE8FF'}
                />
              );
            })}
            <circle cx="320" cy="172" r="16" fill="#FFE29E" opacity="0.88" />
            <text x="320" y="320" textAnchor="middle" fill="#FFE099" fontSize="14" opacity="0.78" className="font-devanagari">
              यथा शिखा मयूराणां · वेदाङ्ग ज्योतिषम्
            </text>
          </svg>
        </div>
      );

    case 'darshana-sankhya':
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-b from-[#0E0B16] via-[#1B1208] to-[#080A12] ${className}`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 640 360" className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105" preserveAspectRatio="xMidYMid slice">
            {/* Puruṣa Witness Orb Above Triguṇa Prakṛti Triangle */}
            <circle cx="320" cy="96" r="24" fill="#FFF3D1" opacity="0.88" />
            <circle cx="320" cy="96" r="42" fill="none" stroke="#FFE099" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.7" />
            <polygon points="320,148 440,270 200,270" fill="rgba(242,184,75,0.08)" stroke="#F2B84B" strokeWidth="1.6" />
            <line x1="255" y1="212" x2="385" y2="212" stroke="#70D6FF" strokeWidth="1.2" opacity="0.7" />
            <line x1="226" y1="242" x2="414" y2="242" stroke="#FF8D6B" strokeWidth="1.2" opacity="0.7" />
            <text x="320" y="318" textAnchor="middle" fill="#FFE099" fontSize="14" opacity="0.78" className="font-devanagari">
              पुरुष-प्रकृति विवेक · पञ्चविंशति तत्त्वानि
            </text>
          </svg>
        </div>
      );

    case 'darshana-yoga':
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-b from-[#0A0E1C] via-[#121626] to-[#181108] ${className}`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 640 360" className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105" preserveAspectRatio="xMidYMid slice">
            {/* 8-Petalled Aṣṭāṅga Lotus Stilling into Sahasrāra Bindu */}
            {Array.from({length: 8}).map((_, i) => (
              <ellipse
                key={i}
                cx="320"
                cy="170"
                rx="88"
                ry="26"
                transform={`rotate(${i * 22.5} 320 170)`}
                fill="none"
                stroke={i % 2 === 0 ? '#FFE099' : '#6ED8FF'}
                strokeWidth="1.2"
                opacity="0.65"
              />
            ))}
            <circle cx="320" cy="170" r="14" fill="#FFF3D1" />
            <text x="320" y="320" textAnchor="middle" fill="#FFE099" fontSize="14" opacity="0.78" className="font-devanagari">
              योगश्चित्तवृत्तिनिरोधः · अष्टाङ्ग योग
            </text>
          </svg>
        </div>
      );

    case 'darshana-nyaya':
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-br from-[#07101C] via-[#0F1828] to-[#171108] ${className}`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 640 360" className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105" preserveAspectRatio="xMidYMid slice">
            {/* 4 Pramāṇa Diamond & 5-Avayava Logic Prism */}
            <polygon points="320,76 424,172 320,268 216,172" fill="rgba(56,212,255,0.08)" stroke="#70D6FF" strokeWidth="1.6" />
            <polygon points="320,104 396,172 320,240 244,172" fill="none" stroke="#FFE099" strokeWidth="1.3" />
            <circle cx="320" cy="172" r="10" fill="#FFE29E" />
            <text x="320" y="320" textAnchor="middle" fill="#FFE099" fontSize="14" opacity="0.78" className="font-devanagari">
              प्रत्यक्षानुमानोपमानशब्दाः प्रमाणानि
            </text>
          </svg>
        </div>
      );

    case 'darshana-vaisheshika':
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-br from-[#08121A] via-[#0D1A26] to-[#161209] ${className}`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 640 360" className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105" preserveAspectRatio="xMidYMid slice">
            {/* Paramāṇu Crystalline Hexagonal Lattice */}
            {Array.from({length: 6}).map((_, i) => {
              const a = (i * Math.PI) / 3;
              const x = 320 + Math.cos(a) * 68;
              const y = 170 + Math.sin(a) * 68;
              return (
                <g key={i}>
                  <line x1="320" y1="170" x2={x} y2={y} stroke="#70D6FF" strokeWidth="1.3" opacity="0.65" />
                  <circle cx={x} cy={y} r="14" fill="rgba(242,184,75,0.12)" stroke="#FFE099" strokeWidth="1.3" />
                </g>
              );
            })}
            <circle cx="320" cy="170" r="16" fill="#70D6FF" opacity="0.32" stroke="#FFE099" strokeWidth="1.5" />
            <text x="320" y="320" textAnchor="middle" fill="#FFE099" fontSize="14" opacity="0.78" className="font-devanagari">
              द्रव्यगुणकर्मसामान्यविशेषसमवायाः · परमाणुवादः
            </text>
          </svg>
        </div>
      );

    case 'darshana-mimamsa':
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-b from-[#170E06] via-[#24160A] to-[#0B0C14] ${className}`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 640 360" className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105" preserveAspectRatio="xMidYMid slice">
            {/* Dharma-Dīpa & Eternal Śabda Waves */}
            <path d="M250 232 Q320 264 390 232 L365 198 L275 198 Z" fill="rgba(242,184,75,0.18)" stroke="#F2B84B" strokeWidth="1.5" />
            <path d="M320 105 C342 142, 344 176, 320 198 C296 176, 298 142, 320 105 Z" fill="#FFE099" opacity="0.88" />
            {[54, 84, 114].map((r) => (
              <circle key={r} cx="320" cy="162" r={r} fill="none" stroke="#F2B84B" strokeWidth="0.9" strokeDasharray="6 6" opacity="0.52" />
            ))}
            <text x="320" y="320" textAnchor="middle" fill="#FFE099" fontSize="14" opacity="0.78" className="font-devanagari">
              अथातो धर्मजिज्ञासा · चोदनालक्षणोऽर्थो धर्मः
            </text>
          </svg>
        </div>
      );

    case 'darshana-vedanta':
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-b from-[#090C18] via-[#161109] to-[#05070D] ${className}`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 640 360" className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105" preserveAspectRatio="xMidYMid slice">
            {/* Bindu Expanding Into Concentric Non-Dual Spheres */}
            <circle cx="320" cy="170" r="106" fill="none" stroke="#F2B84B" strokeWidth="1.2" opacity="0.48" />
            <circle cx="320" cy="170" r="76" fill="none" stroke="#FFE099" strokeWidth="1.5" opacity="0.72" />
            <circle cx="320" cy="170" r="46" fill="none" stroke="#70D6FF" strokeWidth="1.4" opacity="0.75" />
            <circle cx="320" cy="170" r="14" fill="#FFF7DF" />
            <text x="320" y="320" textAnchor="middle" fill="#FFE099" fontSize="14" opacity="0.8" className="font-devanagari">
              अथातो ब्रह्मजिज्ञासा · जन्माद्यस्य यतः
            </text>
          </svg>
        </div>
      );

    case 'sutra-shrauta':
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-br from-[#180C05] via-[#241309] to-[#0A0B12] ${className}`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 640 360" className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105" preserveAspectRatio="xMidYMid slice">
            {/* Three Vedic Fires: Gārhapatya (Circle), Dakṣiṇāgni (Crescent), Āhavanīya (Square) */}
            <circle cx="195" cy="175" r="48" fill="rgba(242,184,75,0.12)" stroke="#FFE099" strokeWidth="1.6" />
            <path d="M295 222 A52 52 0 0 0 375 222 A40 40 0 0 1 295 222 Z" fill="rgba(255,152,66,0.28)" stroke="#FFAA54" strokeWidth="1.4" />
            <rect x="405" y="128" width="94" height="94" fill="rgba(242,184,75,0.12)" stroke="#FFE099" strokeWidth="1.6" />
            <text x="320" y="318" textAnchor="middle" fill="#FFE099" fontSize="14" opacity="0.78" className="font-devanagari">
              गार्हपत्य · दक्षिणाग्नि · आहवनीय (श्रौतसूत्रम्)
            </text>
          </svg>
        </div>
      );

    case 'sutra-grihya':
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-b from-[#150E08] via-[#21160B] to-[#0B0E17] ${className}`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 640 360" className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105" preserveAspectRatio="xMidYMid slice">
            {/* Saptapadī Seven Lotus Steps Around Sacred Gṛhya Hearth */}
            <rect x="285" y="135" width="70" height="70" rx="6" fill="rgba(242,184,75,0.16)" stroke="#FFE099" strokeWidth="1.5" />
            {Array.from({length: 7}).map((_, i) => (
              <circle
                key={i}
                cx={140 + i * 60}
                cy={246 - Math.sin((i / 6) * Math.PI) * 18}
                r="10"
                fill={i === 3 ? '#FFE099' : 'rgba(242,184,75,0.22)'}
                stroke="#F2B84B"
                strokeWidth="1.2"
              />
            ))}
            <text x="320" y="320" textAnchor="middle" fill="#FFE099" fontSize="14" opacity="0.78" className="font-devanagari">
              षोडश संस्काराः · पञ्चमहायज्ञाः (गृह्यसूत्रम्)
            </text>
          </svg>
        </div>
      );

    case 'sutra-dharma':
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-b from-[#0E1019] via-[#1B140A] to-[#080B12] ${className}`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 640 360" className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105" preserveAspectRatio="xMidYMid slice">
            {/* Dharma Scales & Cosmic Pillar */}
            <line x1="320" y1="88" x2="320" y2="256" stroke="#FFE099" strokeWidth="2" />
            <line x1="196" y1="126" x2="444" y2="126" stroke="#F2B84B" strokeWidth="1.8" />
            <path d="M196 126 L168 198 L224 198 Z" fill="rgba(242,184,75,0.12)" stroke="#FFE099" strokeWidth="1.3" />
            <path d="M444 126 L416 198 L472 198 Z" fill="rgba(56,212,255,0.1)" stroke="#70D6FF" strokeWidth="1.3" />
            <line x1="258" y1="256" x2="382" y2="256" stroke="#F2B84B" strokeWidth="2" />
            <text x="320" y="320" textAnchor="middle" fill="#FFE099" fontSize="14" opacity="0.78" className="font-devanagari">
              वेदो धर्ममूलम् · अष्टावात्मगुणाः (धर्मसूत्रम्)
            </text>
          </svg>
        </div>
      );

    case 'sutra-sulba':
      return (
        <div
          className={`relative overflow-hidden bg-gradient-to-br from-[#0B111C] via-[#18130B] to-[#080B12] ${className}`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 640 360" className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105" preserveAspectRatio="xMidYMid slice">
            {/* Baudhāyana Diagonal Theorem + Squaring the Circle */}
            <rect x="200" y="96" width="240" height="150" fill="rgba(242,184,75,0.08)" stroke="#FFE099" strokeWidth="1.6" />
            <line x1="200" y1="246" x2="440" y2="96" stroke="#6ED8FF" strokeWidth="2" />
            <circle cx="320" cy="171" r="90" fill="none" stroke="#F2B84B" strokeWidth="1.2" strokeDasharray="5 5" opacity="0.75" />
            <rect x="200" y="232" width="14" height="14" fill="none" stroke="#FFE099" strokeWidth="1.2" />
            <text x="320" y="320" textAnchor="middle" fill="#FFE099" fontSize="13.5" opacity="0.8" className="font-devanagari">
              दीर्घचतुरस्रस्याक्ष्णया रज्जुः · शुल्वसूत्रम्
            </text>
          </svg>
        </div>
      );
  }
}
