import { CheckCircle2 } from 'lucide-react';
import { sampleTrainingHistory } from '../../../data/planner';

export function TrainingHistory() {
  return (
    <div className="training-history">
      <div>
        <span className="eyebrow">TRAINING HISTORY</span>
        <h2>Small efforts add up.</h2>
        <p>Sample log · nothing is stored in an account.</p>
      </div>
      <div className="history-chips">
        {sampleTrainingHistory.map((item) => (
          <span key={item}>
            <CheckCircle2 size={14} /> {item}
          </span>
        ))}
      </div>
    </div>
  );
}
