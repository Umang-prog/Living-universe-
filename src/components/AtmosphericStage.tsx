import {memo, useEffect, useRef, useState} from 'react';
import {WORLD_BACKDROPS} from '../data/universeData';
import {useTheme} from '../context/ThemeContext';
import {useStageCameraDrift} from '../hooks/useAtmosphericParallax';
import {useAtmosphereIntensity} from '../hooks/useAtmosphereIntensity';
import type {NavTab, RealmType} from '../types/universe';
import {getResponsiveImageProps} from '../utils/responsiveImage';

interface AtmosphericStageProps {
  activeTab: NavTab;
  activeRealmOverride?: RealmType | null;
  moodOverride?: RealmType | null;
  customImageUrl?: string | null;
  /** Softens motion and luminance while inside a focused text reader */
  dimmed?: boolean;
}

const VEDIC_BHOJPATRA_BG = '/src/assets/images/vedic_bhojpatra_celestial_1796180470140.webp';

// Inline micro SVG noise tile (zero network request, eliminates gradient banding on OLED screens)
const CINEMA_GRAIN_SVG = `url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E")`;

const VedicModernArchivalStage = memo(function VedicModernArchivalStage({
  mood,
  dimmed,
}: {
  mood: 'vanmaya' | 'science' | 'combo';
  dimmed: boolean;
}) {
  const {vedicMood} = useTheme();
  const {intensity} = useAtmosphereIntensity();
  const stageRef = useRef<HTMLDivElement | null>(null);
  useStageCameraDrift(stageRef, {
    dimmed: dimmed || intensity === 'subtle',
    disabled: intensity === 'off',
  });

  const palette =
    vedicMood === 'surya'
      ? {
          bhojpatraOpacity: 0.42,
          bhojpatraFilter: 'sepia(0.28) saturate(1.2) contrast(1.06)',
          sunbeam:
            'radial-gradient(ellipse 74% 58% at 84% 6%, rgba(235, 162, 38, 0.34) 0%, rgba(184, 78, 24, 0.12) 46%, transparent 78%)',
          shaft:
            'conic-gradient(from 215deg at 86% -6%, transparent 0deg, rgba(246, 194, 82, 0.24) 18deg, transparent 36deg, rgba(235, 168, 52, 0.14) 52deg, transparent 74deg)',
          vignette:
            'radial-gradient(ellipse 88% 82% at 50% 34%, rgba(234, 214, 174, 0) 44%, rgba(164, 118, 56, 0.34) 100%)',
        }
      : vedicMood === 'sandhya'
        ? {
            bhojpatraOpacity: 0.28,
            bhojpatraFilter: 'hue-rotate(-14deg) saturate(0.76) contrast(1.06)',
            sunbeam:
              'radial-gradient(ellipse 74% 58% at 82% 8%, rgba(214, 168, 72, 0.24) 0%, rgba(24, 54, 97, 0.18) 50%, transparent 78%)',
            shaft:
              'conic-gradient(from 212deg at 86% -6%, transparent 0deg, rgba(226, 186, 98, 0.18) 16deg, transparent 34deg, rgba(46, 86, 148, 0.14) 52deg, transparent 74deg)',
            vignette:
              'radial-gradient(ellipse 88% 82% at 50% 34%, rgba(221, 226, 238, 0) 44%, rgba(124, 138, 176, 0.34) 100%)',
          }
        : {
            bhojpatraOpacity: 0.32,
            bhojpatraFilter: 'contrast(1.03) saturate(1.04)',
            sunbeam:
              mood === 'science'
                ? 'radial-gradient(ellipse 74% 58% at 82% 6%, rgba(18, 72, 52, 0.16) 0%, rgba(224, 172, 62, 0.14) 48%, transparent 78%)'
                : 'radial-gradient(ellipse 74% 58% at 82% 6%, rgba(232, 180, 68, 0.28) 0%, rgba(18, 72, 52, 0.09) 48%, transparent 78%)',
            shaft:
              'conic-gradient(from 214deg at 86% -8%, transparent 0deg, rgba(242, 196, 96, 0.22) 18deg, transparent 36deg, rgba(22, 86, 62, 0.08) 54deg, transparent 76deg)',
            vignette:
              'radial-gradient(ellipse 88% 82% at 50% 34%, rgba(245, 240, 227, 0) 44%, rgba(188, 168, 132, 0.34) 100%)',
          };

  return (
    <div
      ref={stageRef}
      aria-hidden="true"
      style={{contain: 'strict'}}
      className="vedic-modern-paper pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Parallax-Drifting Bhojpatra Celestial Layer */}
      <div
        className="atmo-camera-plate absolute -inset-[6%]"
        style={{
          transform:
            'translate3d(var(--atmo-cam-x, 0px), var(--atmo-cam-y, 0px), 0) scale(var(--atmo-cam-scale, 1.07))',
        }}
      >
        <img
          {...getResponsiveImageProps(VEDIC_BHOJPATRA_BG, '100vw')}
          alt=""
          decoding="async"
          className="h-full w-full object-cover object-[84%_center] sm:object-right sm:mix-blend-multiply"
          style={{
            opacity: palette.bhojpatraOpacity,
            filter: palette.bhojpatraFilter,
          }}
        />
      </div>

      {/* Volumetric Sunlit Temple Light Shafts */}
      {intensity !== 'off' && (
        <div
          className="atmo-beam-layer absolute -inset-[8%] transition-opacity duration-700"
          style={{
            background: palette.shaft,
            transform: 'translate3d(var(--atmo-beam-x, 0px), var(--atmo-beam-y, 0px), 0)',
            opacity: dimmed ? 0.5 : intensity === 'subtle' ? 0.55 : 0.95,
          }}
        />
      )}

      {/* Ambient Sunbeam Wash */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{background: palette.sunbeam}}
      />

      {/* Editorial Paper Vignette */}
      <div className="absolute inset-0" style={{background: palette.vignette}} />
    </div>
  );
});

