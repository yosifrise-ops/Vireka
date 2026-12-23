import { createContext, useCallback, useContext, useLayoutEffect, useMemo, useState, type ReactNode } from 'react';

export type ThemePreference = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

type ThemeContextValue = {
  theme: ThemePreference;
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: ThemePreference) => void;
};

const STORAGE_KEY = 'maleka-theme-preference';
const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function getSystemTheme(): ResolvedTheme {
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'dark';
}

function getInitialPreference(): ThemePreference {
  if (typeof window === 'undefined') return 'system';

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Storage can be unavailable in private browsing or hardened environments.
  }

  return 'system';
}

function applyResolvedTheme(preference: ThemePreference, resolved: ResolvedTheme) {
  const root = document.documentElement;

  // data-theme drives the semantic CSS tokens without changing the existing
  // Dark Mode's class list or activating previously dormant Tailwind dark: rules.
  root.dataset.theme = resolved;
  root.dataset.themePreference = preference;
  root.style.colorScheme = resolved;

  const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (themeColor) themeColor.content = resolved === 'light' ? '#f2f3f3' : '#090d11';
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemePreference>(getInitialPreference);
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>(() => {
    const initial = getInitialPreference();
    return initial === 'system' ? getSystemTheme() : initial;
  });

  const setTheme = useCallback((nextTheme: ThemePreference) => {
    try {
      if (nextTheme === 'system') {
        // System is the default mode: remove any explicit light/dark override.
        window.localStorage.removeItem(STORAGE_KEY);
      } else {
        window.localStorage.setItem(STORAGE_KEY, nextTheme);
      }
    } catch {
      // The in-memory preference still works when storage is unavailable.
    }
    setThemeState(nextTheme);
  }, []);

  useLayoutEffect(() => {
    let mediaQuery: MediaQueryList | null = null;

    if (theme === 'system' && typeof window.matchMedia === 'function') {
      try {
        mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      } catch {
        mediaQuery = null;
      }
    }

    const apply = () => {
      const nextResolved: ResolvedTheme = theme === 'system'
        ? (mediaQuery ? (mediaQuery.matches ? 'dark' : 'light') : 'dark')
        : theme;
      setResolvedTheme(nextResolved);
      applyResolvedTheme(theme, nextResolved);
    };

    apply();

    if (theme !== 'system' || !mediaQuery) return;

    const handleChange = () => apply();
    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery?.removeEventListener('change', handleChange);
    }

    // Safari 13 and older WebKit fallback.
    if (typeof mediaQuery.addListener === 'function') {
      mediaQuery.addListener(handleChange);
      return () => mediaQuery?.removeListener(handleChange);
    }
  }, [theme]);

  const value = useMemo(() => ({ theme, resolvedTheme, setTheme }), [theme, resolvedTheme, setTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
}
