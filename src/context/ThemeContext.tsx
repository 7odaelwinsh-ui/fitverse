import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { storageService } from '../services/storageService';
import type { ColorMode, Theme, ThemeContextValue } from '../types/theme';

const ThemeContext = createContext<ThemeContextValue | null>(null);

function getInitialColorMode(): ColorMode {
  const saved = storageService.getColorMode();
  if (saved) return saved;
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: light)').matches) {
    return 'light';
  }
  return 'dark';
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => storageService.getTheme());
  const [colorMode, setColorMode] = useState<ColorMode>(getInitialColorMode);
  const [landingHover, setLandingHover] = useState<Theme | null>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.mode = colorMode;
    document.documentElement.style.colorScheme = colorMode;
    storageService.setTheme(theme);
  }, [theme, colorMode]);

  useEffect(() => {
    storageService.setColorMode(colorMode);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      const background =
        colorMode === 'light'
          ? theme === 'women'
            ? '#fbf7f5'
            : '#f5f8fa'
          : theme === 'women'
            ? '#121014'
            : '#061118';
      meta.setAttribute('content', background);
    }
  }, [theme, colorMode]);

  const toggleColorMode = useCallback(() => {
    setColorMode((current) => (current === 'light' ? 'dark' : 'light'));
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      setTheme,
      toggleTheme: () => setTheme((current) => (current === 'women' ? 'men' : 'women')),
      colorMode,
      setColorMode,
      toggleColorMode,
      landingHover,
      setLandingHover,
    }),
    [theme, colorMode, toggleColorMode, landingHover],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('ThemeProvider is missing');
  }
  return context;
}
