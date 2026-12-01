import { ArrowRight, Check, ChevronDown, Sparkles } from 'lucide-react';
import { equipmentOptions, trainingGoals, trainingLevels, weekdays } from '../../../data/planner';
import type { TrainingGoal, TrainingLevel, Weekday } from '../../../types';

interface PlanBuilderProps {
  level: TrainingLevel;
  goal: TrainingGoal;
  days: Weekday[];
  equipment: string[];
  saved: boolean;
  onLevelChange: (level: TrainingLevel) => void;
  onGoalChange: (goal: TrainingGoal) => void;
  onToggleDay: (day: Weekday) => void;
  onToggleEquipment: (item: string) => void;
  onSave: () => void;
}

export function PlanBuilder({
  level,
  goal,
  days,
  equipment,
  saved,
  onLevelChange,
  onGoalChange,
  onToggleDay,
  onToggleEquipment,
  onSave,
}: PlanBuilderProps) {
  return (
    <section className="panel plan-builder">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">01 / YOUR PREFERENCES</span>
          <h2>What works for you?</h2>
        </div>
        <Sparkles size={18} />
      </div>

      <label className="form-label">
        Training level
        <select
          value={level}
          onChange={(event) => onLevelChange(event.target.value as TrainingLevel)}
        >
          {trainingLevels.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        <ChevronDown size={15} />
      </label>

      <label className="form-label">
        Your focus
        <select value={goal} onChange={(event) => onGoalChange(event.target.value as TrainingGoal)}>
          {trainingGoals.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
        <ChevronDown size={15} />
      </label>

      <div className="form-label">
        Available equipment <span className="muted">(optional)</span>
      </div>
      <div className="chip-group">
        {equipmentOptions.map((item) => (
          <button
            key={item}
            type="button"
            className={equipment.includes(item) ? 'choice-chip chosen' : 'choice-chip'}
            onClick={() => onToggleEquipment(item)}
          >
            {equipment.includes(item) && <Check size={12} />}
            {item}
          </button>
        ))}
      </div>

      <div className="form-label">
        Choose training days <span className="muted">Rest days stay open</span>
      </div>
      <div className="weekday-select">
        {weekdays.map((day) => (
          <button
            type="button"
            key={day}
            className={days.includes(day) ? 'weekday chosen-day' : 'weekday'}
            onClick={() => onToggleDay(day)}
            aria-pressed={days.includes(day)}
          >
            <span>{day.slice(0, 1)}</span>
            <small>{day}</small>
          </button>
        ))}
      </div>

      <button className="button plan-generate" type="button" onClick={onSave}>
        {saved ? (
          <>
            <Check size={16} /> Preferences applied
          </>
        ) : (
          <>
            Refresh sample week <ArrowRight size={15} />
          </>
        )}
      </button>
    </section>
  );
}
