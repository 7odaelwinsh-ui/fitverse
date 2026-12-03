export interface NavLinkItem {
  to: string;
  label: string;
}

export interface NutritionArticleData {
  id: string;
  label: string;
  title: string;
  desc: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export type TrainingLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type TrainingGoal =
  | 'Build strength'
  | 'Move with ease'
  | 'Feel more energized'
  | 'Build a steady routine';

export type Weekday = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';

export interface PlannedDay {
  day: Weekday;
  active: boolean;
  sessionName: string;
  detail: string;
}

export type SessionSource = 'plan' | 'workout' | 'manual';

export interface WorkoutSession {
  id: string;
  date: string;
  name: string;
  focus: string;
  durationMin: number;
  source: SessionSource;
  exerciseId?: string;
  notes: string;
  createdAt: string;
}

export interface SavedPlan {
  level: TrainingLevel;
  goal: TrainingGoal;
  days: Weekday[];
  equipment: string[];
  updatedAt: string;
}

export type EnergyLevel = 'Low' | 'Steady' | 'High';

export interface RecoveryCheckIn {
  date: string;
  energy: EnergyLevel;
  createdAt: string;
}

export type AuthMode = 'login' | 'signup' | 'forgot';

export type { LoginPayload, ResetPasswordPayload, SignupPayload, UserSession } from './auth';
export type {
  ActivityLevel,
  BiologicalSex,
  CalorieProfile,
  CalorieStatusTone,
  DailyCalorieStatus,
  FoodCategory,
  FoodItem,
  LoggedFoodEntry,
  MacroTargets,
  MacroTotals,
  MealSlot,
  NutritionGoal,
  ParsedFoodMatch,
  SuggestedMeal,
  WeightRangePosition,
} from './nutrition';
export type { Theme } from './theme';
