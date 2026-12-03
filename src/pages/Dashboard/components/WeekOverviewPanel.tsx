import { Link } from 'react-router-dom';
import { ArrowRight, Check, Moon } from 'lucide-react';
import { buildWeeklySchedule } from '../../../services/plannerService';
import type { SavedPlan, WorkoutSession } from '../../../types';
import { getTodayKey, getWeekDays } from '../../../utils/date';

interface WeekOverviewPanelProps {
  plan: SavedPlan | null;
  sessions: WorkoutSession[];
}

export function WeekOverviewPanel({ plan, sessions }: WeekOverviewPanelProps) {
  const days = getWeekDays();
  const todayKey = getTodayKey();
  const schedule = plan
    ? buildWeeklySchedule(plan.level, plan.goal, plan.days, plan.equipment)
    : [];

  const sessionByDate = new Map<string, WorkoutSession>();
  for (const session of sessions) {
    if (!sessionByDate.has(session.date)) {
      sessionByDate.set(session.date, session);
    }
  }

  const cells = days.map((day) => {
    const logged = sessionByDate.get(day.key);
    const planned = schedule.find((item) => item.day === day.weekday);
    return {
      ...day,
      done: Boolean(logged),
      isRest: plan ? !planned?.active : false,
      isToday: day.key === todayKey,
      label: logged?.name ?? (planned?.active ? planned.sessionName : plan ? 'Rest' : 'Open'),
    };
  });

  const doneCount = cells.filter((cell) => cell.done).length;

  return (
    <section className="panel week-panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">YOUR WEEK</span>
          <h2>{plan ? 'Movement, made manageable.' : 'A week ready when you are.'}</h2>
        </div>
        <Link className="text-link" to="/plans">
          {plan ? 'Open planner' : 'Build your week'} <ArrowRight size={14} />
        </Link>
      </div>

      <div className="week-days">
        {cells.map((day) => (
          <div
            className={`day-cell${day.done ? ' day-done' : ''}${day.isToday ? ' day-today' : ''}`}
            key={day.key}
            aria-current={day.isToday ? 'date' : undefined}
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
        {plan
          ? doneCount
            ? `${doneCount} session${doneCount === 1 ? '' : 's'} logged this week. Choose the next step that feels right.`
            : 'No sessions logged yet this week. Your plan is here when you are ready.'
          : 'Save a training plan to see your week take shape here.'}
      </div>
    </section>
  );
}
