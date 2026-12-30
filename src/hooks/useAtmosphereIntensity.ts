import {useCallback, useEffect, useState} from 'react';

export type AtmosphereIntensity = 'full' | 'subtle' | 'off';

const ATMOSPHERE_STORAGE_KEY = 'living_universe_atmosphere_intensity_v1';
const ATMOSPHERE_SYNC_EVENT = 'living-universe:atmosphere-intensity';

function readInitialIntensity(): AtmosphereIntensity {
  if (typeof window === 'undefined') return 'full';
  try {
    const raw = window.localStorage.getItem(ATMOSPHERE_STORAGE_KEY);
    if (raw === 'full' || raw === 'subtle' || raw === 'off') {
      return raw;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'full';
}

/**
 * Shared preference controlling atmospheric particles, volumetric lighting intensity,
 * and parallax camera drift across AtmosphericStage, ParticleOverlay, and TopBar.
 */
export function useAtmosphereIntensity() {
  const [intensity, setIntensityState] = useState<AtmosphereIntensity>(readInitialIntensity);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleSync = (e: Event) => {
      const detail = (e as CustomEvent<AtmosphereIntensity>).detail;
      if (detail === 'full' || detail === 'subtle' || detail === 'off') {
        setIntensityState(detail);
      } else {
        setIntensityState(readInitialIntensity());
      }
    };

    const handleStorage = (e: StorageEvent) => {
      if (e.key === ATMOSPHERE_STORAGE_KEY) {
        setIntensityState(readInitialIntensity());
      }
    };

    window.addEventListener(ATMOSPHERE_SYNC_EVENT, handleSync);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(ATMOSPHERE_SYNC_EVENT, handleSync);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const setIntensity = useCallback((next: AtmosphereIntensity) => {
    setIntensityState(next);
    try {
      window.localStorage.setItem(ATMOSPHERE_STORAGE_KEY, next);
      window.dispatchEvent(new CustomEvent(ATMOSPHERE_SYNC_EVENT, {detail: next}));
    } catch {
      // Ignore storage errors
    }
  }, []);

  return {intensity, setIntensity};
}
