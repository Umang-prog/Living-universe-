import {useCallback, useEffect, useState} from 'react';
import type {RealmType, SavedEntryRecord} from '../types/universe';
import {emitSanctuarySync, useSanctuarySummary} from './useSanctuaryStore';

const SAVED_ENTRIES_KEY = 'living_universe_vedic_futuristic_entries_v2';

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(fallback) && !Array.isArray(parsed)) return fallback;
    return parsed as T;
  } catch {
    return fallback;
  }
}

export function useSavedLibrary() {
  const [savedEntries, setSavedEntries] = useState<SavedEntryRecord[]>(() => {
    if (typeof window === 'undefined') return [];
    return safeParse<SavedEntryRecord[]>(
      window.localStorage.getItem(SAVED_ENTRIES_KEY),
      [],
    );
  });

  const librarySummary = useSanctuarySummary();

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_ENTRIES_KEY, JSON.stringify(savedEntries));
      emitSanctuarySync();
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [savedEntries]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleStorage = (e: StorageEvent) => {
      if (e.key === SAVED_ENTRIES_KEY) {
        setSavedEntries(safeParse<SavedEntryRecord[]>(e.newValue, []));
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const isEntrySaved = useCallback(
    (entryId: string) => savedEntries.some((entry) => entry.entryId === entryId),
    [savedEntries],
  );

  const toggleSaveEntry = useCallback((entryId: string, realm: RealmType) => {
    setSavedEntries((prev) => {
      const exists = prev.some((item) => item.entryId === entryId);
      if (exists) {
        return prev.filter((item) => item.entryId !== entryId);
      }
      return [
        {
          entryId,
          realm,
          savedAt: new Date().toISOString(),
        },
        ...prev,
      ];
    });
  }, []);

  return {
    savedEntries,
    entrySavedCount: savedEntries.length,
    librarySavedCount: librarySummary.libraryTotalCount,
    totalSavedCount: savedEntries.length + librarySummary.libraryTotalCount,
    isEntrySaved,
    toggleSaveEntry,
  };
}