export const AtmosphericStage = memo(function AtmosphericStage({
  activeTab,
  activeRealmOverride,
  moodOverride,
  customImageUrl,
  dimmed = false,
}: AtmosphericStageProps) {
  const {isVedicModern} = useTheme();
  const stageRef = useRef<HTMLDivElement | null>(null);

  const effectiveRealm = activeRealmOverride ?? moodOverride ?? null;

  const mood: 'vanmaya' | 'science' | 'combo' =
    effectiveRealm === 'vanmaya'
      ? 'vanmaya'
      : effectiveRealm === 'science'
        ? 'science'
        : activeTab === 'vanmaya'
          ? 'vanmaya'
          : activeTab === 'science'
            ? 'science'
            : 'combo';

  const targetBackdropUrl =
    customImageUrl ||
    WORLD_BACKDROPS[activeTab]?.imageUrl ||
    WORLD_BACKDROPS.home.imageUrl;

  // Smooth double-buffered crossfade when switching realms or topics
  const [shownBackdropUrl, setShownBackdropUrl] = useState(targetBackdropUrl);
  const [prevBackdropUrl, setPrevBackdropUrl] = useState<string | null>(null);

  useEffect(() => {
    if (targetBackdropUrl === shownBackdropUrl) return;
    setPrevBackdropUrl(shownBackdropUrl);
    setShownBackdropUrl(targetBackdropUrl);
    const timer = window.setTimeout(() => {
      setPrevBackdropUrl(null);
    }, 760);
    return () => window.clearTimeout(timer);
  }, [targetBackdropUrl, shownBackdropUrl]);

  const {intensity} = useAtmosphereIntensity();

  useStageCameraDrift(stageRef, {
    dimmed: dimmed || intensity === 'subtle',
    disabled: isVedicModern || intensity === 'off',
  });

  if (isVedicModern) {
    return <VedicModernArchivalStage mood={mood} dimmed={dimmed} />;
  }

  // Dramatic chiaroscuro multi-light studio rig tailored per realm
  const lightingRig =
    mood === 'vanmaya'
      ? {
          primaryKey:
            'radial-gradient(ellipse 76% 58% at 18% 12%, rgba(246, 178, 68, 0.42) 0%, rgba(196, 108, 32, 0.16) 44%, rgba(5, 7, 13, 0) 76%)',
          secondaryRim:
            'radial-gradient(ellipse 68% 52% at 88% 82%, rgba(186, 112, 42, 0.22) 0%, rgba(28, 36, 62, 0.14) 50%, rgba(5, 7, 13, 0) 78%)',
          godRay:
            'conic-gradient(from 138deg at 14% -10%, transparent 0deg, rgba(252, 198, 92, 0.22) 16deg, transparent 34deg, rgba(242, 166, 60, 0.13) 48deg, transparent 70deg)',
          horizonGlow:
            'radial-gradient(ellipse 90% 34% at 50% 102%, rgba(242, 176, 72, 0.20) 0%, rgba(12, 16, 28, 0) 72%)',
        }
      : mood === 'science'
        ? {
            primaryKey:
              'radial-gradient(ellipse 76% 58% at 82% 10%, rgba(62, 212, 255, 0.36) 0%, rgba(44, 114, 218, 0.16) 46%, rgba(5, 7, 13, 0) 76%)',
            secondaryRim:
              'radial-gradient(ellipse 64% 52% at 12% 84%, rgba(242, 184, 75, 0.14) 0%, rgba(24, 46, 86, 0.16) 50%, rgba(5, 7, 13, 0) 78%)',
            godRay:
              'conic-gradient(from 216deg at 86% -10%, transparent 0deg, rgba(96, 224, 255, 0.20) 15deg, transparent 32deg, rgba(120, 172, 255, 0.12) 48deg, transparent 72deg)',
            horizonGlow:
              'radial-gradient(ellipse 90% 34% at 50% 102%, rgba(56, 212, 255, 0.18) 0%, rgba(8, 14, 26, 0) 72%)',
          }
        : {
            primaryKey:
              'radial-gradient(ellipse 70% 56% at 16% 12%, rgba(246, 178, 72, 0.34) 0%, rgba(5, 7, 13, 0) 72%), radial-gradient(ellipse 70% 56% at 86% 14%, rgba(64, 210, 255, 0.30) 0%, rgba(5, 7, 13, 0) 72%)',
            secondaryRim:
              'radial-gradient(ellipse 64% 48% at 50% 52%, rgba(118, 150, 214, 0.08) 0%, rgba(5, 7, 13, 0) 74%)',
            godRay:
              'conic-gradient(from 144deg at 12% -12%, transparent 0deg, rgba(250, 194, 88, 0.18) 15deg, transparent 34deg), conic-gradient(from 218deg at 88% -12%, transparent 0deg, rgba(84, 218, 255, 0.16) 15deg, transparent 34deg)',
            horizonGlow:
              'radial-gradient(ellipse 88% 32% at 50% 103%, rgba(242, 184, 75, 0.14) 0%, rgba(56, 212, 255, 0.10) 42%, rgba(5, 7, 13, 0) 76%)',
          };

  return (
    <div
      ref={stageRef}
      aria-hidden="true"
      style={{contain: 'strict'}}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#04060C]"
    >
      {/* 1. Parallax Camera-Drifting Photographic World Plate */}
      <div
        className="atmo-camera-plate absolute -inset-[6%]"
        style={{
          transform:
            'translate3d(var(--atmo-cam-x, 0px), var(--atmo-cam-y, 0px), 0) scale(var(--atmo-cam-scale, 1.095))',
        }}
      >
        {prevBackdropUrl && (
          <img
            key={`prev-${prevBackdropUrl}`}
            {...getResponsiveImageProps(prevBackdropUrl, '100vw')}
            alt=""
            decoding="async"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover opacity-80"
          />
        )}
        <img
          key={`curr-${shownBackdropUrl}`}
          {...getResponsiveImageProps(shownBackdropUrl, '100vw')}
          alt=""
          decoding="async"
          referrerPolicy="no-referrer"
          className="atmo-backdrop-fade absolute inset-0 h-full w-full object-cover transition-opacity duration-700"
          style={{
            opacity: dimmed ? 0.52 : 0.84,
          }}
        />
      </div>

      {/* 2. Volumetric Chiaroscuro God-Rays (Faster Parallax Depth Plane) */}
      {intensity !== 'off' && (
        <div
          className="atmo-beam-layer absolute -inset-[10%] sm:mix-blend-screen transition-opacity duration-700"
          style={{
            background: lightingRig.godRay,
            transform: 'translate3d(var(--atmo-beam-x, 0px), var(--atmo-beam-y, 0px), 0)',
            opacity: dimmed ? 0.34 : intensity === 'subtle' ? 0.45 : 0.88,
          }}
        />
      )}

      {/* 3. Dramatic Primary Key Light & Secondary Counter-Rim Lighting */}
      <div
        className="absolute inset-0 sm:mix-blend-screen transition-opacity duration-700"
        style={{
          background: lightingRig.primaryKey,
          opacity: dimmed ? 0.42 : intensity === 'off' ? 0.42 : intensity === 'subtle' ? 0.65 : 0.92,
        }}
      />
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          background: lightingRig.secondaryRim,
          transform: 'translate3d(0, var(--atmo-scroll-y, 0px), 0)',
        }}
      />

      {/* 4. Subtle Atmospheric Horizon Bloom (Grounded Luminous Edge) */}
      <div
        className="absolute inset-0 sm:mix-blend-screen transition-opacity duration-700"
        style={{
          background: lightingRig.horizonGlow,
          opacity: dimmed ? 0.32 : 0.85,
        }}
      />

      {/* 5. Deep Editorial Chiaroscuro Vignette + Contrast Reading Scrim */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 92% 78% at 50% 32%, rgba(4, 6, 12, 0.04) 24%, rgba(4, 6, 12, 0.66) 100%),
            linear-gradient(180deg, rgba(4, 6, 12, 0.24) 0%, rgba(4, 6, 12, 0.44) 48%, rgba(4, 6, 12, 0.82) 100%)
          `,
        }}
      />

      {/* 6. Micro-Fine Optical Film Grain (Desktop/Tablet only — skipped on mobile GPUs for 120Hz scroll fluidity) */}
      <div
        className="hidden sm:block absolute inset-0 opacity-[0.036] mix-blend-overlay"
        style={{
          backgroundImage: CINEMA_GRAIN_SVG,
          backgroundSize: '180px 180px',
        }}
      />
    </div>
  );
});
