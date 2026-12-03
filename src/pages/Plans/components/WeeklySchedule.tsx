import { Check, Dumbbell, Moon, ShieldCheck } from 'lucide-react';
import type {
  PlannedDay,
  TrainingGoal,
  TrainingLevel,
  WorkoutSession,
} from '../../../types';
import { getTodayKey, getWeekdayShort } from '../../../utils/date';

interface WeeklyScheduleProps {
  saved: boolean;
  level: TrainingLevel;
  goal: TrainingGoal;
  schedule: PlannedDay[];
  sessions: WorkoutSession[];
  onLogSession: (sessionName: string) => void;
}

export function WeeklySchedule({
  saved,
  level,
  goal,
  schedule,
  sessions,
  onLogSession,
}: WeeklyScheduleProps) {
  const todayKey = getTodayKey();
  const todayPlan = schedule.find(
    (item) => item.day === getWeekdayShort() && item.active,
  );
  const loggedToday = sessions.some((session) => session.date === todayKey);

  return (
    <section className="panel schedule-panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">02 / THE WEEK AHEAD</span>
          <h2>{saved ? `${level} · ${goal}` : 'Review your week'}</h2>
        </div>
        <span className="week-number">THIS WEEK</span>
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

      <div className="schedule-action">
        {!saved ? (
          <span>Save this plan to start logging sessions from your week.</span>
        ) : loggedToday ? (
          <span className="schedule-action-done">
            <Check size={15} /> Today&apos;s session is logged.
          </span>
        ) : todayPlan ? (
          <>
            <button
              className="button button-small"
              type="button"
              onClick={() => onLogSession(todayPlan.sessionName)}
            >
              <Dumbbell size={14} /> Log today&apos;s session
            </button>
            <span>{todayPlan.sessionName}</span>
          </>
        ) : (
          <span className="schedule-action-rest">
            <Moon size={14} /> Today is a rest day. Log an extra session from Progress if you move.
          </span>
        )}
      </div>
    </section>
  );
}
