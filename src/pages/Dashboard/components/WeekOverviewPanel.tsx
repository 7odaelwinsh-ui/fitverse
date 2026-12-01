import { Link } from 'react-router-dom';
import { ArrowRight, Check, Moon } from 'lucide-react';
import { weekPreviewDays } from '../../../data/dashboard';

export function WeekOverviewPanel() {
  return (
    <section className="panel week-panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">YOUR WEEK</span>
          <h2>Movement, made manageable.</h2>
        </div>
        <Link className="text-link" to="/plans">
          Open planner <ArrowRight size={14} />
        </Link>
      </div>

      <div className="week-days">
        {weekPreviewDays.map((day, index) => (
          <div
            className={`day-cell${day.done ? ' day-done' : ''}`}
            key={`${day.letter}${index}`}
          >
            <span>{day.letter}</span>
            <div className="day-dot">
              {day.done ? <Check size={12} /> : day.isRest ? <Moon size={12} /> : <span />}
            </div>
            <small>{day.label}</small>
          </div>
        ))}
      </div>

      <div className="week-note">
        <span className="note-accent" />
        Three sessions done. Choose an easy day or take the rest you need.
      </div>
    </section>
  );
}
