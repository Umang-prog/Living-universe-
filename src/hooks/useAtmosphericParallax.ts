import {useEffect, type RefObject} from 'react';
import {useMotionValue, useSpring, useTransform, type MotionValue} from 'motion/react';

export interface EntryParallaxValues {
  backdropX: MotionValue<number>;
  backdropY: MotionValue<number>;
  heroX: MotionValue<number>;
  heroY: MotionValue<number>;
  foregroundX: MotionValue<number>;
  foregroundY: MotionValue<number>;
}

/**
 * Multi-plane spring-damped motion values for layered EntryReader headers
 * (backdrop plate, hero artwork, and foreground typographic plane).
 */
export function useAtmosphericParallax(enabled = true): EntryParallaxValues {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const smoothX = useSpring(rawX, {stiffness: 72, damping: 24, mass: 0.9});
  const smoothY = useSpring(rawY, {stiffness: 72, damping: 24, mass: 0.9});

  const backdropX = useTransform(smoothX, [-1, 1], [14, -14]);
  const backdropY = useTransform(smoothY, [-1, 1], [10, -10]);
  const heroX = useTransform(smoothX, [-1, 1], [8, -8]);
  const heroY = useTransform(smoothY, [-1, 1], [6, -6]);
  const foregroundX = useTransform(smoothX, [-1, 1], [-4, 4]);
  const foregroundY = useTransform(smoothY, [-1, 1], [-3, 3]);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') {
      rawX.set(0);
      rawY.set(0);
      return;
    }

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      rawX.set(0);
      rawY.set(0);
      return;
    }

    const isCoarsePointer =
      window.matchMedia?.('(pointer: coarse)').matches || navigator.maxTouchPoints > 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
      rawX.set(Math.max(-1, Math.min(1, nx)));
      rawY.set(Math.max(-1, Math.min(1, ny)));
    };

    const handleDeviceOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      const nx = Math.max(-1, Math.min(1, e.gamma / 30));
      const ny = Math.max(-1, Math.min(1, (e.beta - 45) / 34));
      rawX.set(nx * 0.75);
      rawY.set(ny * 0.75);
    };

    window.addEventListener('pointermove', handlePointerMove, {passive: true});
    if (isCoarsePointer) {
      window.addEventListener('deviceorientation', handleDeviceOrientation, {passive: true});
    }

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('deviceorientation', handleDeviceOrientation);
    };
  }, [enabled, rawX, rawY]);

  return {backdropX, backdropY, heroX, heroY, foregroundX, foregroundY};
}

interface StageCameraDriftOptions {
  /** Reduces motion amplitude when user is deep inside a focused text reader */
  dimmed?: boolean;
  /** Disable drift entirely */
  disabled?: boolean;
}

/**
 * Drives smooth, GPU-composited parallax camera drift via CSS custom properties
 * written directly onto the target stage container — zero React re-renders.
 *
 * Combines:
 * 1. Autonomous cinematic breathing drift (gentle Lissajous camera float)
 * 2. Scroll-linked depth parallax (passive listener, clamped cleanly)
 * 3. Pointer / touch-glide / subtle mobile gyroscope tilt micro-parallax
 *
 * Respects `prefers-reduced-motion` and suspends automatically when tab is hidden.
 */
