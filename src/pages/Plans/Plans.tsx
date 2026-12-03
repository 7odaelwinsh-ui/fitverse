import { useEffect, useMemo, useState } from 'react';
import { CalendarDays } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { PageIntro } from '../../components/shared/PageIntro/PageIntro';
import { InfoNotice } from '../../components/shared/InfoNotice/InfoNotice';
import { useAuth } from '../../context/AuthContext';
import { getFeaturedProgram } from '../../data/programs';
import { buildWeeklySchedule } from '../../services/plannerService';
import { storageService } from '../../services/storageService';
import { createSession } from '../../services/trackingService';
import type { SavedPlan, TrainingGoal, TrainingLevel, Weekday } from '../../types';
import { getTodayKey, getWeekdayShort } from '../../utils/date';
import { toggleListItem } from '../../utils/helpers';
import { PlanBuilder } from './components/PlanBuilder';
import { TrainingHistory } from './components/TrainingHistory';
import { WeeklySchedule } from './components/WeeklySchedule';
import './Plans.css';

export function Plans() {
  const { user } = useAuth();
  const email = user?.email ?? '';
  const [searchParams] = useSearchParams();
  const programId = searchParams.get('program');
  const program = getFeaturedProgram(programId);
  const [savedPlan] = useState(() => storageService.getPlan(email));

  const [level, setLevel] = useState<TrainingLevel>(savedPlan?.level ?? 'Beginner');
  const [goal, setGoal] = useState<TrainingGoal>(savedPlan?.goal ?? 'Build strength');
  const [days, setDays] = useState<Weekday[]>(savedPlan?.days ?? ['Mon', 'Wed', 'Fri']);
  const [equipment, setEquipment] = useState<string[]>(
    savedPlan?.equipment ?? ['Dumbbells', 'Mat'],
  );
  const [saved, setSaved] = useState(Boolean(savedPlan) && !program);
  const [sessions, setSessions] = useState(() => storageService.getSessions(email));
  const [notice, setNotice] = useState(
    program ? `${program.title} is loaded as a starting point. Save it to keep this plan.` : '',
  );

  useEffect(() => {
    const loaded = getFeaturedProgram(programId);
    if (!loaded) return;
    setLevel(loaded.level);
    setGoal(loaded.goal);
    setDays(loaded.days);
    setEquipment(loaded.equipment);
    setSaved(false);
    setNotice(`${loaded.title} is loaded as a starting point. Save it to keep this plan.`);
  }, [programId]);

  const schedule = useMemo(
    () => buildWeeklySchedule(level, goal, days, equipment),
    [level, goal, days, equipment],
  );

  const markChanged = () => {
    setSaved(false);
  };

  const handleSave = () => {
    if (!days.length) {
      setNotice('Choose at least one training day before saving this plan.');
      return;
    }
    const nextPlan: SavedPlan = {
      level,
      goal,
      days,
      equipment,
      updatedAt: new Date().toISOString(),
    };
    storageService.savePlan(email, nextPlan);
    setSaved(true);
    setNotice('Your plan is saved to this account. You can log today’s session below when it is a training day.');
  };

  const handleLogToday = (sessionName: string) => {
    const todayPlan = schedule.find((day) => day.day === getWeekdayShort() && day.active);
    const session = createSession({
      date: getTodayKey(),
      name: sessionName,
      focus: todayPlan?.detail ?? '',
      durationMin: 30,
      source: 'plan',
      notes: '',
    });
    setSessions(storageService.addSession(email, session));
  };

  return (
    <div className="page-wrap">
      <PageIntro
        kicker="BUILD A RHYTHM"
        title={
          <>
            A plan that leaves
            <br />
            <em>room to breathe.</em>
          </>
        }
        text="Shape a training week around your goals, experience and equipment. Rest days belong in the plan."
        aside={
          <div className="planner-mark">
            <CalendarDays size={21} />
            <span>YOUR WEEK, YOUR WAY</span>
          </div>
        }
      />

      {notice ? <InfoNotice text={notice} /> : null}

      <div className="planner-layout">
        <PlanBuilder
          level={level}
          goal={goal}
          days={days}
          equipment={equipment}
          saved={saved}
          onLevelChange={(next) => {
            setLevel(next);
            markChanged();
          }}
          onGoalChange={(next) => {
            setGoal(next);
            markChanged();
          }}
          onToggleDay={(day) => {
            setDays((current) => toggleListItem(day, current));
            markChanged();
          }}
          onToggleEquipment={(item) => {
            setEquipment((current) => toggleListItem(item, current));
            markChanged();
          }}
          onSave={handleSave}
        />

        <WeeklySchedule
          saved={saved}
          level={level}
          goal={goal}
          schedule={schedule}
          sessions={sessions}
          onLogSession={handleLogToday}
        />
      </div>

      <TrainingHistory sessions={sessions} />
    </div>
  );
}
