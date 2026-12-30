import {useCallback, useEffect, useRef, type ReactNode, type TouchEvent} from 'react';
import {X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useTheme} from '../context/ThemeContext';

interface MobileBottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  tone?: 'gold' | 'cyan' | 'neutral';
  maxWidthClass?: string;
  headerRight?: ReactNode;
  children: ReactNode;
}

export function MobileBottomSheet({
  isOpen,
  onClose,
  title,
  subtitle,
  tone = 'neutral',
  maxWidthClass = 'max-w-lg',
  headerRight,
  children,
}: MobileBottomSheetProps) {
  const {isVedicModern} = useTheme();

  const backdropRef = useRef<HTMLDivElement | null>(null);
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const handlePillRef = useRef<HTMLDivElement | null>(null);
  const bodyRef = useRef<HTMLDivElement | null>(null);

  const dragActiveRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragYRef = useRef(0);
  const startXRef = useRef(0);
  const startYRef = useRef(0);
  const startTimeRef = useRef(0);
  const fromHeaderRef = useRef(false);
  const rafIdRef = useRef(0);

  const applyDragStyles = useCallback((offsetPx: number, dragging: boolean) => {
    const sheetEl = sheetRef.current;
    const backdropEl = backdropRef.current;
    const handleEl = handlePillRef.current;

    if (sheetEl) {
      sheetEl.style.transition = dragging
        ? 'none'
        : 'transform 200ms cubic-bezier(0.22, 1, 0.36, 1)';
      sheetEl.style.transform =
        offsetPx > 0 ? `translate3d(0, ${offsetPx.toFixed(1)}px, 0)` : '';
    }
    if (backdropEl) {
      backdropEl.style.opacity =
        offsetPx > 0 ? String(Math.max(0.28, 1 - offsetPx / 360)) : '';
    }
    if (handleEl) {
      handleEl.style.transform = dragging ? 'scaleX(1.22)' : '';
    }
  }, []);

  const resetDrag = useCallback(() => {
    if (rafIdRef.current) {
      window.cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = 0;
    }
    dragActiveRef.current = false;
    isDraggingRef.current = false;
    dragYRef.current = 0;
    applyDragStyles(0, false);
  }, [applyDragStyles]);

  useEffect(() => {
    if (!isOpen) {
      resetDrag();
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
      if (rafIdRef.current) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = 0;
      }
    };
  }, [isOpen, onClose, resetDrag]);

  const handleSheetTouchStart = useCallback((e: TouchEvent, isHeaderZone: boolean) => {
    if (e.touches.length !== 1) return;
    if (typeof window !== 'undefined' && window.innerWidth >= 640) return;

    const touch = e.touches[0];
    if (!touch) return;

    // Only initiate drag from header/handle or when body is scrolled to top
    const atTop = !bodyRef.current || bodyRef.current.scrollTop <= 1;
    if (!isHeaderZone && !atTop) {
      dragActiveRef.current = false;
      return;
    }

    fromHeaderRef.current = isHeaderZone;
    dragActiveRef.current = true;
    isDraggingRef.current = false;
    dragYRef.current = 0;
    startXRef.current = touch.clientX;
    startYRef.current = touch.clientY;
    startTimeRef.current = Date.now();
  }, []);

  const handleSheetTouchMove = useCallback(
    (e: TouchEvent) => {
      if (!dragActiveRef.current || e.touches.length !== 1) return;
      const touch = e.touches[0];
      if (!touch) return;

      const dx = touch.clientX - startXRef.current;
      const dy = touch.clientY - startYRef.current;

      if (!fromHeaderRef.current && bodyRef.current && bodyRef.current.scrollTop > 1) {
        resetDrag();
        return;
      }

      // Cancel drag if clearly scrolling upward or horizontally
      if (
        dy < -8 ||
        (!isDraggingRef.current && Math.abs(dx) > Math.abs(dy) * 1.1 && Math.abs(dx) > 10)
      ) {
        resetDrag();
        return;
      }

      if (dy > 8) {
        isDraggingRef.current = true;
        dragYRef.current = Math.min(340, dy);
        if (!rafIdRef.current) {
          rafIdRef.current = window.requestAnimationFrame(() => {
            rafIdRef.current = 0;
            applyDragStyles(dragYRef.current, isDraggingRef.current);
          });
        }
      }
    },
    [applyDragStyles, resetDrag],
  );

  const handleSheetTouchEnd = useCallback(() => {
    if (!dragActiveRef.current) return;
    const finalDragY = dragYRef.current;
    const elapsed = Math.max(1, Date.now() - startTimeRef.current);
    const velocity = finalDragY / elapsed;
    const shouldDismiss = finalDragY > 84 || (velocity > 0.42 && finalDragY > 32);

    resetDrag();
    if (shouldDismiss) {
      navigator.vibrate?.(10);
      onClose();
    }
  }, [onClose, resetDrag]);

  const borderTone = isVedicModern
    ? 'border-[var(--vm-border-strong,#B89862)]/65 bg-[var(--vm-surface,#FCFAF4)] text-[var(--vm-ink,#1C1915)] shadow-[0_-10px_32px_rgba(28,25,21,0.18)] sm:shadow-[0_24px_64px_rgba(28,25,21,0.22)]'
    : tone === 'cyan'
      ? 'border-[#38D4FF]/40 bg-[#080F1C] text-[#F4EFE6] shadow-[0_-12px_36px_rgba(0,0,0,0.78)] sm:shadow-[0_28px_80px_rgba(0,0,0,0.9)]'
      : tone === 'gold'
        ? 'border-[#F2B84B]/40 bg-[#0B0F19] text-[#F4EFE6] shadow-[0_-12px_36px_rgba(0,0,0,0.78)] sm:shadow-[0_28px_80px_rgba(0,0,0,0.9)]'
        : 'border-white/[0.14] bg-[#0A0E18] text-[#F4EFE6] shadow-[0_-12px_36px_rgba(0,0,0,0.78)] sm:shadow-[0_28px_80px_rgba(0,0,0,0.9)]';

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          ref={backdropRef}
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.16, ease: 'easeOut'}}
          role="dialog"
          aria-modal="true"
          aria-label={title || 'Sheet'}
          onClick={onClose}
          className={`fixed inset-0 z-[70] flex items-end justify-center p-0 sm:backdrop-blur-sm sm:items-center sm:p-5 ${
            isVedicModern ? 'bg-[#1C1915]/50' : 'bg-[#020408]/80'
          }`}
        >
          <motion.div
            ref={sheetRef}
            initial={{y: '100%'}}
            animate={{y: 0}}
            exit={{y: '100%'}}
            transition={{type: 'spring', stiffness: 420, damping: 38, mass: 0.85}}
            onClick={(e) => e.stopPropagation()}
            onTouchMove={handleSheetTouchMove}
            onTouchEnd={handleSheetTouchEnd}
            onTouchCancel={handleSheetTouchEnd}
            className={`relative flex max-h-[86dvh] w-full flex-col overflow-hidden rounded-t-[22px] border-t border-x sm:rounded-3xl sm:border will-change-transform ${maxWidthClass} ${borderTone}`}
          >
            {/* Native Android Drag Handle & Header Zone */}
            <div
              onTouchStart={(e) => handleSheetTouchStart(e, true)}
              className="shrink-0 touch-none sm:touch-auto"
            >
              <div className="flex justify-center pt-2 pb-0.5 sm:hidden" aria-hidden="true">
                <div
                  ref={handlePillRef}
                  className={`h-1 w-9 rounded-full transition-transform duration-150 ${
                    isVedicModern ? 'bg-[#C4B497]' : 'bg-white/25'
                  }`}
                />
              </div>

              {(title || headerRight) && (
                <div
                  className={`flex items-center justify-between gap-2.5 border-b px-4 py-2.5 sm:px-6 sm:py-4 ${
                    isVedicModern ? 'border-[var(--vm-border,#D8CBB4)]' : 'border-white/[0.1]'
                  }`}
                >
                  <div className="min-w-0">
                    {title && (
                      <h3
                        className={`truncate font-display text-base font-bold sm:text-xl ${
                          isVedicModern ? 'text-[var(--vm-ink,#1C1915)]' : 'text-[#FFF8EC]'
                        }`}
                      >
                        {title}
                      </h3>
                    )}
                    {subtitle && (
                      <p
                        className={`truncate text-[11px] sm:text-xs mt-0.5 ${
                          isVedicModern ? 'text-[var(--vm-ink-muted,#595247)]' : 'text-[#9BA8BE]'
                        }`}
                      >
                        {subtitle}
                      </p>
                    )}
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                    {headerRight}
                    <button
                      type="button"
                      onClick={onClose}
                      aria-label="Close"
                      className={`flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full border transition-colors active:scale-95 ${
                        isVedicModern
                          ? 'border-[var(--vm-border,#D8CBB4)] bg-[var(--vm-surface-2,#F2EADB)] text-[var(--vm-ink-muted,#595247)] hover:text-[var(--vm-ink,#1C1915)]'
                          : 'border-white/[0.12] bg-white/[0.06] text-[#A8B4C8] hover:text-white'
                      }`}
                    >
                      <X className="h-4 w-4 sm:h-5 sm:w-5" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div
              ref={bodyRef}
              onTouchStart={(e) => handleSheetTouchStart(e, false)}
              className="touch-scrolling flex-1 overflow-y-auto px-4 py-3 pb-[calc(1rem+env(safe-area-inset-bottom,0px))] sm:px-6 sm:py-5"
            >
              {children}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
