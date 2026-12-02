import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { storageService } from '../services/storageService';
import type { Theme, ThemeContextValue } from '../types/theme';

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => storageService.getTheme());
  const [landingHover, setLandingHover] = useState<Theme | null>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    storageService.setTheme(theme);
    document.documentElement.style.colorScheme = 'dark';
  }, [theme]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      setTheme,
      toggleTheme: () => setTheme((current) => (current === 'women' ? 'men' : 'women')),
      landingHover,
      setLandingHover,
    }),
    [theme, landingHover],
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
