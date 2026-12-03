export type Theme = 'women' | 'men';
export type ColorMode = 'light' | 'dark';

export interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  colorMode: ColorMode;
  setColorMode: (mode: ColorMode) => void;
  toggleColorMode: () => void;
  landingHover: Theme | null;
  setLandingHover: (side: Theme | null) => void;
}