export function useStageCameraDrift(
  stageRef: RefObject<HTMLDivElement | null>,
  options: StageCameraDriftOptions = {},
): void {
  const {dimmed = false, disabled = false} = options;

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof window === 'undefined') return;

    const reducedMotionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (disabled || reducedMotionQuery?.matches) {
      el.style.setProperty('--atmo-cam-x', '0px');
      el.style.setProperty('--atmo-cam-y', '0px');
      el.style.setProperty('--atmo-cam-scale', '1.03');
      el.style.setProperty('--atmo-beam-x', '0px');
      el.style.setProperty('--atmo-beam-y', '0px');
      el.style.setProperty('--atmo-scroll-y', '0px');
      return;
    }

    const isCoarsePointer =
      window.matchMedia?.('(pointer: coarse)').matches || navigator.maxTouchPoints > 0;

    let targetPointerX = 0;
    let targetPointerY = 0;
    let currentPointerX = 0;
    let currentPointerY = 0;

    let targetScrollNorm = 0;
    let currentScrollNorm = 0;
    let cachedScrollSpan = 1200;

    const recalcScrollSpan = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      cachedScrollSpan = Math.min(maxScroll, 2200);
    };

    const updateScrollTarget = () => {
      targetScrollNorm = Math.max(0, Math.min(1, window.scrollY / Math.max(1, cachedScrollSpan)));
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
      targetPointerX = Math.max(-1, Math.min(1, nx));
      targetPointerY = Math.max(-1, Math.min(1, ny));
    };

    const handleDeviceOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      const nx = Math.max(-1, Math.min(1, e.gamma / 28));
      const ny = Math.max(-1, Math.min(1, (e.beta - 45) / 32));
      targetPointerX = nx * 0.7;
      targetPointerY = ny * 0.7;
    };

    recalcScrollSpan();
    updateScrollTarget();
    window.addEventListener('resize', recalcScrollSpan, {passive: true});
    window.addEventListener('scroll', updateScrollTarget, {passive: true});
    if (!isCoarsePointer) {
      window.addEventListener('pointermove', handlePointerMove, {passive: true});
    } else {
      window.addEventListener('deviceorientation', handleDeviceOrientation, {passive: true});
    }

    let rafId = 0;
    let lastTime = performance.now();
    let lastCommitTime = 0;
    let elapsed = 0;
    let running = !document.hidden;

    // On mobile touch devices, slow atmospheric camera drift is visually indistinguishable at 30fps
    // while halving compositor style updates and keeping touch scrolling locked to 60–120Hz.
    const minFrameMs = isCoarsePointer ? 33 : 16;

    const amp = dimmed ? 0.25 : 1;
    const driftAmpX = (isCoarsePointer ? 9 : 18) * amp;
    const driftAmpY = (isCoarsePointer ? 6 : 13) * amp;
    const pointerAmpX = (isCoarsePointer ? 7 : 16) * amp;
    const pointerAmpY = (isCoarsePointer ? 5 : 12) * amp;
    const scrollMaxShift = (isCoarsePointer ? 16 : 34) * amp;

    // Pause drift completely on mobile while a full-screen reader covers the viewport
    if (isCoarsePointer && dimmed) {
      el.style.setProperty('--atmo-cam-x', '0px');
      el.style.setProperty('--atmo-cam-y', '0px');
      el.style.setProperty('--atmo-cam-scale', '1.05');
      el.style.setProperty('--atmo-beam-x', '0px');
      el.style.setProperty('--atmo-beam-y', '0px');
      el.style.setProperty('--atmo-scroll-y', '0px');
      return () => {
        window.removeEventListener('resize', recalcScrollSpan);
        window.removeEventListener('scroll', updateScrollTarget);
        window.removeEventListener('deviceorientation', handleDeviceOrientation);
      };
    }

    const tick = (now: number) => {
      if (!running) return;
      if (now - lastCommitTime < minFrameMs) {
        rafId = window.requestAnimationFrame(tick);
        return;
      }
      lastCommitTime = now;

      const dt = Math.min(0.06, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;

      const ease = 1 - Math.exp(-3.4 * dt);
      currentPointerX += (targetPointerX - currentPointerX) * ease;
      currentPointerY += (targetPointerY - currentPointerY) * ease;
      currentScrollNorm += (targetScrollNorm - currentScrollNorm) * ease;

      const driftX =
        Math.sin(elapsed * 0.16) * driftAmpX +
        Math.cos(elapsed * 0.09) * (driftAmpX * 0.35);
      const driftY =
        Math.cos(elapsed * 0.13) * driftAmpY +
        Math.sin(elapsed * 0.07) * (driftAmpY * 0.3);
      const breatheScale = 1.08 + Math.sin(elapsed * 0.11) * 0.018 * amp;

      const camX = driftX - currentPointerX * pointerAmpX;
      const camY = driftY - currentPointerY * pointerAmpY - currentScrollNorm * scrollMaxShift;

      const beamX = driftX * 1.4 + currentPointerX * (pointerAmpX * 0.85);
      const beamY =
        driftY * 1.3 +
        currentPointerY * (pointerAmpY * 0.7) -
        currentScrollNorm * (scrollMaxShift * 0.5);

      el.style.setProperty('--atmo-cam-x', `${camX.toFixed(1)}px`);
      el.style.setProperty('--atmo-cam-y', `${camY.toFixed(1)}px`);
      el.style.setProperty('--atmo-cam-scale', breatheScale.toFixed(3));
      el.style.setProperty('--atmo-beam-x', `${beamX.toFixed(1)}px`);
      el.style.setProperty('--atmo-beam-y', `${beamY.toFixed(1)}px`);
      el.style.setProperty('--atmo-scroll-y', `${(-currentScrollNorm * scrollMaxShift * 0.38).toFixed(1)}px`);

      rafId = window.requestAnimationFrame(tick);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        running = false;
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else if (!running) {
        running = true;
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleMotionPrefChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        running = false;
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    reducedMotionQuery?.addEventListener?.('change', handleMotionPrefChange);

    if (running) {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      running = false;
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', recalcScrollSpan);
      window.removeEventListener('scroll', updateScrollTarget);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('deviceorientation', handleDeviceOrientation);
      document.removeEventListener('visibilitychange', handleVisibility);
      reducedMotionQuery?.removeEventListener?.('change', handleMotionPrefChange);
    };
  }, [stageRef, dimmed, disabled]);
}
