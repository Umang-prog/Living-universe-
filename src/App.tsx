/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState, type TouchEvent} from 'react';
import {MotionConfig} from 'motion/react';
import {AtmosphericStage} from './components/AtmosphericStage';
import {BottomNav} from './components/BottomNav';
import {TopBar} from './components/TopBar';
import {
  ALL_ENTRIES,
  SCIENCE_ENTRIES,
  useUniverseData,
  VANMAYA_ENTRIES,
} from './data/universeData';
import {useSavedLibrary} from './hooks/useSavedLibrary';
import {OfflineIndicator} from './components/OfflineIndicator';
import {PWAInstallButton} from './components/PWAInstallButton';
import {LanguageProvider, useLanguage} from './context/LanguageContext';
import {ThemeProvider, useTheme} from './context/ThemeContext';
import type {ArchiveEntry, NavTab, RealmType} from './types/universe';

const loadHomeView = () => import('./components/HomeView');
const loadRealmArchiveView = () => import('./components/RealmArchiveView');
const loadLibraryView = () => import('./components/LibraryView');
const loadSavedView = () => import('./components/SavedView');
const loadGlobalSearchSheet = () => import('./components/GlobalSearchSheet');

const HomeView = lazy(() => loadHomeView().then(m => ({default: m.HomeView})));
const RealmArchiveView = lazy(() => loadRealmArchiveView().then(m => ({default: m.RealmArchiveView})));
const LibraryView = lazy(() => loadLibraryView().then(m => ({default: m.LibraryView})));
const SavedView = lazy(() => loadSavedView().then(m => ({default: m.SavedView})));
const EntryReader = lazy(() => import('./components/EntryReader').then(m => ({default: m.EntryReader})));
const DualLensReader = lazy(() => import('./components/DualLensReader').then(m => ({default: m.DualLensReader})));
const GlobalSearchSheet = lazy(() => loadGlobalSearchSheet().then(m => ({default: m.GlobalSearchSheet})));
import type {EntryNavigationTarget} from './components/GlobalSearchSheet';

interface DualLensLaunchOptions {
  entry?: ArchiveEntry | null;
  topicId?: string | null;
  initialLens?: RealmType;
}

const TAB_ORDER: NavTab[] = ['home', 'vanmaya', 'science', 'library', 'saved'];

function isNavTab(value: string): value is NavTab {
  return (TAB_ORDER as string[]).includes(value);
}

interface ParsedAppRoute {
  tab: NavTab;
  entryId?: string;
  dualTopicId?: string;
  dualLens?: RealmType;
  bookId?: string;
}

