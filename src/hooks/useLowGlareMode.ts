import {useCallback, useEffect, useState} from 'react';

const LOW_GLARE_STORAGE_KEY = 'living_universe_low_glare_v1';
const LOW_GLARE_EVENT = 'living_universe_low_glare_change';

function readInitialLowGlare(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(LOW_GLARE_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

export function useLowGlareMode() {
  const [isLowGlare, setIsLowGlareState] = useState<boolean>(readInitialLowGlare);

  useEffect(() => {
    const sync = () => {
      setIsLowGlareState(readInitialLowGlare());
    };
    window.addEventListener(LOW_GLARE_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(LOW_GLARE_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const setLowGlare = useCallback((next: boolean) => {
    setIsLowGlareState(next);
    try {
      window.localStorage.setItem(LOW_GLARE_STORAGE_KEY, next ? '1' : '0');
    } catch {
      // Ignore storage quota errors
    }
    window.dispatchEvent(new Event(LOW_GLARE_EVENT));
  }, []);

  const toggleLowGlare = useCallback(() => {
    setLowGlare(!readInitialLowGlare());
  }, [setLowGlare]);

  return {
    isLowGlare,
    setLowGlare,
    toggleLowGlare,
  };
}
