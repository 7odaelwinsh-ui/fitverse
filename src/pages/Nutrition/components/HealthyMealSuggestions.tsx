import { useState } from 'react';
import { Check, Plus, Sparkles } from 'lucide-react';
import { nutritionGoalOptions } from '../../../data/foods';
import type { NutritionGoal, SuggestedMeal } from '../../../types/nutrition';

interface HealthyMealSuggestionsProps {
  meals: SuggestedMeal[];
  goal: NutritionGoal;
  remainingCalories: number;
  onLogMeal: (meal: SuggestedMeal) => void;
}

export function HealthyMealSuggestions({
  meals,
  goal,
  remainingCalories,
  onLogMeal,
}: HealthyMealSuggestionsProps) {
  const [justLoggedId, setJustLoggedId] = useState<string | null>(null);
  const goalLabel =
    nutritionGoalOptions.find((option) => option.value === goal)?.label ?? 'Balanced Plan';

  const handleLog = (meal: SuggestedMeal) => {
    onLogMeal(meal);
    setJustLoggedId(meal.id);
    window.setTimeout(() => {
      setJustLoggedId((current) => (current === meal.id ? null : current));
    }, 1800);
  };

  return (
    <section className="section-block meal-plan-section" aria-labelledby="meal-plan-heading">
      <div className="section-heading">
        <div>
          <span className="eyebrow">04 / PERSONALIZED DAILY MEAL PLAN</span>
          <h2 id="meal-plan-heading">Healthy meals shaped for {goalLabel.toLowerCase()}.</h2>
        </div>
        <span className="meal-budget-note">
          <Sparkles size={14} aria-hidden="true" />
          {remainingCalories > 0
            ? `${remainingCalories} kcal remaining today`
            : 'Daily target reached'}
        </span>
      </div>

      <div className="meal-suggestions-grid">
        {meals.map((meal) => {
          const isLogged = justLoggedId === meal.id;
          return (
            <article className="panel meal-suggestion-card" key={meal.id}>
              <div className="meal-card-top">
                <span className="eyebrow">{meal.slot.toUpperCase()}</span>
                {meal.fitsRemaining && (
                  <span className="meal-fits-pill">Fits remaining</span>
                )}
              </div>

              <h3>{meal.title}</h3>
              <p className="meal-portion">{meal.portion}</p>
              <p className="meal-reason">{meal.reason}</p>

              <div className="meal-macro-row">
                <strong>{meal.calories} kcal</strong>
                <span>
                  {meal.protein}g P · {meal.carbs}g C · {meal.fats}g F
                </span>
              </div>

              <button
                type="button"
                className={isLogged ? 'button button-small meal-log-btn is-logged' : 'button button-small meal-log-btn'}
                onClick={() => handleLog(meal)}
              >
                {isLogged ? (
                  <>
                    <Check size={14} aria-hidden="true" /> Logged to today
                  </>
                ) : (
                  <>
                    <Plus size={14} aria-hidden="true" /> Log This Meal
                  </>
                )}
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
