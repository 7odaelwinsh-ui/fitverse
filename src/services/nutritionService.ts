import { activityLevelOptions, foodDatabase } from '../data/foods';
import type {
  CalorieProfile,
  DailyCalorieStatus,
  FoodItem,
  LoggedFoodEntry,
  MacroTargets,
  MacroTotals,
  NutritionGoal,
  ParsedFoodMatch,
  SuggestedMeal,
} from '../types/nutrition';

const WORD_NUMBERS: Record<string, number> = {
  half: 0.5,
  quarter: 0.25,
  a: 1,
  an: 1,
  one: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
};

const STOPWORDS = new Set([
  'of',
  'with',
  'and',
  'the',
  'slice',
  'slices',
  'cup',
  'cups',
  'bowl',
  'bowls',
  'piece',
  'pieces',
  'serving',
  'servings',
  'scoop',
  'scoops',
  'tbsp',
  'tablespoon',
  'tablespoons',
  'handful',
  'can',
  'cans',
  'medium',
  'large',
  'small',
  'cooked',
  'raw',
]);

function roundOne(value: number): number {
  return Math.round(value * 10) / 10;
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function getTodayDateKey(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getHealthyWeightRange(
  heightCm: number,
  sex: 'female' | 'male',
  age = 26,
): {
  healthyMinKg: number;
  healthyMaxKg: number;
  recommendedTargetKg: number;
} {
  const safeHeightM = clamp(heightCm || 170, 120, 230) / 100;
  const safeAge = clamp(age || 26, 15, 90);
  const minBmi = safeAge >= 65 ? 20.0 : 18.5;
  const maxBmi = safeAge >= 65 ? 26.0 : 24.9;
  const idealBmi = safeAge >= 65 ? 23.0 : sex === 'male' ? 22.5 : 21.5;

  const healthyMinKg = roundOne(minBmi * safeHeightM * safeHeightM);
  const healthyMaxKg = roundOne(maxBmi * safeHeightM * safeHeightM);
  const recommendedTargetKg = roundOne(
    clamp(idealBmi * safeHeightM * safeHeightM, healthyMinKg, healthyMaxKg),
  );

  return { healthyMinKg, healthyMaxKg, recommendedTargetKg };
}

export function getDefaultCalorieProfile(sex: 'female' | 'male'): CalorieProfile {
  const weightKg = sex === 'female' ? 62 : 76;
  const heightCm = sex === 'female' ? 165 : 176;
  const { recommendedTargetKg } = getHealthyWeightRange(heightCm, sex, 26);

  return {
    sex,
    age: 26,
    weightKg,
    targetWeightKg: recommendedTargetKg,
    heightCm,
    activityLevel: 'moderate',
    goal: 'maintain',
  };
}

export function calculateMacroTargets(profile: CalorieProfile): MacroTargets {
  const safeAge = clamp(profile.age || 25, 15, 90);
  const safeWeight = clamp(profile.weightKg || 70, 35, 250);
  const safeHeight = clamp(profile.heightCm || 170, 120, 230);
  const heightM = safeHeight / 100;

  const { healthyMinKg, healthyMaxKg, recommendedTargetKg } = getHealthyWeightRange(
    safeHeight,
    profile.sex,
    safeAge,
  );

  const rawTargetWeight = Number(profile.targetWeightKg);
  const safeTargetWeight = clamp(
    Number.isFinite(rawTargetWeight) && rawTargetWeight > 0 ? rawTargetWeight : recommendedTargetKg,
    35,
    250,
  );

  const currentBmi = roundOne(safeWeight / (heightM * heightM));
  const weightPosition =
    safeWeight > healthyMaxKg ? 'above' : safeWeight < healthyMinKg ? 'below' : 'healthy';
  const weightDiffKg = roundOne(safeTargetWeight - safeWeight);

  // Anchor calculations to a healthy reference weight so excess weight never inflates daily calories or macros
  const clampedHealthyTarget = clamp(safeTargetWeight, healthyMinKg, healthyMaxKg);

  let referenceWeightKg: number;
  if (weightPosition === 'above') {
    referenceWeightKg = clampedHealthyTarget;
  } else if (weightPosition === 'below') {
    referenceWeightKg = Math.max(safeWeight, clampedHealthyTarget);
  } else if (profile.goal === 'fat_loss') {
    referenceWeightKg = Math.min(safeWeight, clampedHealthyTarget);
  } else if (profile.goal === 'muscle_gain') {
    referenceWeightKg = Math.max(safeWeight, clampedHealthyTarget);
  } else {
    referenceWeightKg = clampedHealthyTarget;
  }

  // Mifflin-St Jeor BMR anchored to reference weight
  const sexOffset = profile.sex === 'male' ? 5 : -161;
  const bmr = Math.round(10 * referenceWeightKg + 6.25 * safeHeight - 5 * safeAge + sexOffset);

  const activityFactor =
    activityLevelOptions.find((option) => option.value === profile.activityLevel)?.factor ?? 1.55;
  const tdee = Math.round(bmr * activityFactor);

  // Goal adjustment without unintended surplus when current weight is above healthy range
  let goalDelta = 0;
  if (profile.goal === 'fat_loss') {
    goalDelta = -450;
  } else if (profile.goal === 'muscle_gain') {
    if (weightPosition === 'above') {
      goalDelta = 0;
    } else if (weightPosition === 'below') {
      goalDelta = 350;
    } else {
      goalDelta = 280;
    }
  } else {
    // Maintain weight: stay at reference maintenance (mild -200 nudge if well above healthy range)
    goalDelta = weightPosition === 'above' ? -200 : 0;
  }

  const floorCalories = profile.sex === 'male' ? 1500 : 1200;
  const rawTargetCalories = Math.round(tdee + goalDelta);
  const floorApplied = rawTargetCalories < floorCalories;
  const targetCalories = Math.max(floorCalories, rawTargetCalories);

  // Anchor macro grams to reference weight and cap protein/fat share so carbs stay balanced
  const proteinMultiplier = profile.goal === 'maintain' ? 1.6 : 1.9;
  const fatMultiplier = profile.goal === 'fat_loss' ? 0.75 : profile.goal === 'muscle_gain' ? 0.85 : 0.8;

  const proteinG = Math.min(
    Math.round(referenceWeightKg * proteinMultiplier),
    Math.round((targetCalories * 0.38) / 4),
  );
  const fatsG = Math.min(
    Math.round(referenceWeightKg * fatMultiplier),
    Math.round((targetCalories * 0.32) / 9),
  );
  const remainingForCarbs = targetCalories - proteinG * 4 - fatsG * 9;
  const carbsG = Math.max(50, Math.round(remainingForCarbs / 4));

  let guidanceNote: string;
  if (safeTargetWeight < healthyMinKg) {
    guidanceNote = `Target (${safeTargetWeight} kg) is below the healthy range (${healthyMinKg}–${healthyMaxKg} kg). Calories remain anchored at ${healthyMinKg} kg for safety.`;
  } else if (safeTargetWeight > healthyMaxKg) {
    guidanceNote = `Target (${safeTargetWeight} kg) sits above standard BMI range (${healthyMinKg}–${healthyMaxKg} kg); calculations stay anchored to ${healthyMaxKg} kg to avoid excess surplus.`;
  } else if (weightPosition === 'above') {
    guidanceNote = `Current weight (${safeWeight} kg) is above your healthy range (${healthyMinKg}–${healthyMaxKg} kg). Targets are anchored to ${referenceWeightKg} kg rather than current weight.`;
  } else if (weightPosition === 'below') {
    guidanceNote = `Current weight (${safeWeight} kg) is below your healthy range (${healthyMinKg}–${healthyMaxKg} kg). Calories support a steady climb toward ${referenceWeightKg} kg.`;
  } else {
    guidanceNote = `Current and target weights align well with your healthy range (${healthyMinKg}–${healthyMaxKg} kg).`;
  }

  return {
    bmr,
    tdee,
    targetCalories,
    proteinG,
    carbsG,
    fatsG,
    healthyMinKg,
    healthyMaxKg,
    recommendedTargetKg,
    referenceWeightKg: roundOne(referenceWeightKg),
    currentBmi,
    weightDiffKg,
    weightPosition,
    floorApplied,
    floorCalories,
    guidanceNote,
  };
}

function extractQuantityAndQuery(rawInput: string): {
  quantity: number;
  isGramBased: boolean;
  grams?: number;
  searchQuery: string;
} {
  let working = rawInput.trim().toLowerCase();
  let quantity = 1;
  let isGramBased = false;
  let grams: number | undefined;

  // Match gram prefixes like "150g chicken", "200 g rice", "100grams oats"
  const gramMatch = working.match(/^(\d+(?:\.\d+)?)\s*(?:g|gr|gram|grams)\b\s*(.*)$/i);
  if (gramMatch) {
    grams = Math.max(1, Number(gramMatch[1]));
    isGramBased = true;
    working = gramMatch[2].trim();
  } else {
    // Match fraction prefix like "1/2 cup rice"
    const fractionMatch = working.match(/^(\d+)\s*\/\s*(\d+)\s+(.*)$/);
    if (fractionMatch && Number(fractionMatch[2]) > 0) {
      quantity = Number(fractionMatch[1]) / Number(fractionMatch[2]);
      working = fractionMatch[3].trim();
    } else {
      // Match numeric prefix like "2 slices of pizza"
      const numMatch = working.match(/^(\d+(?:\.\d+)?)\s+(.*)$/);
      if (numMatch) {
        quantity = Math.max(0.25, Number(numMatch[1]));
        working = numMatch[2].trim();
      } else {
        // Match word number prefix like "half banana" or "two eggs"
        const firstWord = working.split(/\s+/)[0];
        if (firstWord && firstWord in WORD_NUMBERS) {
          quantity = WORD_NUMBERS[firstWord];
          working = working.slice(firstWord.length).trim();
        }
      }
    }
  }

  const tokens = working
    .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
    .split(/\s+/)
    .filter((token) => token && !STOPWORDS.has(token));

  return {
    quantity,
    isGramBased,
    grams,
    searchQuery: tokens.join(' ').trim(),
  };
}

function scoreFoodMatch(food: FoodItem, query: string): number {
  if (!query) return 0;
  const haystacks = [food.name.toLowerCase(), ...(food.aliases ?? []).map((a) => a.toLowerCase())];

  for (const target of haystacks) {
    if (target === query) return 100;
  }
  for (const target of haystacks) {
    if (target.startsWith(query) || target.includes(query)) return 80;
  }

  const queryTokens = query.split(/\s+/).filter(Boolean);
  if (queryTokens.length === 0) return 0;

  const combined = haystacks.join(' ');
  const matchedCount = queryTokens.filter((token) => combined.includes(token)).length;
  if (matchedCount === 0) return 0;

  return Math.round((matchedCount / queryTokens.length) * 65);
}

export function searchFoodSuggestions(rawInput: string, limit = 6): FoodItem[] {
  const { searchQuery } = extractQuantityAndQuery(rawInput);
  const query = searchQuery || rawInput.trim().toLowerCase();
  if (!query) return foodDatabase.slice(0, limit);

  return foodDatabase
    .map((food) => ({ food, score: scoreFoodMatch(food, query) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((entry) => entry.food);
}

export function buildParsedMatch(
  food: FoodItem,
  quantity: number,
  isGramBased = false,
  grams?: number,
): ParsedFoodMatch {
  const multiplier =
    isGramBased && grams ? grams / Math.max(1, food.servingGrams) : Math.max(0.25, quantity);

  const servingSummary =
    isGramBased && grams
      ? `${grams}g`
      : multiplier === 1
        ? food.servingLabel
        : `${roundOne(multiplier)} × ${food.servingLabel}`;

  return {
    food,
    quantity: roundOne(multiplier),
    isGramBased,
    grams,
    servingSummary,
    calories: Math.round(food.calories * multiplier),
    protein: roundOne(food.protein * multiplier),
    carbs: roundOne(food.carbs * multiplier),
    fats: roundOne(food.fats * multiplier),
  };
}

export function parseFoodInput(rawInput: string): ParsedFoodMatch | null {
  const trimmed = rawInput.trim();
  if (!trimmed) return null;

  const { quantity, isGramBased, grams, searchQuery } = extractQuantityAndQuery(trimmed);
  const query = searchQuery || trimmed.toLowerCase();

  let bestFood: FoodItem | null = null;
  let bestScore = 0;

  for (const food of foodDatabase) {
    const score = scoreFoodMatch(food, query);
    if (score > bestScore) {
      bestScore = score;
      bestFood = food;
    }
  }

  if (!bestFood || bestScore < 30) return null;
  return buildParsedMatch(bestFood, quantity, isGramBased, grams);
}

export function createLogEntryFromMatch(match: ParsedFoodMatch): LoggedFoodEntry {
  return {
    id: `log_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    foodId: match.food.id,
    name: match.food.name,
    servingSummary: match.servingSummary,
    quantity: match.quantity,
    calories: match.calories,
    protein: match.protein,
    carbs: match.carbs,
    fats: match.fats,
    loggedAt: new Date().toISOString(),
  };
}

export function scaleLoggedEntry(entry: LoggedFoodEntry, nextQuantity: number): LoggedFoodEntry {
  const safeQty = Math.max(0.5, Math.min(20, roundOne(nextQuantity)));
  const ratio = safeQty / Math.max(0.1, entry.quantity);
  const baseFood = foodDatabase.find((item) => item.id === entry.foodId);

  const servingSummary = baseFood
    ? safeQty === 1
      ? baseFood.servingLabel
      : `${safeQty} × ${baseFood.servingLabel}`
    : `${safeQty}× serving`;

  return {
    ...entry,
    quantity: safeQty,
    servingSummary,
    calories: Math.round(entry.calories * ratio),
    protein: roundOne(entry.protein * ratio),
    carbs: roundOne(entry.carbs * ratio),
    fats: roundOne(entry.fats * ratio),
  };
}

export function sumMacroTotals(entries: LoggedFoodEntry[]): MacroTotals {
  return entries.reduce<MacroTotals>(
    (acc, entry) => ({
      calories: acc.calories + entry.calories,
      protein: roundOne(acc.protein + entry.protein),
      carbs: roundOne(acc.carbs + entry.carbs),
      fats: roundOne(acc.fats + entry.fats),
    }),
    { calories: 0, protein: 0, carbs: 0, fats: 0 },
  );
}

export function getDailyCalorieStatus(
  totals: MacroTotals,
  targets: MacroTargets,
): DailyCalorieStatus {
  if (totals.calories === 0) {
    return {
      label: 'Ready to log',
      detail: 'Add your first meal below to see live calorie and macro progress.',
      tone: 'neutral',
    };
  }

  const ratio = totals.calories / Math.max(1, targets.targetCalories);
  const proteinRatio = totals.protein / Math.max(1, targets.proteinG);

  if (totals.calories > targets.targetCalories + 150) {
    return {
      label: 'Calorie Surplus',
      detail: `You are ${totals.calories - targets.targetCalories} kcal above today's target.`,
      tone: 'surplus',
    };
  }

  if (ratio >= 0.9) {
    return {
      label: 'Approaching Limit',
      detail: `${Math.max(0, targets.targetCalories - totals.calories)} kcal remaining for today.`,
      tone: 'approaching',
    };
  }

  if (proteinRatio >= 0.75) {
    return {
      label: 'High Protein · On Track',
      detail: `Strong protein intake (${totals.protein}g / ${targets.proteinG}g) with steady calories.`,
      tone: 'high_protein',
    };
  }

  return {
    label: 'On Track',
    detail: `${targets.targetCalories - totals.calories} kcal remaining within your daily target.`,
    tone: 'on_track',
  };
}

interface MealBlueprint {
  id: string;
  slot: SuggestedMeal['slot'];
  title: string;
  basePortion: string;
  baseCalories: number;
  baseProtein: number;
  baseCarbs: number;
  baseFats: number;
  reason: string;
}

const MEAL_BLUEPRINTS: Record<NutritionGoal, MealBlueprint[]> = {
  fat_loss: [
    {
      id: 'fl-breakfast',
      slot: 'Breakfast',
      title: 'Boiled Eggs, Whole Wheat Toast & Banana',
      basePortion: '2 eggs + 1 toast slice + 1 banana',
      baseCalories: 336,
      baseProtein: 17.5,
      baseCarbs: 42,
      baseFats: 12,
      reason: 'High-satiety morning protein and fiber to manage hunger.',
    },
    {
      id: 'fl-lunch',
      slot: 'Lunch',
      title: 'Grilled Chicken Breast & White Rice Bowl',
      basePortion: '180g chicken breast + 1 cup rice',
      baseCalories: 502,
      baseProtein: 60,
      baseCarbs: 44.5,
      baseFats: 7,
      reason: 'Lean protein protects muscle mass during a calorie deficit.',
    },
    {
      id: 'fl-dinner',
      slot: 'Dinner',
      title: 'Areesh Cheese & Ful Medames Plate',
      basePortion: '150g areesh + 1 bowl ful medames',
      baseCalories: 382,
      baseProtein: 29.5,
      baseCarbs: 35,
      baseFats: 13,
      reason: 'Slow-digesting casein protein and fiber for evening fullness.',
    },
    {
      id: 'fl-snack',
      slot: 'Healthy Snack',
      title: 'Greek Yogurt & Raw Almonds',
      basePortion: '1 cup yogurt + 1/2 handful almonds',
      baseCalories: 182,
      baseProtein: 20,
      baseCarbs: 9,
      baseFats: 7.8,
      reason: 'Light, protein-dense snack under 200 kcal.',
    },
  ],
  maintain: [
    {
      id: 'mn-breakfast',
      slot: 'Breakfast',
      title: 'Rolled Oats, Whey & Banana Bowl',
      basePortion: '1/2 cup oats + 1 scoop whey + 1 banana',
      baseCalories: 377,
      baseProtein: 30.7,
      baseCarbs: 57,
      baseFats: 4.7,
      reason: 'Balanced complex carbs and fast protein for steady energy.',
    },
    {
      id: 'mn-lunch',
      slot: 'Lunch',
      title: 'Grilled Shish Tawook & Brown Rice',
      basePortion: '180g shish tawook + 1 cup brown rice',
      baseCalories: 511,
      baseProtein: 42,
      baseCarbs: 50,
      baseFats: 15.3,
      reason: 'Sustained midday energy with balanced macros.',
    },
    {
      id: 'mn-dinner',
      slot: 'Dinner',
      title: 'Baked Salmon & Sweet Potato',
      basePortion: '150g salmon + 1 medium sweet potato',
      baseCalories: 447,
      baseProtein: 36,
      baseCarbs: 31,
      baseFats: 19.2,
      reason: 'Omega-3 rich recovery dinner with micronutrients.',
    },
    {
      id: 'mn-snack',
      slot: 'Healthy Snack',
      title: 'Apple with Peanut Butter',
      basePortion: '1 apple + 1.5 tbsp peanut butter',
      baseCalories: 238,
      baseProtein: 6.5,
      baseCarbs: 30,
      baseFats: 12.3,
      reason: 'Convenient whole-food snack combining fiber and healthy fats.',
    },
  ],
  muscle_gain: [
    {
      id: 'mg-breakfast',
      slot: 'Breakfast',
      title: 'Power Oats, Whey, Peanut Butter & Banana',
      basePortion: '1 cup oats + 1 scoop whey + 1 tbsp PB + 1 banana',
      baseCalories: 624,
      baseProtein: 40,
      baseCarbs: 87,
      baseFats: 15.5,
      reason: 'Calorie-dense breakfast fueling strength sessions.',
    },
    {
      id: 'mg-lunch',
      slot: 'Lunch',
      title: 'Grilled Chicken, White Rice & Olive Oil',
      basePortion: '200g chicken + 1.5 cups rice + 1 tbsp olive oil',
      baseCalories: 756,
      baseProtein: 68.5,
      baseCarbs: 66.8,
      baseFats: 21.3,
      reason: 'High-protein, glycogen-restoring training meal.',
    },
    {
      id: 'mg-dinner',
      slot: 'Dinner',
      title: 'Grilled Beef Kofta, Baladi Bread & Ful',
      basePortion: '150g kofta + 1 baladi loaf + 1/2 bowl ful',
      baseCalories: 682,
      baseProtein: 40.7,
      baseCarbs: 62,
      baseFats: 29.8,
      reason: 'Hearty Egyptian staple dinner supporting lean surplus.',
    },
    {
      id: 'mg-snack',
      slot: 'Healthy Snack',
      title: 'Greek Yogurt, Dates & Almonds',
      basePortion: '1 cup yogurt + 3 dates + 1 handful almonds',
      baseCalories: 330,
      baseProtein: 23.5,
      baseCarbs: 30,
      baseFats: 15,
      reason: 'Easy surplus calories with quality protein and minerals.',
    },
  ],
};

export function generateHealthyMealPlan(
  targets: MacroTargets,
  goal: NutritionGoal,
  remainingCalories: number,
): SuggestedMeal[] {
  const templates = MEAL_BLUEPRINTS[goal];
  const baseTotal = templates.reduce((sum, item) => sum + item.baseCalories, 0);
  const rawScale = targets.targetCalories / Math.max(1, baseTotal);
  const scale = Math.max(0.75, Math.min(1.35, rawScale));

  return templates.map((meal) => {
    const calories = Math.round(meal.baseCalories * scale);
    return {
      id: meal.id,
      slot: meal.slot,
      title: meal.title,
      portion: scale >= 1.15 ? `${meal.basePortion} (larger portion)` : scale <= 0.88 ? `${meal.basePortion} (lighter portion)` : meal.basePortion,
      calories,
      protein: roundOne(meal.baseProtein * scale),
      carbs: roundOne(meal.baseCarbs * scale),
      fats: roundOne(meal.baseFats * scale),
      reason: meal.reason,
      fitsRemaining: remainingCalories <= 0 ? false : calories <= remainingCalories + 60,
    };
  });
}
