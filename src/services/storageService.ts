import type {
  EnergyLevel,
  RecoveryCheckIn,
  SavedPlan,
  TrainingGoal,
  TrainingLevel,
  UserSession,
  Weekday,
  WorkoutSession,
} from '../types';
import type { CalorieProfile, LoggedFoodEntry } from '../types/nutrition';
import type { ColorMode, Theme } from '../types/theme';

const THEME_KEY = 'fitverse-theme';
const COLOR_MODE_KEY = 'fitverse-color-mode';
const EXPERIENCE_KEY = 'fitverse-experience';
const AUTH_SESSION_KEY = 'fitverse-auth-session';
const WORKOUT_SEARCH_KEY = 'fitverse-workout-search';
const ACCOUNTS_KEY = 'fitverse-accounts-v1';
const USER_DATA_PREFIX = 'fitverse-user';

export interface StoredAccount {
  id: string;
  name: string;
  email: string;
  experience: Theme;
  passwordSalt: string;
  passwordHash: string;
  createdAt: string;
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

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

function isTheme(value: unknown): value is Theme {
  return value === 'women' || value === 'men';
}

function isColorMode(value: unknown): value is ColorMode {
  return value === 'light' || value === 'dark';
}

function isTrainingLevel(value: unknown): value is TrainingLevel {
  return value === 'Beginner' || value === 'Intermediate' || value === 'Advanced';
}

function isTrainingGoal(value: unknown): value is TrainingGoal {
  return (
    value === 'Build strength' ||
    value === 'Move with ease' ||
    value === 'Feel more energized' ||
    value === 'Build a steady routine'
  );
}

function isWeekday(value: unknown): value is Weekday {
  return (
    value === 'Mon' ||
    value === 'Tue' ||
    value === 'Wed' ||
    value === 'Thu' ||
    value === 'Fri' ||
    value === 'Sat' ||
    value === 'Sun'
  );
}

function isEnergyLevel(value: unknown): value is EnergyLevel {
  return value === 'Low' || value === 'Steady' || value === 'High';
}

function readAccounts(): Record<string, StoredAccount> {
  const raw = safeGet(ACCOUNTS_KEY);
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw) as Record<string, StoredAccount>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeAccounts(accounts: Record<string, StoredAccount>): void {
  safeSet(ACCOUNTS_KEY, JSON.stringify(accounts));
}

function getAccountByEmail(email: string): StoredAccount | null {
  const normalizedEmail = normalizeEmail(email);
  if (!normalizedEmail) return null;
  const account = readAccounts()[normalizedEmail];
  if (
    !account ||
    typeof account.id !== 'string' ||
    typeof account.name !== 'string' ||
    typeof account.email !== 'string' ||
    !isTheme(account.experience) ||
    typeof account.passwordSalt !== 'string' ||
    typeof account.passwordHash !== 'string'
  ) {
    return null;
  }
  return account;
}

function userKey(email: string, section: string): string {
  return `${USER_DATA_PREFIX}:${normalizeEmail(email)}:${section}`;
}

function readUserValue<T>(email: string, section: string, fallback: T): T {
  if (!normalizeEmail(email)) return fallback;
  const raw = safeGet(userKey(email, section));
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeUserValue(email: string, section: string, value: unknown): void {
  if (!normalizeEmail(email)) return;
  safeSet(userKey(email, section), JSON.stringify(value));
}

function isWorkoutSession(value: unknown): value is WorkoutSession {
  if (!value || typeof value !== 'object') return false;
  const session = value as Partial<WorkoutSession>;
  return (
    typeof session.id === 'string' &&
    typeof session.date === 'string' &&
    typeof session.name === 'string' &&
    typeof session.durationMin === 'number' &&
    session.durationMin > 0 &&
    (session.source === 'plan' || session.source === 'workout' || session.source === 'manual')
  );
}

function readSessions(email: string): WorkoutSession[] {
  const raw = readUserValue<unknown>(email, 'sessions', []);
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(isWorkoutSession)
    .map((session) => ({
      ...session,
      focus: typeof session.focus === 'string' ? session.focus : '',
      notes: typeof session.notes === 'string' ? session.notes : '',
      createdAt:
        typeof session.createdAt === 'string' ? session.createdAt : new Date().toISOString(),
    }))
    .sort(
      (left, right) =>
        right.date.localeCompare(left.date) || right.createdAt.localeCompare(left.createdAt),
    );
}

function writeSessions(email: string, sessions: WorkoutSession[]): void {
  writeUserValue(email, 'sessions', sessions);
}

function readRecoveryMap(email: string): Record<string, RecoveryCheckIn> {
  const raw = readUserValue<unknown>(email, 'recovery', {});
  if (!raw || typeof raw !== 'object') return {};
  return raw as Record<string, RecoveryCheckIn>;
}

function isLoggedFoodEntry(value: unknown): value is LoggedFoodEntry {
  if (!value || typeof value !== 'object') return false;
  const entry = value as Partial<LoggedFoodEntry>;
  return (
    typeof entry.id === 'string' &&
    typeof entry.name === 'string' &&
    typeof entry.calories === 'number' &&
    typeof entry.protein === 'number' &&
    typeof entry.carbs === 'number' &&
    typeof entry.fats === 'number'
  );
}

export const storageService = {
  getTheme(): Theme {
    const saved = safeGet(THEME_KEY);
    return saved === 'men' ? 'men' : 'women';
  },
  setTheme(theme: Theme): void {
    safeSet(THEME_KEY, theme);
  },
  getColorMode(): ColorMode | null {
    const saved = safeGet(COLOR_MODE_KEY);
    return isColorMode(saved) ? saved : null;
  },
  setColorMode(mode: ColorMode): void {
    safeSet(COLOR_MODE_KEY, mode);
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
  getAccount(email: string): StoredAccount | null {
    return getAccountByEmail(email);
  },
  saveAccount(account: StoredAccount): void {
    const accounts = readAccounts();
    accounts[normalizeEmail(account.email)] = account;
    writeAccounts(accounts);
  },
  updateAccountPassword(email: string, passwordSalt: string, passwordHash: string): boolean {
    const accounts = readAccounts();
    const key = normalizeEmail(email);
    const account = accounts[key];
    if (!account) return false;
    accounts[key] = { ...account, passwordSalt, passwordHash };
    writeAccounts(accounts);
    return true;
  },
  updateAccountExperience(email: string, experience: Theme): void {
    const accounts = readAccounts();
    const key = normalizeEmail(email);
    const account = accounts[key];
    if (!account) return;
    accounts[key] = { ...account, experience };
    writeAccounts(accounts);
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
        typeof parsed.loggedInAt === 'string' &&
        getAccountByEmail(parsed.email)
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
  getPlan(email: string): SavedPlan | null {
    const plan = readUserValue<SavedPlan | null>(email, 'plan', null);
    if (
      !plan ||
      typeof plan !== 'object' ||
      !isTrainingLevel(plan.level) ||
      !isTrainingGoal(plan.goal) ||
      !Array.isArray(plan.days) ||
      !Array.isArray(plan.equipment)
    ) {
      return null;
    }
    return {
      level: plan.level,
      goal: plan.goal,
      days: plan.days.filter(isWeekday),
      equipment: plan.equipment.filter((item): item is string => typeof item === 'string'),
      updatedAt:
        typeof plan.updatedAt === 'string' ? plan.updatedAt : new Date().toISOString(),
    };
  },
  savePlan(email: string, plan: SavedPlan): void {
    writeUserValue(email, 'plan', plan);
  },
  getSessions(email: string): WorkoutSession[] {
    return readSessions(email);
  },
  addSession(email: string, session: WorkoutSession): WorkoutSession[] {
    const next = [session, ...readSessions(email)].sort(
      (left, right) =>
        right.date.localeCompare(left.date) || right.createdAt.localeCompare(left.createdAt),
    );
    writeSessions(email, next);
    return next;
  },
  deleteSession(email: string, sessionId: string): WorkoutSession[] {
    const next = readSessions(email).filter((session) => session.id !== sessionId);
    writeSessions(email, next);
    return next;
  },
  getRecoveryCheckIn(email: string, dateKey: string): RecoveryCheckIn | null {
    const value = readRecoveryMap(email)[dateKey];
    if (
      !value ||
      typeof value !== 'object' ||
      typeof value.date !== 'string' ||
      !isEnergyLevel(value.energy) ||
      typeof value.createdAt !== 'string'
    ) {
      return null;
    }
    return value;
  },
  saveRecoveryCheckIn(email: string, checkIn: RecoveryCheckIn): void {
    const map = readRecoveryMap(email);
    map[checkIn.date] = checkIn;
    writeUserValue(email, 'recovery', map);
  },
  getWeeklyGoal(email: string): number {
    const value = readUserValue<unknown>(email, 'weekly-goal', 4);
    return typeof value === 'number' && value >= 1 && value <= 7 ? Math.round(value) : 4;
  },
  setWeeklyGoal(email: string, goal: number): void {
    writeUserValue(email, 'weekly-goal', Math.max(1, Math.min(7, Math.round(goal))));
  },
  getCalorieProfile(email: string): CalorieProfile | null {
    const parsed = readUserValue<Partial<CalorieProfile> | null>(
      email,
      'calorie-profile',
      null,
    );
    if (!parsed) return null;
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
  },
  saveCalorieProfile(email: string, profile: CalorieProfile): void {
    writeUserValue(email, 'calorie-profile', profile);
  },
  getNutritionLog(email: string, dateKey: string): LoggedFoodEntry[] {
    const map = readUserValue<unknown>(email, 'nutrition-log', {});
    if (!map || typeof map !== 'object') return [];
    const dayEntries = (map as Record<string, unknown>)[dateKey];
    return Array.isArray(dayEntries) ? dayEntries.filter(isLoggedFoodEntry) : [];
  },
  saveNutritionLog(email: string, dateKey: string, entries: LoggedFoodEntry[]): void {
    const map = readUserValue<Record<string, LoggedFoodEntry[]>>(email, 'nutrition-log', {});
    map[dateKey] = entries;
    writeUserValue(email, 'nutrition-log', map);
  },
};
