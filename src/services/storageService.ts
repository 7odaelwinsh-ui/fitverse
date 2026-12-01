import type { Theme } from '../types/theme';

const THEME_KEY = 'fitverse-theme';
const WORKOUT_SEARCH_KEY = 'fitverse-workout-search';

function safeGet(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSet(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage errors in restricted environments
  }
}

function safeRemove(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore storage errors in restricted environments
  }
}

export const storageService = {
  getTheme(): Theme {
    const saved = safeGet(THEME_KEY);
    return saved === 'men' ? 'men' : 'women';
  },
  setTheme(theme: Theme): void {
    safeSet(THEME_KEY, theme);
  },
  getWorkoutSearch(): string {
    return safeGet(WORKOUT_SEARCH_KEY) ?? '';
  },
  setWorkoutSearch(query: string): void {
    if (query) {
      safeSet(WORKOUT_SEARCH_KEY, query);
    } else {
      safeRemove(WORKOUT_SEARCH_KEY);
    }
  },
};
