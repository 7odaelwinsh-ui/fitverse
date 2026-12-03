import { useEffect, useMemo, useState } from 'react';
import { Sun } from 'lucide-react';
import { PageIntro } from '../../components/shared/PageIntro/PageIntro';
import { InfoNotice } from '../../components/shared/InfoNotice/InfoNotice';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import {
  calculateMacroTargets,
  createLogEntryFromMatch,
  generateHealthyMealPlan,
  getDefaultCalorieProfile,
  getTodayDateKey,
  scaleLoggedEntry,
  sumMacroTotals,
} from '../../services/nutritionService';
import { storageService } from '../../services/storageService';
import type {
  BiologicalSex,
  CalorieProfile,
  LoggedFoodEntry,
  ParsedFoodMatch,
  SuggestedMeal,
} from '../../types/nutrition';
import { CalorieGoalForm } from './components/CalorieGoalForm';
import { DailyCalorieSummary } from './components/DailyCalorieSummary';
import { FoodLoggerInput } from './components/FoodLoggerInput';
import { HealthNotes } from './components/HealthNotes';
import { HealthyMealSuggestions } from './components/HealthyMealSuggestions';
import { NutrientTiles } from './components/NutrientTiles';
import { NutritionFaq } from './components/NutritionFaq';
import { NutritionHero } from './components/NutritionHero';
import { RecoveryFoundations } from './components/RecoveryFoundations';
import './Nutrition.css';
import './NutritionCalculator.css';

export function Nutrition() {
  const { theme } = useTheme();
  const { user } = useAuth();
  const email = user?.email ?? '';
  const themeSex: BiologicalSex = theme === 'women' ? 'female' : 'male';
  const todayKey = getTodayDateKey();

  const [hasCustomProfile, setHasCustomProfile] = useState<boolean>(() =>
    Boolean(storageService.getCalorieProfile(email)),
  );
  const [profile, setProfile] = useState<CalorieProfile>(
    () => storageService.getCalorieProfile(email) ?? getDefaultCalorieProfile(themeSex),
  );
  const [entries, setEntries] = useState<LoggedFoodEntry[]>(() =>
    storageService.getNutritionLog(email, todayKey),
  );

  // Always derive biological sex from the active Women/Men experience
  const effectiveProfile = useMemo<CalorieProfile>(
    () => ({ ...profile, sex: themeSex }),
    [profile, themeSex],
  );

  // Keep default measurements synced with active Women/Men theme until user customizes profile
  useEffect(() => {
    if (!hasCustomProfile) {
      setProfile(getDefaultCalorieProfile(themeSex));
    }
  }, [hasCustomProfile, themeSex]);

  const targets = useMemo(() => calculateMacroTargets(effectiveProfile), [effectiveProfile]);
  const totals = useMemo(() => sumMacroTotals(entries), [entries]);
  const remainingCalories = targets.targetCalories - totals.calories;
  const suggestedMeals = useMemo(
    () => generateHealthyMealPlan(targets, effectiveProfile.goal, remainingCalories),
    [targets, effectiveProfile.goal, remainingCalories],
  );

  const handleProfileChange = (nextProfile: CalorieProfile) => {
    const normalized = { ...nextProfile, sex: themeSex };
    setHasCustomProfile(true);
    setProfile(normalized);
    storageService.saveCalorieProfile(email, normalized);
  };

  const handleResetProfile = () => {
    const defaults = getDefaultCalorieProfile(themeSex);
    setHasCustomProfile(false);
    setProfile(defaults);
    storageService.saveCalorieProfile(email, defaults);
  };

  const persistEntries = (nextEntries: LoggedFoodEntry[]) => {
    setEntries(nextEntries);
    storageService.saveNutritionLog(email, todayKey, nextEntries);
  };

  const handleLogMatch = (match: ParsedFoodMatch) => {
    persistEntries([createLogEntryFromMatch(match), ...entries]);
  };

  const handleLogSuggestedMeal = (meal: SuggestedMeal) => {
    const entry: LoggedFoodEntry = {
      id: `meal_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      foodId: meal.id,
      name: meal.title,
      servingSummary: meal.portion,
      quantity: 1,
      calories: meal.calories,
      protein: meal.protein,
      carbs: meal.carbs,
      fats: meal.fats,
      loggedAt: new Date().toISOString(),
    };
    persistEntries([entry, ...entries]);
  };

  const handleUpdateQuantity = (id: string, nextQuantity: number) => {
    persistEntries(
      entries.map((entry) => (entry.id === id ? scaleLoggedEntry(entry, nextQuantity) : entry)),
    );
  };

  const handleRemoveEntry = (id: string) => {
    persistEntries(entries.filter((entry) => entry.id !== id));
  };

  const handleClearDay = () => {
    persistEntries([]);
  };

  return (
    <div className="page-wrap">
      <PageIntro
        kicker="HEALTH, WITHOUT THE NOISE"
        title={
          <>
            Nourish the whole
            <br />
            <em>picture.</em>
          </>
        }
        text="Calculate your daily energy target, log everyday or Egyptian &amp; fitness meals in plain language, and explore evidence-led nutrition guidance."
        aside={
          <div className="nutrition-orbit">
            <Sun size={22} />
            <span>
              CARE
              <br />
              OVER RULES
            </span>
          </div>
        }
      />

      <InfoNotice text="Calculator estimates use the Mifflin-St Jeor equation and general nutrition references. Your profile and daily log are saved to this account on this device. Not individualized medical or dietetic advice." />

      <section className="nutrition-calc-shell" aria-label="Smart Calorie and Nutrition Calculator">
        <div className="nutrition-calc-top">
          <CalorieGoalForm
            profile={effectiveProfile}
            targets={targets}
            experienceLabel={theme === 'women' ? 'Women' : 'Men'}
            onChange={handleProfileChange}
            onReset={handleResetProfile}
          />
          <DailyCalorieSummary
            totals={totals}
            targets={targets}
            entryCount={entries.length}
          />
        </div>

        <FoodLoggerInput
          entries={entries}
          onLogMatch={handleLogMatch}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveEntry={handleRemoveEntry}
          onClearDay={handleClearDay}
        />

        <HealthyMealSuggestions
          meals={suggestedMeals}
          goal={profile.goal}
          remainingCalories={remainingCalories}
          onLogMeal={handleLogSuggestedMeal}
        />
      </section>

      <NutritionHero />
      <NutrientTiles />
      <RecoveryFoundations />
      <HealthNotes />
      <NutritionFaq />
    </div>
  );
}
