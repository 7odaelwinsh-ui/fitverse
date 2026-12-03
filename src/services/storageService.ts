import type { UserSession } from '../types/auth';
import type { CalorieProfile, LoggedFoodEntry } from '../types/nutrition';
import type { Theme } from '../types/theme';

const THEME_KEY = 'fitverse-theme';
const EXPERIENCE_KEY = 'fitverse-experience';
const AUTH_SESSION_KEY = 'fitverse-auth-session';
const USER_PROFILES_KEY = 'fitverse-user-profiles';
const WORKOUT_SEARCH_KEY = 'fitverse-workout-search';
const CALORIE_PROFILE_KEY = 'fitverse-calorie-profile';
const NUTRITION_LOG_KEY = 'fitverse-nutrition-log';

interface StoredProfile {
  name: string;
  email: string;
  experience: Theme;
}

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

function isTheme(value: unknown): value is Theme {
  return value === 'women' || value === 'men';
}

export const storageService = {
  getTheme(): Theme {
    const saved = safeGet(THEME_KEY);
    return saved === 'men' ? 'men' : 'women';
  },
  setTheme(theme: Theme): void {
    safeSet(THEME_KEY, theme);
  },
  getExperience(): Theme | null {
    const saved = safeGet(EXPERIENCE_KEY);
    return isTheme(saved) ? saved : null;
  },
  setExperience(experience: Theme): void {
    safeSet(EXPERIENCE_KEY, experience);
    safeSet(THEME_KEY, experience);
  },
  clearExperience(): void {
    safeRemove(EXPERIENCE_KEY);
  },
  getAuthSession(): UserSession | null {
    const raw = safeGet(AUTH_SESSION_KEY);
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw) as Partial<UserSession>;
      if (
        typeof parsed.id === 'string' &&
        typeof parsed.name === 'string' &&
        typeof parsed.email === 'string' &&
        isTheme(parsed.experience) &&
        typeof parsed.loggedInAt === 'string'
      ) {
        return parsed as UserSession;
      }
      return null;
    } catch {
      return null;
    }
  },
  setAuthSession(session: UserSession): void {
    safeSet(AUTH_SESSION_KEY, JSON.stringify(session));
    safeSet(EXPERIENCE_KEY, session.experience);
    safeSet(THEME_KEY, session.experience);
  },
  clearAuthSession(): void {
    safeRemove(AUTH_SESSION_KEY);
  },
  getUserProfile(email: string): StoredProfile | null {
    const raw = safeGet(USER_PROFILES_KEY);
    if (!raw) return null;
    try {
      const map = JSON.parse(raw) as Record<string, StoredProfile>;
      const profile = map[email.trim().toLowerCase()];
      if (profile && typeof profile.name === 'string' && isTheme(profile.experience)) {
        return profile;
      }
      return null;
    } catch {
      return null;
    }
  },
  saveUserProfile(profile: StoredProfile): void {
    const normalizedEmail = profile.email.trim().toLowerCase();
    const raw = safeGet(USER_PROFILES_KEY);
    let map: Record<string, StoredProfile> = {};
    if (raw) {
      try {
        map = JSON.parse(raw) as Record<string, StoredProfile>;
      } catch {
        map = {};
      }
    }
    map[normalizedEmail] = {
      name: profile.name.trim(),
      email: normalizedEmail,
      experience: profile.experience,
    };
    safeSet(USER_PROFILES_KEY, JSON.stringify(map));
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
  getCalorieProfile(): CalorieProfile | null {
    const raw = safeGet(CALORIE_PROFILE_KEY);
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw) as Partial<CalorieProfile>;
      if (
        (parsed.sex === 'female' || parsed.sex === 'male') &&
        typeof parsed.age === 'number' &&
        typeof parsed.weightKg === 'number' &&
        typeof parsed.heightCm === 'number' &&
        typeof parsed.activityLevel === 'string' &&
        typeof parsed.goal === 'string'
      ) {
        const heightM = Math.max(120, Math.min(230, parsed.heightCm)) / 100;
        const fallbackIdealBmi = parsed.sex === 'male' ? 22.5 : 21.5;
        const fallbackTarget = Math.round(fallbackIdealBmi * heightM * heightM * 10) / 10;
        return {
          ...parsed,
          targetWeightKg:
            typeof parsed.targetWeightKg === 'number' && parsed.targetWeightKg > 0
              ? parsed.targetWeightKg
              : fallbackTarget,
        } as CalorieProfile;
      }
      return null;
    } catch {
      return null;
    }
  },
  saveCalorieProfile(profile: CalorieProfile): void {
    safeSet(CALORIE_PROFILE_KEY, JSON.stringify(profile));
  },
  getNutritionLog(dateKey: string): LoggedFoodEntry[] {
    const raw = safeGet(NUTRITION_LOG_KEY);
    if (!raw) return [];
    try {
      const map = JSON.parse(raw) as Record<string, LoggedFoodEntry[]>;
      const dayEntries = map[dateKey];
      return Array.isArray(dayEntries) ? dayEntries : [];
    } catch {
      return [];
    }
  },
  saveNutritionLog(dateKey: string, entries: LoggedFoodEntry[]): void {
    const raw = safeGet(NUTRITION_LOG_KEY);
    let map: Record<string, LoggedFoodEntry[]> = {};
    if (raw) {
      try {
        map = JSON.parse(raw) as Record<string, LoggedFoodEntry[]>;
      } catch {
        map = {};
      }
    }
    map[dateKey] = entries;
    safeSet(NUTRITION_LOG_KEY, JSON.stringify(map));
  },
};
