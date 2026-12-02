export type Theme = 'women' | 'men';

export interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  landingHover: Theme | null;
  setLandingHover: (side: Theme | null) => void;
}
