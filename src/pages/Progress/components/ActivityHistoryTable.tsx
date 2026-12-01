import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { sampleProgressSessions } from '../../../data/progress';

interface ActivityHistoryTableProps {
  completed: boolean[];
  onToggleSession: (index: number) => void;
}

export function ActivityHistoryTable({
  completed,
  onToggleSession,
}: ActivityHistoryTableProps) {
  return (
    <section className="section-block activity-history">
      <div className="section-heading">
        <div>
          <span className="eyebrow">TRAINING HISTORY</span>
          <h2>Effort worth noticing.</h2>
        </div>
        <Link to="/plans" className="text-link">
          Open training plan <ArrowRight size={14} />
        </Link>
      </div>

      <div className="history-table">
        <div className="history-header">
          <span>SESSION</span>
          <span>FOCUS</span>
          <span>TIME</span>
          <span>NOTE</span>
        </div>

        {sampleProgressSessions.map((session, index) => (
          <div className="history-row" key={session.time}>
            <span>
              <button
                className={`history-check${completed[index] ? ' completed' : ''}`}
                type="button"
                aria-label={`${completed[index] ? 'Mark incomplete' : 'Mark complete'}: ${session.focus}`}
                aria-pressed={completed[index]}
                onClick={() => onToggleSession(index)}
              >
                {completed[index] && <Check size={11} />}
              </button>
              {session.time}
            </span>
            <span>{session.focus}</span>
            <span>{session.duration}</span>
            <span className="history-note">{session.note}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
