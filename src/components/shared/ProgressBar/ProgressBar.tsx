import './ProgressBar.css';

interface ProgressBarProps {
  label: string;
  current: number;
  target: number;
}

export function ProgressBar({ label, current, target }: ProgressBarProps) {
  const percentage = Math.min(100, (current / Math.max(1, target)) * 100);

  return (
    <div className="goal-progress">
      <div className="goal-progress-head">
        <span>{label}</span>
        <b>
          {current} of {target}
        </b>
      </div>
      <div className="goal-track">
        <span style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}
