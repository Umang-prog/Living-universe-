import {useCallback, useEffect, useState} from 'react';

export const SANCTUARY_STORAGE_KEYS = {
  bookmarkedBooks: 'vanmaya_learning_library_bookmarks_v1',
  passageBookmarks: 'vanmaya_learning_library_passages_v1',
  reflectionNotes: 'vanmaya_learning_library_notes_v1',
  completedChapters: 'vanmaya_learning_library_completed_v1',
  savedPositions: 'vanmaya_learning_library_positions_v1',
} as const;

export const SANCTUARY_SYNC_EVENT = 'living-universe:sanctuary-sync';

export function emitSanctuarySync(): void {
  if (typeof window === 'undefined') return;
  try {
    window.dispatchEvent(new CustomEvent(SANCTUARY_SYNC_EVENT));
  } catch {
    // Ignore dispatch errors
  }
}

export interface SanctuarySummary {
  bookmarkedBookCount: number;
  passageCount: number;
  noteCount: number;
  libraryTotalCount: number;
}

function readLibrarySanctuarySummary(): SanctuarySummary {
  if (typeof window === 'undefined') {
    return {
      bookmarkedBookCount: 0,
      passageCount: 0,
      noteCount: 0,
      libraryTotalCount: 0,
    };
  }

  let bookmarkedBookCount = 0;
  let passageCount = 0;
  let noteCount = 0;

  try {
    const rawBooks = window.localStorage.getItem(SANCTUARY_STORAGE_KEYS.bookmarkedBooks);
    if (rawBooks) {
      const parsed = JSON.parse(rawBooks);
      if (Array.isArray(parsed)) {
        bookmarkedBookCount = parsed.length;
      } else if (parsed && typeof parsed === 'object') {
        bookmarkedBookCount = Object.values(parsed as Record<string, unknown>).filter(Boolean).length;
      }
    }
  } catch {
    // ignore malformed storage
  }

  try {
    const rawPassages = window.localStorage.getItem(SANCTUARY_STORAGE_KEYS.passageBookmarks);
    if (rawPassages) {
      const parsed = JSON.parse(rawPassages);
      if (Array.isArray(parsed)) passageCount = parsed.length;
    }
  } catch {
    // ignore malformed storage
  }

  try {
    const rawNotes = window.localStorage.getItem(SANCTUARY_STORAGE_KEYS.reflectionNotes);
    if (rawNotes) {
      const parsed = JSON.parse(rawNotes) as Record<string, string>;
      if (parsed && typeof parsed === 'object') {
        noteCount = Object.values(parsed).filter((v) => typeof v === 'string' && v.trim().length > 0).length;
      }
    }
  } catch {
    // ignore malformed storage
  }

  return {
    bookmarkedBookCount,
    passageCount,
    noteCount,
    libraryTotalCount: bookmarkedBookCount + passageCount + noteCount,
  };
}

/**
 * Reactive unified summary of all Library Sanctuary items (bookmarked volumes,
 * passage highlights, and personal reflection notes) kept synchronized across
 * tabs, LibraryView, SavedView, TopBar, and BottomNav.
 */
export function useSanctuarySummary(): SanctuarySummary {
  const [summary, setSummary] = useState<SanctuarySummary>(readLibrarySanctuarySummary);

  const refresh = useCallback(() => {
    setSummary(readLibrarySanctuarySummary());
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleStorage = (e: StorageEvent) => {
      if (
        !e.key ||
        Object.values(SANCTUARY_STORAGE_KEYS).includes(
          e.key as (typeof SANCTUARY_STORAGE_KEYS)[keyof typeof SANCTUARY_STORAGE_KEYS],
        )
      ) {
        refresh();
      }
    };

    window.addEventListener(SANCTUARY_SYNC_EVENT, refresh);
    window.addEventListener('storage', handleStorage);
    window.addEventListener('focus', refresh);
    return () => {
      window.removeEventListener(SANCTUARY_SYNC_EVENT, refresh);
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('focus', refresh);
    };
  }, [refresh]);

  return summary;
}