function parseAppHash(hashStr: string): ParsedAppRoute {
  const clean = hashStr.replace(/^#\/?/, '').trim();
  if (!clean) return {tab: 'home'};
  const parts = clean.split('/').map((p) => decodeURIComponent(p));
  const head = parts[0];

  if (head === 'entry' && parts[1]) {
    return {tab: 'home', entryId: parts[1]};
  }
  if (head === 'dual' && parts[1]) {
    const lens: RealmType = parts[2] === 'science' ? 'science' : 'vanmaya';
    return {tab: 'home', dualTopicId: parts[1], dualLens: lens};
  }
  if (head === 'book' && parts[1]) {
    return {tab: 'library', bookId: parts[1]};
  }
  if (isNavTab(head)) {
    return {tab: head};
  }
  return {tab: 'home'};
}

function hasHorizontallyScrollableAncestor(target: EventTarget | null, boundary: HTMLElement | null): boolean {
  let node: HTMLElement | null =
    target instanceof HTMLElement
      ? target
      : target instanceof Node
        ? target.parentElement
        : null;

  while (node && node !== boundary && node !== document.body) {
    const tag = node.tagName;
    if (
      tag === 'INPUT' ||
      tag === 'TEXTAREA' ||
      tag === 'SELECT' ||
      node.dataset.noTabSwipe === 'true' ||
      node.classList.contains('android-shelf-rail')
    ) {
      return true;
    }
    if (node.scrollWidth > node.clientWidth + 2) {
      const ox = window.getComputedStyle(node).overflowX;
      if (ox === 'auto' || ox === 'scroll') {
        return true;
      }
    }
    node = node.parentElement;
  }
  return false;
}

function AppShell() {
  const {t} = useLanguage();
  const {isVedicModern} = useTheme();
  const {version: dataVersion} = useUniverseData();
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [activeEntry, setActiveEntry] = useState<ArchiveEntry | null>(null);
  const [activeEntryNavTarget, setActiveEntryNavTarget] = useState<EntryNavigationTarget | null>(null);
  const [dualLensRequest, setDualLensRequest] = useState<DualLensLaunchOptions | null>(null);
  const [dualLensActiveMood, setDualLensActiveMood] = useState<RealmType | null>(null);
  const [stageBackdropOverride, setStageBackdropOverride] = useState<string | null>(null);
  const [stageMoodOverride, setStageMoodOverride] = useState<RealmType | null>(null);
  const [readerArtworkUrl, setReaderArtworkUrl] = useState<string | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [hasMountedSearch, setHasMountedSearch] = useState(false);
  const [pendingLibraryBookId, setPendingLibraryBookId] = useState<string | null>(null);
  const mainSwipeStartRef = useRef<{x: number; y: number; blocked: boolean} | null>(null);

  const {
    savedEntries,
    totalSavedCount,
    isEntrySaved,
    toggleSaveEntry,
  } = useSavedLibrary();

  const isApplyingPopStateRef = useRef(false);
  const pendingDeepLinkEntryIdRef = useRef<string | null>(null);
  const tabScrollPositionsRef = useRef<Partial<Record<NavTab, number>>>({});
  const activeTabRef = useRef<NavTab>(activeTab);
  activeTabRef.current = activeTab;

  const handlePrefetchTab = useCallback((tab: NavTab) => {
    switch (tab) {
      case 'home':
        void loadHomeView();
        break;
      case 'vanmaya':
      case 'science':
        void loadRealmArchiveView();
        break;
      case 'library':
        void loadLibraryView();
        break;
      case 'saved':
        void loadSavedView();
        break;
    }
  }, []);

  // Warm lazy route chunks during browser idle time so mobile tab switches feel instantaneous
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const warm = () => {
      void loadRealmArchiveView();
      void loadLibraryView();
      void loadSavedView();
      void loadGlobalSearchSheet();
    };
    const ric = (window as unknown as {
      requestIdleCallback?: (cb: () => void, opts?: {timeout: number}) => number;
      cancelIdleCallback?: (id: number) => void;
    }).requestIdleCallback;
    const cic = (window as unknown as {
      cancelIdleCallback?: (id: number) => void;
    }).cancelIdleCallback;

    if (ric) {
      const id = ric(warm, {timeout: 2200});
      return () => cic?.(id);
    }
    const timer = window.setTimeout(warm, 1400);
    return () => window.clearTimeout(timer);
  }, []);

  const pushRouteHash = useCallback((nextHash: string) => {
    if (typeof window === 'undefined' || isApplyingPopStateRef.current) return;
    const normalized = nextHash.startsWith('#') ? nextHash : `#${nextHash}`;
    if (window.location.hash !== normalized) {
      try {
        window.history.pushState(null, '', normalized);
      } catch {
        // Ignore history restrictions in sandboxed frames
      }
    }
  }, []);

  const handleBackdropChange = useCallback(
    (imageUrl: string | null, mood?: RealmType | null) => {
      setStageBackdropOverride(imageUrl);
      setStageMoodOverride(mood ?? null);
    },
    [],
  );

  const handleTopicBackdropChange = useCallback((imageUrl: string | null) => {
    setStageBackdropOverride(imageUrl);
    setStageMoodOverride(null);
  }, []);

  const handleSelectTab = useCallback(
    (tab: NavTab, skipHistory = false) => {
      const prevTab = activeTabRef.current;
      const isReTapCurrent = prevTab === tab && !activeEntry && !dualLensRequest;

      // Native mobile convention: tapping the already-active tab smoothly scrolls to top
      if (isReTapCurrent) {
        tabScrollPositionsRef.current[tab] = 0;
        window.scrollTo({top: 0, behavior: 'smooth'});
        return;
      }

      // Remember previous tab scroll offset and restore target tab offset cleanly
      if (typeof window !== 'undefined' && !activeEntry && !dualLensRequest) {
        tabScrollPositionsRef.current[prevTab] = window.scrollY;
      }

      setActiveTab(tab);
      setActiveEntry(null);
      setActiveEntryNavTarget(null);
      setDualLensRequest(null);
      setDualLensActiveMood(null);
      setReaderArtworkUrl(null);
      setStageBackdropOverride(null);
      setStageMoodOverride(null);
      if (!skipHistory) {
        pushRouteHash(`#${tab}`);
      }
      const savedY = tabScrollPositionsRef.current[tab] ?? 0;
      window.requestAnimationFrame(() => {
        window.scrollTo({top: savedY, behavior: 'auto'});
      });
    },
    [activeEntry, dualLensRequest, pushRouteHash],
  );

  const handleOpenSearch = useCallback(() => {
    setHasMountedSearch(true);
    setIsSearchOpen(true);
  }, []);

  const handleCloseSearch = useCallback(() => {
    setIsSearchOpen(false);
  }, []);

  const handleOpenBookFromSearch = useCallback(
    (bookId: string) => {
      setPendingLibraryBookId(bookId);
      handleSelectTab('library', true);
      pushRouteHash(`#book/${encodeURIComponent(bookId)}`);
    },
    [handleSelectTab, pushRouteHash],
  );

  const handleClearPendingBook = useCallback(() => {
    setPendingLibraryBookId(null);
  }, []);

  // Sync initial URL hash & browser/Android Back button (popstate)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const applyCurrentHash = () => {
      const parsed = parseAppHash(window.location.hash);
      isApplyingPopStateRef.current = true;
      try {
        setIsSearchOpen(false);
        if (parsed.entryId) {
          const found = ALL_ENTRIES.find((e) => e.id === parsed.entryId);
          if (found) {
            pendingDeepLinkEntryIdRef.current = null;
            setDualLensRequest(null);
            setDualLensActiveMood(null);
            setActiveEntry(found);
          } else {
            pendingDeepLinkEntryIdRef.current = parsed.entryId;
          }
        } else if (parsed.dualTopicId) {
          pendingDeepLinkEntryIdRef.current = null;
          setActiveEntry(null);
          setActiveEntryNavTarget(null);
          setDualLensRequest({
            topicId: parsed.dualTopicId,
            initialLens: parsed.dualLens ?? 'vanmaya',
          });
          setDualLensActiveMood(parsed.dualLens ?? 'vanmaya');
        } else if (parsed.bookId) {
          pendingDeepLinkEntryIdRef.current = null;
          setActiveEntry(null);
          setDualLensRequest(null);
          setDualLensActiveMood(null);
          setActiveTab('library');
          setPendingLibraryBookId(parsed.bookId);
        } else {
          pendingDeepLinkEntryIdRef.current = null;
          setActiveEntry(null);
          setActiveEntryNavTarget(null);
          setDualLensRequest(null);
          setDualLensActiveMood(null);
          setReaderArtworkUrl(null);
          setActiveTab(parsed.tab);
        }
      } finally {
        isApplyingPopStateRef.current = false;
      }
    };

    if (window.location.hash) {
      applyCurrentHash();
    } else {
      try {
        window.history.replaceState(null, '', '#home');
      } catch {
        // Ignore history restrictions
      }
    }

    const handlePopState = () => {
      applyCurrentHash();
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Resolve deferred deep-link entry once async Science datasets finish loading
  useEffect(() => {
    const pendingId = pendingDeepLinkEntryIdRef.current;
    if (!pendingId) return;
    const found = ALL_ENTRIES.find((e) => e.id === pendingId);
    if (found) {
      pendingDeepLinkEntryIdRef.current = null;
      setActiveEntry(found);
    }
  }, [dataVersion]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setHasMountedSearch(true);
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleMainTouchStart = useCallback(
    (e: TouchEvent<HTMLElement>) => {
      if (activeEntry || dualLensRequest || isSearchOpen || e.touches.length !== 1) {
        mainSwipeStartRef.current = null;
        return;
      }
      if (typeof window !== 'undefined' && window.innerWidth >= 1024) {
        mainSwipeStartRef.current = null;
        return;
      }
      const touch = e.touches[0];
      if (!touch) return;
      const blocked =
        hasHorizontallyScrollableAncestor(e.target, e.currentTarget) ||
        Boolean(window.getSelection()?.toString());
      mainSwipeStartRef.current = {x: touch.clientX, y: touch.clientY, blocked};
    },
    [activeEntry, dualLensRequest, isSearchOpen],
  );

  const handleMainTouchEnd = useCallback(
    (e: TouchEvent<HTMLElement>) => {
      const start = mainSwipeStartRef.current;
      mainSwipeStartRef.current = null;
      if (!start || start.blocked || activeEntry || dualLensRequest || isSearchOpen) return;

      const touch = e.changedTouches[0];
      if (!touch) return;
      const dx = touch.clientX - start.x;
      const dy = touch.clientY - start.y;

      if (Math.abs(dx) > 68 && Math.abs(dx) > Math.abs(dy) * 1.6) {
        const currentIdx = TAB_ORDER.indexOf(activeTab);
        if (currentIdx === -1) return;
        const nextIdx = dx < 0 ? currentIdx + 1 : currentIdx - 1;
        if (nextIdx >= 0 && nextIdx < TAB_ORDER.length) {
          navigator.vibrate?.(8);
          handleSelectTab(TAB_ORDER[nextIdx]);
        }
      }
    },
    [activeEntry, activeTab, dualLensRequest, handleSelectTab, isSearchOpen],
  );

  const handleEnterRealm = useCallback(
    (realm: RealmType) => {
      handleSelectTab(realm);
    },
    [handleSelectTab],
  );

  const handleOpenEntry = useCallback(
    (entry: ArchiveEntry, navTarget?: EntryNavigationTarget) => {
      setDualLensRequest(null);
      setDualLensActiveMood(null);
      setActiveEntry(entry);
      setActiveEntryNavTarget(navTarget ?? null);
      pushRouteHash(`#entry/${encodeURIComponent(entry.id)}`);
    },
    [pushRouteHash],
  );

  const handleCloseEntryReader = useCallback(() => {
    setActiveEntry(null);
    setActiveEntryNavTarget(null);
    setReaderArtworkUrl(null);
    pushRouteHash(`#${activeTab}`);
  }, [activeTab, pushRouteHash]);

  const handleOpenDualLens = useCallback(
    (options: DualLensLaunchOptions) => {
      setActiveEntry(null);
      setActiveEntryNavTarget(null);
      setReaderArtworkUrl(null);
      setDualLensRequest(options);
      const lens = options.initialLens ?? (options.entry ? options.entry.realm : 'vanmaya');
      setDualLensActiveMood(lens);
      if (options.topicId) {
        pushRouteHash(`#dual/${encodeURIComponent(options.topicId)}/${lens}`);
      } else if (options.entry) {
        pushRouteHash(`#dual/${encodeURIComponent(options.entry.id)}/${lens}`);
      }
    },
    [pushRouteHash],
  );

  const handleCloseDualLens = useCallback(() => {
    setDualLensRequest(null);
    setDualLensActiveMood(null);
    pushRouteHash(`#${activeTab}`);
  }, [activeTab, pushRouteHash]);

  const handleResolvedArtworkChange = useCallback((imageUrl: string | null) => {
    setReaderArtworkUrl(imageUrl);
  }, []);

  const relatedEntries = useMemo<ArchiveEntry[]>(() => {
    if (!activeEntry) return [];
    const pool =
      activeEntry.realm === 'vanmaya' ? VANMAYA_ENTRIES : SCIENCE_ENTRIES;
    const map = new Map<string, ArchiveEntry>(pool.map((item) => [item.id, item]));
    return activeEntry.relatedIds
      .map((id) => map.get(id))
      .filter((item): item is ArchiveEntry => Boolean(item));
  }, [activeEntry, dataVersion]);

  const activeRealmOverride: RealmType | null = dualLensRequest
    ? dualLensActiveMood
    : activeEntry
      ? activeEntry.realm
      : null;

  const isReaderOverlayOpen = Boolean(activeEntry || dualLensRequest);

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`relative min-h-[100dvh] ${
          isVedicModern ? 'text-[var(--vm-ink,#1C1915)]' : 'text-[#F4EFE6]'
        }`}
      >
        {/* Atmospheric Volumetric Lighting & Parallax Camera Drift Stage */}
        <AtmosphericStage
          activeTab={activeTab}
          activeRealmOverride={activeRealmOverride}
          moodOverride={stageMoodOverride}
          customImageUrl={
            activeEntry
              ? readerArtworkUrl || activeEntry.imageUrl
              : stageBackdropOverride
          }
          dimmed={isReaderOverlayOpen}
        />

        {/* Foreground App Shell */}
        <div className="relative z-10 flex min-h-[100dvh] flex-col">
          <TopBar
            activeTab={activeTab}
            onSelectTab={handleSelectTab}
            onOpenSearch={handleOpenSearch}
            savedCount={totalSavedCount}
          />

          <main
            onTouchStart={handleMainTouchStart}
            onTouchEnd={handleMainTouchEnd}
            className="kh-shell mx-auto w-full max-w-7xl flex-1 px-3 sm:px-6 lg:px-8 pb-[calc(3.75rem+env(safe-area-inset-bottom,0px))] lg:pb-14"
          >
            <Suspense
              fallback={
                <div className="flex h-96 w-full items-center justify-center">
                  <div className="flex flex-col items-center gap-3">
                    <div className="h-8 w-8 animate-spin rounded-full border-2 border-amber-400 border-t-transparent" />
                    <span className="font-mono text-xs tracking-wider text-amber-300/80 uppercase">
                      {t('Loading archive...', 'अभिलेख लोड हो रहा है...')}
                    </span>
                  </div>
                </div>
              }
            >
              {activeTab === 'home' && (
                <HomeView
                  onEnterRealm={handleEnterRealm}
                  onOpenLibrary={() => handleSelectTab('library')}
                  onOpenEntry={handleOpenEntry}
                  onOpenDualLens={handleOpenDualLens}
                  onOpenBook={handleOpenBookFromSearch}
                  isEntrySaved={isEntrySaved}
                  onToggleSave={toggleSaveEntry}
                  onBackdropChange={handleBackdropChange}
                />
              )}

              {(activeTab === 'vanmaya' || activeTab === 'science') && (
                <RealmArchiveView
                  realm={activeTab}
                  onOpenEntry={handleOpenEntry}
                  onOpenDualLens={(entry) =>
                    handleOpenDualLens({entry, initialLens: entry.realm})
                  }
                  isEntrySaved={isEntrySaved}
                  onToggleSave={toggleSaveEntry}
                  onTopicBackdropChange={handleTopicBackdropChange}
                />
              )}

              {activeTab === 'library' && (
                <LibraryView
                  onOpenEntry={handleOpenEntry}
                  isEntrySaved={isEntrySaved}
                  onToggleSave={toggleSaveEntry}
                  onBackdropChange={handleBackdropChange}
                  initialBookId={pendingLibraryBookId}
                  onClearInitialBook={handleClearPendingBook}
                />
              )}

              {activeTab === 'saved' && (
                <SavedView
                  savedEntries={savedEntries}
                  allEntries={[...ALL_ENTRIES]}
                  onOpenEntry={handleOpenEntry}
                  onOpenBook={handleOpenBookFromSearch}
                  onRemoveEntry={toggleSaveEntry}
                  onEnterRealm={handleEnterRealm}
                  onBackdropChange={handleBackdropChange}
                />
              )}
            </Suspense>
          </main>

          {/* Quiet Desktop Footer */}
          <footer
            className={`relative z-10 hidden border-t pb-8 lg:block ${
              isVedicModern
                ? 'border-[var(--vm-border,#D8CBB4)] bg-[var(--vm-surface-2,#F2EADB)]/90'
                : 'border-white/[0.07] bg-[#06080E]/85'
            }`}
          >
            <div
              className={`mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-4 py-6 text-xs sm:flex-row sm:items-center sm:px-6 lg:px-8 ${
                isVedicModern ? 'text-[var(--vm-ink-muted,#595247)]' : 'text-[#8E99AD]'
              }`}
            >
              <p
                className={`font-display text-base ${
                  isVedicModern ? 'font-semibold text-[var(--vm-ink,#1C1915)]' : 'text-[#DDD5C7]'
                }`}
              >
                {t(
                  'Living Universe — Where Ancient Wisdom Meets Living Science',
                  'लिविंग यूनिवर्स — जहाँ प्राचीन वैदिक ज्ञान व आधुनिक विज्ञान का मिलन होता है',
                )}
              </p>
              <p>
                {t(
                  'Vāṇmaya & Science · Separate Archives, Unified Visual Language',
                  'वाङ्मय एवं विज्ञान · पृथक् प्रामाणिक संग्रह, एकीकृत अनुभव',
                )}
              </p>
            </div>
          </footer>
        </div>

        {/* Android Thumb-Zone Bottom Navigation */}
        <BottomNav
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          onPrefetchTab={handlePrefetchTab}
          savedCount={totalSavedCount}
          hidden={Boolean(activeEntry || dualLensRequest || isSearchOpen)}
        />

        {/* Non-intrusive Offline Indicator */}
        <OfflineIndicator />

        {/* Ambient In-App Install Banner */}
        {!activeEntry && !dualLensRequest && <PWAInstallButton variant="banner" />}

        {/* Realm-Pure Entry Reader */}
        {activeEntry && (
          <Suspense fallback={null}>
            <EntryReader
              key={`${activeEntry.id}:${activeEntryNavTarget?.vedaSubId ?? ''}:${activeEntryNavTarget?.atharvaSamhita ?? ''}:${activeEntryNavTarget?.atharvaKandaNum ?? ''}`}
              entry={activeEntry}
              onClose={handleCloseEntryReader}
              isSaved={isEntrySaved(activeEntry.id)}
              onToggleSave={toggleSaveEntry}
              relatedEntries={relatedEntries}
              onSelectRelated={handleOpenEntry}
              onOpenDualLens={(selected) =>
                handleOpenDualLens({
                  entry: selected,
                  initialLens: selected.realm,
                })
              }
              onResolvedArtworkChange={handleResolvedArtworkChange}
              initialVedaSubId={activeEntryNavTarget?.vedaSubId ?? null}
              initialAtharvaSamhita={activeEntryNavTarget?.atharvaSamhita ?? null}
              initialAtharvaKandaNum={activeEntryNavTarget?.atharvaKandaNum ?? null}
            />
          </Suspense>
        )}

        {/* Dual-Lens Comparative Reader (Vāṇmaya ↔ Science) */}
        {dualLensRequest && (
          <Suspense fallback={null}>
            <DualLensReader
              key={`${dualLensRequest.entry?.id ?? ''}:${dualLensRequest.topicId ?? ''}:${dualLensRequest.initialLens ?? ''}`}
              initialEntry={dualLensRequest.entry ?? null}
              initialTopicId={dualLensRequest.topicId ?? null}
              initialLens={dualLensRequest.initialLens}
              onClose={handleCloseDualLens}
              onOpenFullEntry={(fullEntry) => handleOpenEntry(fullEntry)}
              isEntrySaved={isEntrySaved}
              onToggleSave={toggleSaveEntry}
              onLensChange={setDualLensActiveMood}
            />
          </Suspense>
        )}

        {/* Global Archive & Book Search Sheet */}
        {hasMountedSearch && (
          <Suspense fallback={null}>
            <GlobalSearchSheet
              isOpen={isSearchOpen}
              onClose={handleCloseSearch}
              onOpenEntry={handleOpenEntry}
              onOpenBook={handleOpenBookFromSearch}
            />
          </Suspense>
        )}
      </div>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppShell />
      </LanguageProvider>
    </ThemeProvider>
  );
}
