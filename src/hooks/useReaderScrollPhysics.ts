import {useEffect, type RefObject} from 'react';

interface ReaderScrollPhysicsOptions {
  /** Scrollable viewport element ref */
  scrollRef: RefObject<HTMLElement | null>;
  /** Optional inner content element ref */
  contentRef?: RefObject<HTMLElement | null>;
  /** Whether the reader is currently active/mounted */
  enabled?: boolean;
  /** Reset scroll transform when this key changes */
  resetKey?: string | number;
}

/**
 * Provides native mobile scroll containment and background body-scroll locking
 * without registering non-passive `touchmove` interceptors.
 * Letting Android Chrome / iOS Safari handle inertial scroll and overscroll
 * stretch directly on the GPU compositor thread eliminates main-thread scroll jank.
 */
export function useReaderScrollPhysics({
  scrollRef,
  contentRef,
  enabled = true,
  resetKey,
}: ReaderScrollPhysicsOptions) {
  // Lock underlying document body scroll while the full-screen reader is mounted
  useEffect(() => {
    if (!enabled) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverscroll = document.documentElement.style.overscrollBehaviorY;

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overscrollBehaviorY = 'none';

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overscrollBehaviorY = prevHtmlOverscroll;
    };
  }, [enabled]);

  // Ensure crisp scroll containment on the active reader viewport
  useEffect(() => {
    if (!enabled) return;
    const scrollEl = scrollRef.current;
    if (!scrollEl) return;
    scrollEl.style.overscrollBehaviorY = 'contain';
  }, [enabled, scrollRef]);

  // Clear any lingering inline transform when chapter/section changes
  useEffect(() => {
    const contentEl = contentRef?.current;
    if (contentEl && contentEl.style.transform) {
      contentEl.style.transform = '';
      contentEl.style.transition = '';
    }
  }, [resetKey, contentRef]);
}
