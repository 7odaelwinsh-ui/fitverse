export type BiologicalSex = 'female' | 'male';

export type ActivityLevel = 'sedentary' | 'light' | 'moderate' | 'very_active' | 'athlete';

export type NutritionGoal = 'fat_loss' | 'maintain' | 'muscle_gain';

export interface CalorieProfile {
  sex: BiologicalSex;
  age: number;
  weightKg: number;
  targetWeightKg: number;
  heightCm: number;
  activityLevel: ActivityLevel;
  goal: NutritionGoal;
}

export type WeightRangePosition = 'below' | 'healthy' | 'above';

export interface MacroTargets {
  bmr: number;
  tdee: number;
  targetCalories: number;
  proteinG: number;
  carbsG: number;
  fatsG: number;
  healthyMinKg: number;
  healthyMaxKg: number;
  recommendedTargetKg: number;
  referenceWeightKg: number;
  currentBmi: number;
  weightDiffKg: number;
  weightPosition: WeightRangePosition;
  floorApplied: boolean;
  floorCalories: number;
  guidanceNote: string;
}

export type FoodCategory =
  | 'Fitness & Protein'
  | 'Everyday Staples'
  | 'Egyptian & Middle Eastern'
  | 'Fast Food'
  | 'Snacks & Fruit';

export interface FoodItem {
  id: string;
  name: string;
  aliases?: string[];
  category: FoodCategory;
  servingLabel: string;
  servingGrams: number;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}

export interface ParsedFoodMatch {
  food: FoodItem;
  quantity: number;
  isGramBased: boolean;
  grams?: number;
  servingSummary: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}

export interface LoggedFoodEntry {
  id: string;
  foodId: string;
  name: string;
  servingSummary: string;
  quantity: number;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  loggedAt: string;
}

export interface MacroTotals {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}

export type CalorieStatusTone = 'neutral' | 'on_track' | 'high_protein' | 'approaching' | 'surplus';

export interface DailyCalorieStatus {
  label: string;
  detail: string;
  tone: CalorieStatusTone;
}

export type MealSlot = 'Breakfast' | 'Lunch' | 'Dinner' | 'Healthy Snack';

export interface SuggestedMeal {
  id: string;
  slot: MealSlot;
  title: string;
  portion: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  reason: string;
  fitsRemaining: boolean;
}
