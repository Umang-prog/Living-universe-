import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type VisualTheme = 'futuristic' | 'vedic-modern';
export type VedicMood = 'pratah' | 'surya' | 'sandhya';

const VISUAL_THEME_STORAGE_KEY = 'vanmaya_visual_theme_v1';
const VEDIC_MOOD_STORAGE_KEY = 'vanmaya_vedic_mood_v1';

interface ThemeContextValue {
  theme: VisualTheme;
  isVedicModern: boolean;
  vedicMood: VedicMood;
  setTheme: (next: VisualTheme) => void;
  toggleTheme: () => void;
  setVedicMood: (next: VedicMood) => void;
  cycleVedicMood: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function readInitialTheme(): VisualTheme {
  if (typeof window === 'undefined') return 'futuristic';
  try {
    const saved = window.localStorage.getItem(VISUAL_THEME_STORAGE_KEY);
    if (saved === 'vedic-modern' || saved === 'futuristic') {
      return saved;
    }
  } catch {
    // ignore storage access errors
  }
  return 'futuristic';
}

function readInitialVedicMood(): VedicMood {
  if (typeof window === 'undefined') return 'pratah';
  try {
    const saved = window.localStorage.getItem(VEDIC_MOOD_STORAGE_KEY);
    if (saved === 'pratah' || saved === 'surya' || saved === 'sandhya') {
      return saved;
    }
  } catch {
    // ignore storage access errors
  }
  return 'pratah';
}

const VEDIC_MOOD_THEME_COLORS: Record<VedicMood, string> = {
  pratah: '#F6F1E5',
  surya: '#EAD6AE',
  sandhya: '#DDE2EE',
};

export function ThemeProvider({children}: {children: ReactNode}) {
  const [theme, setThemeState] = useState<VisualTheme>(readInitialTheme);
  const [vedicMood, setVedicMoodState] = useState<VedicMood>(readInitialVedicMood);

  const setTheme = useCallback((next: VisualTheme) => {
    try {
      setThemeState(next);
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(VISUAL_THEME_STORAGE_KEY, next);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: VisualTheme = prev === 'futuristic' ? 'vedic-modern' : 'futuristic';
      try {
        if (typeof window !== 'undefined') {
          window.localStorage.setItem(VISUAL_THEME_STORAGE_KEY, next);
        }
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  const setVedicMood = useCallback((next: VedicMood) => {
    try {
      setVedicMoodState(next);
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(VEDIC_MOOD_STORAGE_KEY, next);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const cycleVedicMood = useCallback(() => {
    setVedicMoodState((prev) => {
      const order: VedicMood[] = ['pratah', 'surya', 'sandhya'];
      const next = order[(order.indexOf(prev) + 1) % order.length];
      try {
        if (typeof window !== 'undefined') {
          window.localStorage.setItem(VEDIC_MOOD_STORAGE_KEY, next);
        }
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  useEffect(() => {
    try {
      const root = document.documentElement;
      if (root) {
        root.dataset.theme = theme;
        root.dataset.vedicMood = vedicMood;
        if (theme === 'vedic-modern') {
          root.classList.remove('dark');
        } else {
          root.classList.add('dark');
        }
      }

      if (document.body) {
        document.body.classList.toggle('vedic-modern-paper', theme === 'vedic-modern');
      }

      const themeMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
      if (themeMeta) {
        themeMeta.content =
          theme === 'vedic-modern' ? VEDIC_MOOD_THEME_COLORS[vedicMood] : '#05070D';
      }
    } catch {
      // ignore DOM errors
    }
  }, [theme, vedicMood]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      isVedicModern: theme === 'vedic-modern',
      vedicMood,
      setTheme,
      toggleTheme,
      setVedicMood,
      cycleVedicMood,
    }),
    [theme, vedicMood, setTheme, toggleTheme, setVedicMood, cycleVedicMood],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used inside a ThemeProvider');
  }
  return ctx;
}
