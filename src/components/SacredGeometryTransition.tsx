import {useEffect, useRef} from 'react';
import {useReducedMotion} from 'motion/react';
import type {RealmType} from '../types/universe';

export interface SacredGeometryTransitionProps {
  /** Monotonically increasing counter that triggers a fresh burst on every toggle */
  burstKey: number;
  /** Target realm being transitioned into */
  targetRealm: RealmType;
  /** Direction of lens travel: 1 = Vāṇmaya -> Science, -1 = Science -> Vāṇmaya */
  direction: 1 | -1;
  /** Theme surface awareness so linework & particles maintain crisp contrast in both themes */
  isVedicModern: boolean;
  /** Optional dual-harmony mode when entering Split Compare */
  isDualHarmony?: boolean;
  /** Visual variant: 'stage' covers the reading plate/stage; 'toggle' is a tight burst over the switcher */
  variant?: 'stage' | 'toggle';
  className?: string;
}

interface GeometryParticle {
  // Start position (normalized around center)
  x: number;
  y: number;
  // Target geometric vertex position
  tx: number;
  ty: number;
  // Secondary drift velocity after settling on geometry vertex
  vx: number;
  vy: number;
  // Spring physics state
  px: number;
  py: number;
  pvx: number;
  pvy: number;
  radius: number;
  color: string;
  alpha: number;
  delay: number;
  twinklePhase: number;
  shape: 'dot' | 'diamond' | 'ring';
}

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5)); // ~137.508°

function getPalette(realm: RealmType, isVedicModern: boolean, isDualHarmony: boolean) {
  if (isDualHarmony) {
    return isVedicModern
      ? {
          primary: '#8A6529',
          secondary: '#154734',
          glow: 'rgba(138, 101, 41, 0.22)',
          particles: ['#8A6529', '#B8893A', '#154734', '#267358', '#C6A15B'],
        }
      : {
          primary: '#F2B84B',
          secondary: '#38D4FF',
          glow: 'rgba(242, 184, 75, 0.28)',
          particles: ['#F2B84B', '#FFE29E', '#38D4FF', '#9CEBFF', '#FFF3D6'],
        };
  }

  if (realm === 'vanmaya') {
    return isVedicModern
      ? {
          primary: '#8A6529',
          secondary: '#B88A3B',
          glow: 'rgba(138, 101, 41, 0.22)',
          particles: ['#8A6529', '#A87C32', '#C59A4B', '#6E4E1C', '#D4AC5E'],
        }
      : {
          primary: '#F2B84B',
          secondary: '#FFD982',
          glow: 'rgba(242, 184, 75, 0.34)',
          particles: ['#F2B84B', '#FFE29E', '#E3A136', '#FFF3D6', '#D48C28'],
        };
  }

  return isVedicModern
    ? {
        primary: '#154734',
        secondary: '#267358',
        glow: 'rgba(21, 71, 52, 0.22)',
        particles: ['#154734', '#1F634B', '#2E8366', '#0E3425', '#469B7E'],
      }
    : {
        primary: '#38D4FF',
        secondary: '#8CEBFF',
        glow: 'rgba(56, 212, 255, 0.34)',
        particles: ['#38D4FF', '#9CEBFF', '#60A5FA', '#E0FAFF', '#22B8E6'],
      };
}

/**
 * Draws a Sri Yantra / Padma Lotus sacred geometry projection (Vāṇmaya realm)
 * with smooth spring-eased expansion and gentle counter-rotation.
 */
