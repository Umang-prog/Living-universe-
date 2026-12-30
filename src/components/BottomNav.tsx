import {memo, useEffect, useRef, useState} from 'react';
import {Atom, Bookmark, BookOpen, Compass, Library} from 'lucide-react';
import {motion} from 'motion/react';
import type {NavTab} from '../types/universe';
import {useLanguage} from '../context/LanguageContext';
import {useTheme} from '../context/ThemeContext';
import {isEditableTarget} from '../utils/mobileTouchGuards';

interface BottomNavProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onPrefetchTab?: (tab: NavTab) => void;
  savedCount: number;
  hidden?: boolean;
}

export const BottomNav = memo(function BottomNav({
  activeTab,
  onSelectTab,
  onPrefetchTab,
  savedCount,
  hidden = false,
}: BottomNavProps) {
  const {t} = useLanguage();
  const {isVedicModern} = useTheme();
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);
  const [viewportBottomInset, setViewportBottomInset] = useState(0);

  const baselineHeightRef = useRef<number>(
    typeof window !== 'undefined' ? window.visualViewport?.height ?? window.innerHeight : 0,
  );
  const editableFocusedRef = useRef(false);
  const sawViewportShrinkRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const isCoarsePointer = () =>
      window.matchMedia?.('(pointer: coarse)').matches || navigator.maxTouchPoints > 0;

    const getViewportHeight = () => window.visualViewport?.height ?? window.innerHeight;

    const syncViewportState = () => {
      const isMobileWidth = window.innerWidth < 1024;
      if (!isMobileWidth) {
        setIsKeyboardOpen(false);
        setViewportBottomInset(0);
        return;
      }

      const vv = window.visualViewport;
      const currentHeight = vv?.height ?? window.innerHeight;

      // Update baseline height only while no text field is focused and viewport is unshrunk
      if (!editableFocusedRef.current && currentHeight >= baselineHeightRef.current - 40) {
        baselineHeightRef.current = Math.max(baselineHeightRef.current, currentHeight);
      }

      const heightDrop = baselineHeightRef.current - currentHeight;

      if (heightDrop > 120) {
        sawViewportShrinkRef.current = true;
        setIsKeyboardOpen(true);
        setViewportBottomInset(0);
        return;
      }

      if (sawViewportShrinkRef.current && heightDrop <= 60) {
        // User dismissed keyboard (e.g. via Android back button) even if input retained focus
        sawViewportShrinkRef.current = false;
        setIsKeyboardOpen(false);
      } else if (editableFocusedRef.current && isCoarsePointer() && !sawViewportShrinkRef.current) {
        // Hide immediately when focusing a text field on touch devices before keyboard animation settles
        setIsKeyboardOpen(true);
      } else if (!editableFocusedRef.current) {
        setIsKeyboardOpen(false);
      }

      // Guard against transient system browser bottom bars / visualViewport bottom occlusion
      if (vv) {
        const bottomGap = Math.max(0, Math.round(window.innerHeight - (vv.offsetTop + vv.height)));
        setViewportBottomInset(bottomGap > 0 && bottomGap <= 96 ? bottomGap : 0);
      } else {
        setViewportBottomInset(0);
      }
    };

    let viewportRaf = 0;
    const scheduleSyncViewport = () => {
      if (viewportRaf) return;
      viewportRaf = window.requestAnimationFrame(() => {
        viewportRaf = 0;
        syncViewportState();
      });
    };

    const handleFocusIn = (e: FocusEvent) => {
      if (isEditableTarget(e.target)) {
        editableFocusedRef.current = true;
        sawViewportShrinkRef.current = false;
        syncViewportState();
      }
    };

    const handleFocusOut = () => {
      window.setTimeout(() => {
        const activeEl = document.activeElement;
        if (!isEditableTarget(activeEl)) {
          editableFocusedRef.current = false;
          sawViewportShrinkRef.current = false;
          syncViewportState();
        }
      }, 60);
    };

    const handleOrientationOrResize = () => {
      if (!editableFocusedRef.current) {
        baselineHeightRef.current = getViewportHeight();
      }
      scheduleSyncViewport();
    };

    window.addEventListener('focusin', handleFocusIn, true);
    window.addEventListener('focusout', handleFocusOut, true);
    window.addEventListener('resize', handleOrientationOrResize, {passive: true});
    window.addEventListener('orientationchange', handleOrientationOrResize, {passive: true});
    window.visualViewport?.addEventListener('resize', scheduleSyncViewport, {passive: true});
    window.visualViewport?.addEventListener('scroll', scheduleSyncViewport, {passive: true});

    syncViewportState();

    return () => {
      if (viewportRaf) {
        window.cancelAnimationFrame(viewportRaf);
      }
      window.removeEventListener('focusin', handleFocusIn, true);
      window.removeEventListener('focusout', handleFocusOut, true);
      window.removeEventListener('resize', handleOrientationOrResize);
      window.removeEventListener('orientationchange', handleOrientationOrResize);
      window.visualViewport?.removeEventListener('resize', scheduleSyncViewport);
      window.visualViewport?.removeEventListener('scroll', scheduleSyncViewport);
    };
  }, []);

  const navSwipeStartRef = useRef<{x: number; y: number} | null>(null);

  const mobileTabs = [
    {id: 'home' as const, label: t('Home', 'मुखपृष्ठ'), icon: Compass},
    {id: 'vanmaya' as const, label: t('Vāṇmaya', 'वाङ्मय'), icon: BookOpen},
    {id: 'science' as const, label: t('Science', 'विज्ञान'), icon: Atom},
    {id: 'library' as const, label: t('Library', 'पुस्तकालय'), icon: Library},
    {id: 'saved' as const, label: t('Saved', 'सहेजा'), icon: Bookmark},
  ];

  const handleNavTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    if (e.touches.length !== 1) {
      navSwipeStartRef.current = null;
      return;
    }
    navSwipeStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleNavTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    const start = navSwipeStartRef.current;
    navSwipeStartRef.current = null;
    if (!start) return;
    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;

    // Require clear horizontal thumb swipe across the bottom bar
    if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      const idx = mobileTabs.findIndex((tab) => tab.id === activeTab);
      if (idx === -1) return;
      const nextIdx = dx < 0 ? idx + 1 : idx - 1;
      if (nextIdx >= 0 && nextIdx < mobileTabs.length) {
        navigator.vibrate?.(8);
        onSelectTab(mobileTabs[nextIdx].id);
      }
    }
  };

  if (hidden || isKeyboardOpen) {
    return null;
  }

  return (
    <nav
      aria-label="Mobile bottom navigation"
      data-no-touch-scroll="true"
      onTouchStart={handleNavTouchStart}
      onTouchEnd={handleNavTouchEnd}
      style={viewportBottomInset > 0 ? {bottom: `${viewportBottomInset}px`} : undefined}
      className={`nav-dock-fixed app-chrome-no-select z-40 border-t backdrop-blur-md pb-[env(safe-area-inset-bottom,0px)] lg:hidden ${
        isVedicModern
          ? 'border-[var(--vm-border,#D8CBB4)]/80 bg-[var(--vm-surface,#FCFAF4)]/94 shadow-[0_-4px_16px_rgba(28,25,21,0.07)]'
          : 'border-white/[0.11] bg-[#060912]/90 shadow-[0_-8px_22px_rgba(0,0,0,0.62),inset_0_1px_0_rgba(255,232,184,0.12)]'
      }`}
    >
      <div className="mx-auto grid h-[48px] max-w-xl grid-cols-5 items-center px-1">
        {mobileTabs.map((tab) => {
          const Icon = tab.icon;
          const tabActive = activeTab === tab.id;
          const isScience = tab.id === 'science';

          return (
            <button
              key={tab.id}
              type="button"
              onPointerDown={() => onPrefetchTab?.(tab.id)}
              onClick={() => onSelectTab(tab.id)}
              aria-current={tabActive ? 'page' : undefined}
              className="group relative flex h-[48px] flex-col items-center justify-center gap-[3px] px-0.5 transition-transform duration-100 active:scale-[0.92] focus-visible:outline-2"
            >
              {/* Razor-Thin Active Top Hairline Indicator */}
              {tabActive ? (
                <motion.span
                  layoutId="m3NavActiveLine"
                  transition={{type: 'spring', stiffness: 540, damping: 36, mass: 0.65}}
                  aria-hidden="true"
                  className={`absolute top-0 h-[2px] w-7 rounded-full ${
                    isVedicModern
                      ? 'bg-[var(--vm-accent,#134633)]'
                      : isScience
                        ? 'bg-[#38D4FF]'
                        : 'bg-[#F2B84B]'
                  }`}
                />
              ) : null}

              <span className="relative flex items-center justify-center">
                <Icon
                  className={`h-[17px] w-[17px] transition-colors ${
                    isVedicModern
                      ? tabActive
                        ? 'text-[var(--vm-accent,#134633)]'
                        : 'text-[var(--vm-ink-muted,#595247)]'
                      : tabActive
                        ? isScience
                          ? 'text-[#9CEBFF]'
                          : 'text-[#FFE29E]'
                        : 'text-[#8B98B0]'
                  }`}
                  strokeWidth={tabActive ? 2.25 : 1.7}
                />

                {tab.id === 'saved' && savedCount > 0 ? (
                  <span
                    className={`absolute -top-1 -right-2.5 flex h-3.5 min-w-[14px] items-center justify-center rounded-full px-1 font-mono text-[8px] font-bold leading-none ${
                      isVedicModern
                        ? 'bg-[var(--vm-accent,#134633)] text-[#FBF9F4]'
                        : 'bg-[#F2B84B] text-[#140D04]'
                    }`}
                  >
                    {savedCount > 9 ? '9+' : savedCount}
                  </span>
                ) : null}
              </span>

              <span
                className={`whitespace-nowrap text-[9.5px] leading-none tracking-tight transition-colors ${
                  tabActive ? 'font-bold' : 'font-medium'
                } ${
                  isVedicModern
                    ? tabActive
                      ? 'text-[var(--vm-accent,#134633)]'
                      : 'text-[var(--vm-ink-muted,#595247)]'
                    : tabActive
                      ? isScience
                        ? 'text-[#C8F2FF]'
                        : 'text-[#FFF2D2]'
                      : 'text-[#8B98B0]'
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
});
