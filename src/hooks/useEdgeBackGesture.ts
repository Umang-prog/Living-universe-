import {useCallback, useEffect, useRef, type RefObject, type TouchEvent} from 'react';

interface UseEdgeBackGestureOptions {
  enabled?: boolean;
  edgeWidth?: number;
  threshold?: number;
  onBack: () => void;
}

/**
 * Zero-re-render Android predictive edge-back gesture hook.
 * Drives the visual edge pill strictly via DOM ref + requestAnimationFrame so
 * large reader trees never re-render during finger movement.
 */
export function useEdgeBackGesture({
  enabled = true,
  edgeWidth = 36,
  threshold = 64,
  onBack,
}: UseEdgeBackGestureOptions) {
  const pillRef: RefObject<HTMLDivElement | null> = useRef<HTMLDivElement | null>(null);
  const trackingRef = useRef(false);
  const lockedAxisRef = useRef<'x' | 'y' | null>(null);
  const startXRef = useRef(0);
  const startYRef = useRef(0);
  const thresholdVibratedRef = useRef(false);
  const rafIdRef = useRef(0);
  const pendingPullRef = useRef(0);
  const pendingReadyRef = useRef(false);

  const flushVisual = useCallback(() => {
    rafIdRef.current = 0;
    const pill = pillRef.current;
    if (!pill) return;

    const pull = pendingPullRef.current;
    const ready = pendingReadyRef.current;

    if (pull <= 2) {
      pill.style.opacity = '0';
      pill.style.transform = 'translate3d(-48px, 0, 0) scale(0.84)';
      pill.dataset.ready = 'false';
      pill.dataset.active = 'false';
      return;
    }

    const progress = Math.min(1, pull / 48);
    pill.style.opacity = String(Math.min(1, progress * 1.25));
    pill.style.transform = `translate3d(${Math.round(pull - 36)}px, 0, 0) scale(${(0.84 + progress * 0.16).toFixed(3)})`;
    pill.dataset.ready = ready ? 'true' : 'false';
    pill.dataset.active = 'true';
  }, []);

  const scheduleVisual = useCallback(
    (pull: number, ready: boolean) => {
      pendingPullRef.current = pull;
      pendingReadyRef.current = ready;
      if (!rafIdRef.current) {
        rafIdRef.current = window.requestAnimationFrame(flushVisual);
      }
    },
    [flushVisual],
  );

  const reset = useCallback(() => {
    trackingRef.current = false;
    lockedAxisRef.current = null;
    thresholdVibratedRef.current = false;
    scheduleVisual(0, false);
  }, [scheduleVisual]);

  useEffect(() => {
    return () => {
      if (rafIdRef.current) {
        window.cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, []);

  const onTouchStart = useCallback(
    (e: TouchEvent) => {
      if (!enabled || e.touches.length !== 1) {
        trackingRef.current = false;
        return;
      }
      if (typeof window !== 'undefined' && window.innerWidth >= 1024) {
        trackingRef.current = false;
        return;
      }
      const touch = e.touches[0];
      if (!touch || touch.clientX > edgeWidth) {
        trackingRef.current = false;
        return;
      }
      trackingRef.current = true;
      lockedAxisRef.current = null;
      startXRef.current = touch.clientX;
      startYRef.current = touch.clientY;
      thresholdVibratedRef.current = false;
    },
    [enabled, edgeWidth],
  );

  const onTouchMove = useCallback(
    (e: TouchEvent) => {
      if (!trackingRef.current || e.touches.length !== 1) return;
      const touch = e.touches[0];
      if (!touch) return;

      const dx = touch.clientX - startXRef.current;
      const dy = touch.clientY - startYRef.current;

      if (!lockedAxisRef.current) {
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
        if (Math.abs(dx) > Math.abs(dy) * 1.15 && dx > 0) {
          lockedAxisRef.current = 'x';
        } else {
          lockedAxisRef.current = 'y';
          trackingRef.current = false;
          scheduleVisual(0, false);
          return;
        }
      }

      if (lockedAxisRef.current === 'x') {
        const clamped = Math.max(0, Math.min(96, dx));
        const visualPull =
          clamped <= threshold
            ? clamped * 0.72
            : threshold * 0.72 + (clamped - threshold) * 0.25;
        const isReady = dx >= threshold;
        scheduleVisual(visualPull, isReady);

        if (isReady && !thresholdVibratedRef.current) {
          thresholdVibratedRef.current = true;
          navigator.vibrate?.(10);
        } else if (!isReady && thresholdVibratedRef.current) {
          thresholdVibratedRef.current = false;
        }
      }
    },
    [scheduleVisual, threshold],
  );

  const onTouchEnd = useCallback(
    (e: TouchEvent) => {
      if (!trackingRef.current) return;
      const touch = e.changedTouches[0];
      const dx = touch ? touch.clientX - startXRef.current : 0;
      const dy = touch ? touch.clientY - startYRef.current : 0;
      const shouldGoBack =
        lockedAxisRef.current === 'x' && dx >= threshold && Math.abs(dx) > Math.abs(dy) * 1.25;

      reset();
      if (shouldGoBack) {
        onBack();
      }
    },
    [onBack, reset, threshold],
  );

  return {
    pillRef,
    edgeTouchProps: {
      onTouchStart,
      onTouchMove,
      onTouchEnd,
      onTouchCancel: reset,
    },
  };
}
