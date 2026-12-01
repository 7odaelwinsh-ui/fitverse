import { Target } from 'lucide-react';
import { ProgressBar } from '../../../components/shared/ProgressBar/ProgressBar';

interface PersonalGoalPanelProps {
  goal: number;
  completedCount: number;
  onGoalChange: (nextGoal: number) => void;
}

export function PersonalGoalPanel({
  goal,
  completedCount,
  onGoalChange,
}: PersonalGoalPanelProps) {
  return (
    <section className="panel goal-panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">A PERSONAL GOAL</span>
          <h2>Make it yours.</h2>
        </div>
        <Target size={19} />
      </div>

      <label className="goal-input-label">
        Sessions you&apos;d like to plan for each week
        <input
          type="number"
          min="1"
          max="7"
          value={goal}
          onChange={(event) => {
            const parsed = Number(event.target.value) || 1;
            onGoalChange(Math.max(1, Math.min(7, parsed)));
          }}
        />
      </label>

      <ProgressBar label="Sample week" current={completedCount} target={goal} />

      <p className="muted">It’s okay to change your goal, pause, or begin again.</p>
    </section>
  );
}
