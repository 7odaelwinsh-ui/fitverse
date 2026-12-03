import { Link } from 'react-router-dom';
import { ArrowRight, Trash2 } from 'lucide-react';
import type { WorkoutSession } from '../../../types';
import { formatDuration, formatSessionDate } from '../../../utils/date';

interface ActivityHistoryTableProps {
  sessions: WorkoutSession[];
  onDeleteSession: (sessionId: string) => void;
}

export function ActivityHistoryTable({ sessions, onDeleteSession }: ActivityHistoryTableProps) {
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

        {sessions.length ? (
          sessions.map((session) => (
            <div className="history-row" key={session.id}>
              <span>
                <button
                  className="history-check history-delete"
                  type="button"
                  aria-label={`Remove session: ${session.name} on ${formatSessionDate(session.date)}`}
                  onClick={() => onDeleteSession(session.id)}
                >
                  <Trash2 size={11} />
                </button>
                {formatSessionDate(session.date)} · {session.name}
              </span>
              <span>{session.focus || '—'}</span>
              <span>{formatDuration(session.durationMin)}</span>
              <span className="history-note">{session.notes || '—'}</span>
            </div>
          ))
        ) : (
          <div className="history-empty">
            No sessions logged yet. Save a plan and log today, or add a workout from the library.
          </div>
        )}
      </div>
    </section>
  );
}
