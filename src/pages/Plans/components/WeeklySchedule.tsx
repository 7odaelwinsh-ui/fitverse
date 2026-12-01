import { Dumbbell, Moon, ShieldCheck } from 'lucide-react';
import type { PlannedDay, TrainingGoal, TrainingLevel } from '../../../types';

interface WeeklyScheduleProps {
  saved: boolean;
  level: TrainingLevel;
  goal: TrainingGoal;
  schedule: PlannedDay[];
}

export function WeeklySchedule({ saved, level, goal, schedule }: WeeklyScheduleProps) {
  return (
    <section className="panel schedule-panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">02 / THE WEEK AHEAD</span>
          <h2>{saved ? `${level} · ${goal}` : 'A flexible starting point'}</h2>
        </div>
        <span className="week-number">WEEK 01</span>
      </div>

      <div className="schedule-list">
        {schedule.map((item) => (
          <div className={`schedule-row${item.active ? ' scheduled' : ''}`} key={item.day}>
            <span className="schedule-day">{item.day}</span>
            <span className="schedule-icon">
              {item.active ? <Dumbbell size={15} /> : <Moon size={15} />}
            </span>
            <span className="schedule-name">{item.sessionName}</span>
            <span className="schedule-detail">{item.detail}</span>
          </div>
        ))}
      </div>

      <div className="schedule-foot">
        <ShieldCheck size={16} />
        <span>Take extra rest when you need it. A schedule is a guide, not an obligation.</span>
      </div>
    </section>
  );
}