function drawVanmayaSacredGeometry(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  baseRadius: number,
  progress: number,
  envelope: number,
  primary: string,
  secondary: string,
  rotationOffset: number,
) {
  ctx.save();
  ctx.translate(cx, cy);

  // Outer sacred mandalas (3 harmonic concentric rings)
  const ringRatios = [0.42, 0.72, 1.0];
  ringRatios.forEach((ratio, idx) => {
    const r = baseRadius * ratio * (0.68 + 0.36 * progress);
    ctx.beginPath();
    ctx.arc(0, 0, Math.max(1, r), 0, Math.PI * 2);
    ctx.strokeStyle = idx === 1 ? secondary : primary;
    ctx.globalAlpha = envelope * (idx === 2 ? 0.38 : 0.52);
    ctx.lineWidth = idx === 1 ? 1.15 : 0.85;
    ctx.stroke();
  });

  // 8-Petal Padma (Sacred Lotus) arcs
  const petalCount = 8;
  const lotusRadius = baseRadius * 0.72 * (0.68 + 0.36 * progress);
  ctx.save();
  ctx.rotate(rotationOffset * 0.45);
  ctx.strokeStyle = secondary;
  ctx.lineWidth = 0.9;
  ctx.globalAlpha = envelope * 0.46;
  for (let i = 0; i < petalCount; i++) {
    const angle = (i / petalCount) * Math.PI * 2;
    const nextAngle = ((i + 0.5) / petalCount) * Math.PI * 2;
    const prevAngle = ((i - 0.5) / petalCount) * Math.PI * 2;
    const innerR = lotusRadius * 0.62;
    const tipR = lotusRadius * 1.14;
    ctx.beginPath();
    ctx.moveTo(Math.cos(prevAngle) * innerR, Math.sin(prevAngle) * innerR);
    ctx.quadraticCurveTo(
      Math.cos(angle) * tipR,
      Math.sin(angle) * tipR,
      Math.cos(nextAngle) * innerR,
      Math.sin(nextAngle) * innerR,
    );
    ctx.stroke();
  }
  ctx.restore();

  // Interlocked Trikoṇa (Sri Yantra Śiva/Śakti upward & downward triangles)
  const triRadius = baseRadius * 0.58 * (0.62 + 0.42 * progress);
  const drawTriangle = (rot: number, scale: number, alpha: number, color: string) => {
    ctx.save();
    ctx.rotate(rot);
    ctx.beginPath();
    for (let i = 0; i < 3; i++) {
      const a = -Math.PI / 2 + (i * Math.PI * 2) / 3;
      const x = Math.cos(a) * triRadius * scale;
      const y = Math.sin(a) * triRadius * scale;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.05;
    ctx.globalAlpha = envelope * alpha;
    ctx.stroke();
    ctx.restore();
  };

  drawTriangle(rotationOffset * 0.7, 1.0, 0.62, primary);
  drawTriangle(Math.PI - rotationOffset * 0.7, 1.0, 0.56, secondary);
  drawTriangle(rotationOffset * 0.45, 0.64, 0.42, secondary);
  drawTriangle(Math.PI - rotationOffset * 0.45, 0.64, 0.42, primary);

  // Central Bindu (primordial radiant point)
  ctx.beginPath();
  ctx.arc(0, 0, Math.max(1.5, 3.2 * envelope), 0, Math.PI * 2);
  ctx.fillStyle = secondary;
  ctx.globalAlpha = envelope * 0.9;
  ctx.fill();

  ctx.restore();
}

/**
 * Draws a Metatron's Cube / Flower of Life / Atomic Orbital sacred geometry projection
 * (Science realm) with crisp mathematical symmetry and phase-locked harmonic rings.
 */
function drawScienceSacredGeometry(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  baseRadius: number,
  progress: number,
  envelope: number,
  primary: string,
  secondary: string,
  rotationOffset: number,
) {
  ctx.save();
  ctx.translate(cx, cy);

  const scaleR = baseRadius * (0.66 + 0.38 * progress);

  // Seed of Life 6-fold outer circle lattice (Metatron's Cube nodes)
  const hexRadius = scaleR * 0.52;
  const vertices: Array<{x: number; y: number}> = [];
  ctx.save();
  ctx.rotate(rotationOffset * 0.55);

  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    const vx = Math.cos(a) * hexRadius;
    const vy = Math.sin(a) * hexRadius;
    vertices.push({x: vx, y: vy});

    // Subtle Flower-of-Life circle at each node
    ctx.beginPath();
    ctx.arc(vx, vy, hexRadius * 0.55, 0, Math.PI * 2);
    ctx.strokeStyle = primary;
    ctx.lineWidth = 0.7;
    ctx.globalAlpha = envelope * 0.28;
    ctx.stroke();
  }

  // Metatron's Cube connecting chords & outer hexagon
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const p1 = vertices[i];
    const p2 = vertices[(i + 1) % 6];
    const p3 = vertices[(i + 2) % 6];
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p3.x, p3.y);
  }
  ctx.strokeStyle = secondary;
  ctx.lineWidth = 0.85;
  ctx.globalAlpha = envelope * 0.44;
  ctx.stroke();

  // Outer hexagonal frame
  const outerHexR = scaleR * 0.94;
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3 + Math.PI / 6;
    const ox = Math.cos(a) * outerHexR;
    const oy = Math.sin(a) * outerHexR;
    if (i === 0) ctx.moveTo(ox, oy);
    else ctx.lineTo(ox, oy);
  }
  ctx.closePath();
  ctx.strokeStyle = primary;
  ctx.lineWidth = 0.95;
  ctx.globalAlpha = envelope * 0.42;
  ctx.stroke();
  ctx.restore();

  // Three inclined Keplerian / Quantum orbital ellipses
  for (let i = 0; i < 3; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI) / 3 - rotationOffset * 0.8);
    ctx.beginPath();
    ctx.ellipse(0, 0, scaleR * 0.88, scaleR * 0.34, 0, 0, Math.PI * 2);
    ctx.strokeStyle = i === 0 ? secondary : primary;
    ctx.lineWidth = 0.95;
    ctx.globalAlpha = envelope * 0.48;
    ctx.stroke();
    ctx.restore();
  }

  // Precision radial coordinate ticks on outer circle
  ctx.beginPath();
  ctx.arc(0, 0, scaleR, 0, Math.PI * 2);
  ctx.strokeStyle = primary;
  ctx.lineWidth = 0.75;
  ctx.globalAlpha = envelope * 0.32;
  ctx.stroke();

  // Central nucleus node
  ctx.beginPath();
  ctx.arc(0, 0, Math.max(1.5, 3 * envelope), 0, Math.PI * 2);
  ctx.fillStyle = secondary;
  ctx.globalAlpha = envelope * 0.92;
  ctx.fill();

  ctx.restore();
}

