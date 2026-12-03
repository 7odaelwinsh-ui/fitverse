import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import type { WorkoutSession } from '../../../types';
import { formatSessionDate } from '../../../utils/date';

interface TrainingHistoryProps {
  sessions: WorkoutSession[];
}

export function TrainingHistory({ sessions }: TrainingHistoryProps) {
  const recent = sessions.slice(0, 4);

  return (
    <div className="training-history">
      <div>
        <span className="eyebrow">RECENT SESSIONS</span>
        <h2>Small efforts add up.</h2>
        <p>
          {sessions.length
            ? `${sessions.length} session${sessions.length === 1 ? '' : 's'} saved to this account.`
            : 'No sessions logged yet. Your first one is a good place to start.'}
        </p>
      </div>

      {recent.length ? (
        <div className="history-chips">
          {recent.map((session) => (
            <span key={session.id}>
              <CheckCircle2 size={14} /> {formatSessionDate(session.date)} · {session.name}
            </span>
          ))}
        </div>
      ) : (
        <Link to="/progress" className="button button-small button-outline">
          Log a session <ArrowRight size={14} />
        </Link>
      )}
    </div>
  );
}
