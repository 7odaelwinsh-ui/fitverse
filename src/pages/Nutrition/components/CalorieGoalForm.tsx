import { Calculator, ChevronDown, Flame, Info, RotateCcw, Scale, Target } from 'lucide-react';
import { activityLevelOptions, nutritionGoalOptions } from '../../../data/foods';
import type {
  ActivityLevel,
  CalorieProfile,
  MacroTargets,
  NutritionGoal,
} from '../../../types/nutrition';

interface CalorieGoalFormProps {
  profile: CalorieProfile;
  targets: MacroTargets;
  experienceLabel: 'Women' | 'Men';
  onChange: (nextProfile: CalorieProfile) => void;
  onReset: () => void;
}

export function CalorieGoalForm({
  profile,
  targets,
  experienceLabel,
  onChange,
  onReset,
}: CalorieGoalFormProps) {
  const updateField = <K extends keyof CalorieProfile>(key: K, value: CalorieProfile[K]) => {
    onChange({ ...profile, [key]: value });
  };

  const diffAbs = Math.abs(targets.weightDiffKg);
  const diffLabel =
    diffAbs < 0.2
      ? 'At target weight'
      : targets.weightDiffKg < 0
        ? `-${diffAbs} kg to lose`
        : `+${diffAbs} kg to gain`;

  const positionLabel =
    targets.weightPosition === 'above'
      ? 'Above healthy range'
      : targets.weightPosition === 'below'
        ? 'Below healthy range'
        : 'Within healthy range';

  const showSuggestedBtn = Math.abs(profile.targetWeightKg - targets.recommendedTargetKg) >= 0.2;

  return (
    <section className="panel calc-profile-panel" aria-labelledby="calc-profile-heading">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">01 / YOUR PROFILE &amp; TARGETS</span>
          <h2 id="calc-profile-heading">Calorie &amp; macro calculator.</h2>
        </div>
        <div className="calc-heading-actions">
          <span className="calc-experience-pill">
            <span className="status-dot" aria-hidden="true" />
            {experienceLabel} formula
          </span>
          <button
            type="button"
            className="calc-reset-btn"
            onClick={onReset}
            title="Reset to defaults"
          >
            <RotateCcw size={14} />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div className="calc-form-grid calc-form-grid-2col">
        <label className="calc-field" htmlFor="calc-age">
          <span className="calc-field-label">Age (years)</span>
          <input
            id="calc-age"
            type="number"
            min={15}
            max={90}
            value={profile.age}
            onChange={(event) => updateField('age', Number(event.target.value) || 0)}
          />
        </label>

        <label className="calc-field" htmlFor="calc-height">
          <span className="calc-field-label">Height (cm)</span>
          <input
            id="calc-height"
            type="number"
            min={120}
            max={230}
            value={profile.heightCm}
            onChange={(event) => updateField('heightCm', Number(event.target.value) || 0)}
          />
        </label>

        <label className="calc-field" htmlFor="calc-weight">
          <span className="calc-field-label">Current weight (kg)</span>
          <input
            id="calc-weight"
            type="number"
            min={35}
            max={250}
            step={0.5}
            value={profile.weightKg}
            onChange={(event) => updateField('weightKg', Number(event.target.value) || 0)}
          />
        </label>

        <label className="calc-field" htmlFor="calc-target-weight">
          <span className="calc-field-label">Target weight (kg)</span>
          <input
            id="calc-target-weight"
            type="number"
            min={35}
            max={250}
            step={0.5}
            value={profile.targetWeightKg}
            onChange={(event) => updateField('targetWeightKg', Number(event.target.value) || 0)}
          />
        </label>

        <label className="calc-field calc-select-wrap" htmlFor="calc-activity">
          <span className="calc-field-label">Activity level</span>
          <select
            id="calc-activity"
            value={profile.activityLevel}
            onChange={(event) =>
              updateField('activityLevel', event.target.value as ActivityLevel)
            }
          >
            {activityLevelOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label} — {option.hint}
              </option>
            ))}
          </select>
          <ChevronDown size={16} aria-hidden="true" />
        </label>

        <div className="calc-field calc-field-full">
          <span className="calc-field-label">Fitness goal</span>
          <div className="calc-goal-grid" role="group" aria-label="Fitness goal">
            {nutritionGoalOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                className={
                  profile.goal === option.value ? 'calc-goal-card is-active' : 'calc-goal-card'
                }
                aria-pressed={profile.goal === option.value}
                onClick={() => updateField('goal', option.value as NutritionGoal)}
              >
                <strong>{option.label}</strong>
                <span>{option.deltaLabel}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="calc-weight-context" aria-label="Healthy weight reference">
        <div className="calc-weight-context-grid">
          <div className="calc-weight-stat">
            <span>
              <Scale size={13} aria-hidden="true" /> Healthy weight range
            </span>
            <strong>
              {targets.healthyMinKg} – {targets.healthyMaxKg} kg
            </strong>
          </div>
          <div className="calc-weight-stat">
            <span>
              <Target size={13} aria-hidden="true" /> Weight difference
            </span>
            <strong>{diffLabel}</strong>
          </div>
          <div className="calc-weight-stat">
            <span>BMI {targets.currentBmi}</span>
            <strong>{positionLabel}</strong>
          </div>
        </div>

        <div className="calc-guidance-row">
          <p className="calc-guidance-note">
            <Info size={14} aria-hidden="true" />
            <span>{targets.guidanceNote}</span>
          </p>
          {showSuggestedBtn && (
            <button
              type="button"
              className="calc-suggest-btn"
              onClick={() => updateField('targetWeightKg', targets.recommendedTargetKg)}
            >
              Use suggested ({targets.recommendedTargetKg} kg)
            </button>
          )}
        </div>
      </div>

      <div className="calc-targets-strip" aria-label="Calculated daily targets">
        <div className="calc-metric">
          <span className="calc-metric-label">
            <Calculator size={13} aria-hidden="true" /> BMR ({targets.referenceWeightKg} kg)
          </span>
          <strong>{targets.bmr} kcal</strong>
        </div>
        <div className="calc-metric">
          <span className="calc-metric-label">
            <Flame size={13} aria-hidden="true" /> Reference TDEE
          </span>
          <strong>{targets.tdee} kcal</strong>
        </div>
        <div className="calc-metric calc-metric-highlight">
          <span className="calc-metric-label">Daily Target</span>
          <strong>{targets.targetCalories} kcal</strong>
        </div>
      </div>

      {targets.floorApplied && (
        <p className="calc-floor-note" role="status">
          Anchored to the safe minimum daily floor ({targets.floorCalories} kcal). Avoid lower
          intakes without clinician guidance.
        </p>
      )}

      <div className="calc-macro-targets">
        <span>
          Protein target: <b>{targets.proteinG}g</b>
        </span>
        <span>
          Carbs target: <b>{targets.carbsG}g</b>
        </span>
        <span>
          Fats target: <b>{targets.fatsG}g</b>
        </span>
      </div>
    </section>
  );
}