/**
 * On-demand 120Hz Canvas 2D Sacred Geometry & Particle Transition Layer.
 * Only runs requestAnimationFrame during the ~820ms transition burst, then
 * halts completely (0% idle CPU/GPU cost on mobile).
 */
export function SacredGeometryTransition({
  burstKey,
  targetRealm,
  direction,
  isVedicModern,
  isDualHarmony = false,
  variant = 'stage',
  className = '',
}: SacredGeometryTransitionProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (burstKey <= 0 || prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    if (rect.width < 12 || rect.height < 12) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.round(rect.width);
    const height = Math.round(rect.height);

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const palette = getPalette(targetRealm, isVedicModern, isDualHarmony);
    const isToggle = variant === 'toggle';
    const isCompactViewport = width < 520;

    // Origin center: shifted slightly toward the realm we're traveling into for directional feel
    const cx = isToggle
      ? targetRealm === 'vanmaya'
        ? width * 0.27
        : width * 0.73
      : width * 0.5;
    const cy = height * 0.5;
    const baseRadius = isToggle
      ? Math.min(width * 0.22, height * 1.15)
      : Math.min(width * 0.24, height * 0.44, 150);

    const particleCount = isToggle
      ? isCompactViewport
        ? 22
        : 28
      : isCompactViewport
        ? 38
        : 60;

    // Seed particles along sacred geometry vertices & golden-angle phyllotaxis
    const particles: GeometryParticle[] = Array.from({length: particleCount}, (_, i) => {
      const ratio = (i + 1) / particleCount;
      const goldenTheta = i * GOLDEN_ANGLE;

      // Vāṇmaya favors 8-fold lotus & golden-spiral phyllotaxis; Science favors 6-fold hexagonal/orbital lattices
      const symAngle =
        targetRealm === 'vanmaya'
          ? (i % 8) * (Math.PI / 4) + (Math.floor(i / 8) * Math.PI) / 16
          : (i % 6) * (Math.PI / 3) + (Math.floor(i / 6) * Math.PI) / 12;

      const angle = i % 3 === 0 ? symAngle : goldenTheta;
      const radialSpread = baseRadius * (0.28 + Math.sqrt(ratio) * (isToggle ? 1.15 : 1.38));

      // Directional sweep start offset so particles flow like an energetic ribbon from the departing realm
      const startSpread = isToggle ? 16 : 44;
      const startX =
        cx - direction * (isToggle ? width * 0.24 : Math.min(width * 0.16, 110)) +
        Math.cos(angle) * startSpread * (0.4 + ratio * 0.6);
      const startY = cy + Math.sin(angle) * startSpread * (0.35 + ratio * 0.65);

      const targetX = cx + Math.cos(angle) * radialSpread;
      const targetY = cy + Math.sin(angle) * radialSpread * (isToggle ? 0.58 : 0.88);

      return {
        x: startX,
        y: startY,
        tx: targetX,
        ty: targetY,
        px: startX,
        py: startY,
        pvx: direction * (isToggle ? 2.4 : 4.2) + Math.cos(angle) * 1.4,
        pvy: Math.sin(angle) * 1.2,
        vx: Math.cos(angle) * (0.35 + (i % 4) * 0.14),
        vy: Math.sin(angle) * (0.35 + (i % 4) * 0.14),
        radius: isToggle ? 1.2 + (i % 3) * 0.55 : 1.4 + (i % 4) * 0.65,
        color: palette.particles[i % palette.particles.length],
        alpha: 0.65 + (i % 3) * 0.12,
        delay: (i % 7) * 14,
        twinklePhase: i * 1.13,
        shape:
          i % 7 === 0 ? 'ring' : i % 3 === 0 ? 'diamond' : 'dot',
      };
    });

    const durationMs = isToggle ? 680 : 860;
    const startTime = performance.now();
    let lastTime = startTime;
    let rafId = 0;

    // Underdamped spring constants for lively yet controlled settling
    const stiffness = isToggle ? 175 : 145;
    const damping = isToggle ? 16.5 : 15;

    const renderFrame = (now: number) => {
      const elapsed = now - startTime;
      const dt = Math.min(0.032, Math.max(0.004, (now - lastTime) / 1000));
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      if (elapsed >= durationMs) {
        return;
      }

      const t = elapsed / durationMs;
      // Fast spring rise (0 -> 0.22), poised peak, silky exponential fade-out (0.28 -> 1.0)
      const rise = Math.min(1, t / 0.18);
      const easeOutRise = 1 - Math.pow(1 - rise, 3);
      const decay = t < 0.26 ? 1 : Math.pow(1 - (t - 0.26) / 0.74, 1.85);
      const envelope = easeOutRise * decay;

      // 1. Subtle radial realm aura pulse (soft, never washes out typography)
      const auraRadius = baseRadius * (1.25 + easeOutRise * 0.55);
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(4, auraRadius));
      grad.addColorStop(0, palette.glow);
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.save();
      ctx.globalAlpha = envelope * (isToggle ? 0.65 : 0.48);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, auraRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 2. Sacred Geometry Linework
      const rotationOffset = direction * (0.28 * easeOutRise + 0.12 * t);
      const geomEnvelope = envelope * (isToggle ? 0.62 : 0.78);

      if (isDualHarmony) {
        drawVanmayaSacredGeometry(
          ctx,
          cx - baseRadius * 0.34,
          cy,
          baseRadius * 0.78,
          easeOutRise,
          geomEnvelope * 0.85,
          palette.primary,
          palette.primary,
          rotationOffset,
        );
        drawScienceSacredGeometry(
          ctx,
          cx + baseRadius * 0.34,
          cy,
          baseRadius * 0.78,
          easeOutRise,
          geomEnvelope * 0.85,
          palette.secondary,
          palette.secondary,
          -rotationOffset,
        );
      } else if (targetRealm === 'vanmaya') {
        drawVanmayaSacredGeometry(
          ctx,
          cx,
          cy,
          baseRadius,
          easeOutRise,
          geomEnvelope,
          palette.primary,
          palette.secondary,
          rotationOffset,
        );
      } else {
        drawScienceSacredGeometry(
          ctx,
          cx,
          cy,
          baseRadius,
          easeOutRise,
          geomEnvelope,
          palette.primary,
          palette.secondary,
          rotationOffset,
        );
      }

      // 3. Spring-Driven Sacred Geometry Particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (elapsed < p.delay) continue;

        // Spring acceleration toward sacred geometry vertex + gentle orbital drift
        const ax = (p.tx - p.px) * stiffness - p.pvx * damping;
        const ay = (p.ty - p.py) * stiffness - p.pvy * damping;
        p.pvx += ax * dt;
        p.pvy += ay * dt;
        p.px += p.pvx * dt + p.vx * dt * 16;
        p.py += p.pvy * dt + p.vy * dt * 16;

        const shimmer = 0.72 + 0.28 * Math.sin(t * 14 + p.twinklePhase);
        const alpha = Math.max(0, p.alpha * envelope * shimmer);
        if (alpha < 0.015) continue;

        ctx.save();
        ctx.globalAlpha = alpha;

        if (p.shape === 'ring') {
          ctx.beginPath();
          ctx.arc(p.px, p.py, p.radius * 1.45, 0, Math.PI * 2);
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 0.85;
          ctx.stroke();
        } else if (p.shape === 'diamond') {
          const r = p.radius * 1.3;
          ctx.translate(p.px, p.py);
          ctx.rotate(Math.PI / 4 + t * direction * 1.6);
          ctx.fillStyle = p.color;
          ctx.fillRect(-r * 0.65, -r * 0.65, r * 1.3, r * 1.3);
        } else {
          ctx.beginPath();
          ctx.arc(p.px, p.py, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();
        }
        ctx.restore();
      }

      // 4. Fine harmonic filament chords linking nearest inner particles during peak (stage variant only)
      if (!isToggle && envelope > 0.18) {
        ctx.save();
        ctx.strokeStyle = palette.secondary;
        ctx.lineWidth = 0.55;
        ctx.globalAlpha = envelope * 0.18;
        ctx.beginPath();
        const limit = Math.min(18, particles.length);
        for (let i = 0; i < limit; i++) {
          const a = particles[i];
          const b = particles[(i + 1) % limit];
          const dx = a.px - b.px;
          const dy = a.py - b.py;
          if (dx * dx + dy * dy < 5200) {
            ctx.moveTo(a.px, a.py);
            ctx.lineTo(b.px, b.py);
          }
        }
        ctx.stroke();
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ctx.clearRect(0, 0, width, height);
    };
  }, [burstKey, targetRealm, direction, isVedicModern, isDualHarmony, variant, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
}

/**
 * Miniature animated sacred geometry crest embedded inside the Dual-Lens switcher:
 * morphs fluidly with spring rotation between a golden 6-point Śrī Trikoṇa lotus
 * (Vāṇmaya) and a precision atomic hexagonal orbital emblem (Science).
 */
export function SacredLensCrest({
  activeLens,
  isVedicModern,
}: {
  activeLens: RealmType;
  isVedicModern: boolean;
}) {
  const isVanmaya = activeLens === 'vanmaya';
  const strokeColor = isVedicModern
    ? isVanmaya
      ? '#8A6529'
      : '#154734'
    : isVanmaya
      ? '#F2B84B'
      : '#38D4FF';

  return (
    <svg
      viewBox="0 0 28 28"
      width="22"
      height="22"
      fill="none"
      aria-hidden="true"
      className="shrink-0 overflow-visible"
    >
      {/* Outer harmonic circle */}
      <circle
        cx="14"
        cy="14"
        r="11.5"
        stroke={strokeColor}
        strokeWidth="1"
        strokeOpacity="0.45"
      />

      {/* Vāṇmaya interlocked trikoṇa (fades/scales in smoothly on Vāṇmaya) */}
      <g
        style={{
          transformOrigin: '14px 14px',
          transform: isVanmaya
            ? 'rotate(0deg) scale(1)'
            : 'rotate(60deg) scale(0.55)',
          opacity: isVanmaya ? 1 : 0,
          transition:
            'transform 420ms cubic-bezier(0.22, 1.28, 0.36, 1), opacity 220ms ease',
        }}
      >
        <polygon
          points="14,4.5 22.2,18.8 5.8,18.8"
          stroke={strokeColor}
          strokeWidth="1.25"
          strokeLinejoin="round"
        />
        <polygon
          points="14,23.5 5.8,9.2 22.2,9.2"
          stroke={strokeColor}
          strokeWidth="1.15"
          strokeOpacity="0.82"
          strokeLinejoin="round"
        />
      </g>

      {/* Science orbital & hexagonal symmetry (fades/scales in smoothly on Science) */}
      <g
        style={{
          transformOrigin: '14px 14px',
          transform: !isVanmaya
            ? 'rotate(0deg) scale(1)'
            : 'rotate(-60deg) scale(0.55)',
          opacity: !isVanmaya ? 1 : 0,
          transition:
            'transform 420ms cubic-bezier(0.22, 1.28, 0.36, 1), opacity 220ms ease',
        }}
      >
        <ellipse
          cx="14"
          cy="14"
          rx="10"
          ry="4.2"
          stroke={strokeColor}
          strokeWidth="1.15"
        />
        <ellipse
          cx="14"
          cy="14"
          rx="10"
          ry="4.2"
          transform="rotate(60 14 14)"
          stroke={strokeColor}
          strokeWidth="1.15"
          strokeOpacity="0.85"
        />
        <ellipse
          cx="14"
          cy="14"
          rx="10"
          ry="4.2"
          transform="rotate(120 14 14)"
          stroke={strokeColor}
          strokeWidth="1.15"
          strokeOpacity="0.85"
        />
      </g>

      {/* Central Bindu / Nucleus */}
      <circle cx="14" cy="14" r="2.1" fill={strokeColor} />
    </svg>
  );
}
