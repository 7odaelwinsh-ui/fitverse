import { Activity } from 'lucide-react';
import { getDailyCalorieStatus } from '../../../services/nutritionService';
import type { MacroTargets, MacroTotals } from '../../../types/nutrition';

interface DailyCalorieSummaryProps {
  totals: MacroTotals;
  targets: MacroTargets;
  entryCount: number;
}

export function DailyCalorieSummary({
  totals,
  targets,
  entryCount,
}: DailyCalorieSummaryProps) {
  const status = getDailyCalorieStatus(totals, targets);
  const ratio = Math.min(1, totals.calories / Math.max(1, targets.targetCalories));
  const rawPct = Math.round((totals.calories / Math.max(1, targets.targetCalories)) * 100);
  const remaining = targets.targetCalories - totals.calories;

  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - ratio);

  const macros = [
    {
      name: 'Protein',
      consumed: totals.protein,
      target: targets.proteinG,
    },
    {
      name: 'Carbs',
      consumed: totals.carbs,
      target: targets.carbsG,
    },
    {
      name: 'Fats',
      consumed: totals.fats,
      target: targets.fatsG,
    },
  ];

  return (
    <section className="panel calc-summary-panel" aria-labelledby="calc-summary-heading">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">02 / TODAY&apos;S PROGRESS</span>
          <h2 id="calc-summary-heading">Daily intake snapshot.</h2>
        </div>
        <span className={`calc-status-badge tone-${status.tone}`}>
          <Activity size={13} aria-hidden="true" />
          {status.label}
        </span>
      </div>

      <div className="calc-ring-row">
        <div className="calc-ring-wrap">
          <svg className="calc-ring-svg" viewBox="0 0 140 140" aria-hidden="true">
            <circle className="calc-ring-track" cx="70" cy="70" r={radius} />
            <circle
              className={`calc-ring-fill tone-${status.tone}`}
              cx="70"
              cy="70"
              r={radius}
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
            />
          </svg>
          <div className="calc-ring-center">
            <strong>{totals.calories}</strong>
            <span>of {targets.targetCalories} kcal</span>
            <small>{rawPct}%</small>
          </div>
        </div>

        <div className="calc-calorie-stats">
          <div className="calc-stat-row">
            <span>Consumed today</span>
            <strong>{totals.calories} kcal</strong>
          </div>
          <div className="calc-stat-row">
            <span>Daily target ({targets.referenceWeightKg} kg ref)</span>
            <strong>{targets.targetCalories} kcal</strong>
          </div>
          <div className="calc-stat-row calc-stat-remaining">
            <span>{remaining >= 0 ? 'Remaining' : 'Over target'}</span>
            <strong>{Math.abs(remaining)} kcal</strong>
          </div>
          <p className="calc-status-detail">
            {status.detail} Healthy range: {targets.healthyMinKg}–{targets.healthyMaxKg} kg (
            {entryCount} {entryCount === 1 ? 'entry' : 'entries'} logged today).
          </p>
        </div>
      </div>

      <div className="calc-macro-bars" aria-label="Macronutrient breakdown">
        {macros.map((macro) => {
          const pct = Math.min(100, Math.round((macro.consumed / Math.max(1, macro.target)) * 100));
          return (
            <div className="calc-macro-item" key={macro.name}>
              <div className="calc-macro-head">
                <span>{macro.name}</span>
                <strong>
                  {macro.consumed}g / {macro.target}g
                </strong>
              </div>
              <div className="calc-macro-track">
                <span style={{ width: `${pct}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
