import { useMemo, useState } from 'react';
import { CalendarDays } from 'lucide-react';
import { PageIntro } from '../../components/shared/PageIntro/PageIntro';
import { SampleNotice } from '../../components/shared/SampleNotice/SampleNotice';
import { buildWeeklySchedule } from '../../services/plannerService';
import type { TrainingGoal, TrainingLevel, Weekday } from '../../types';
import { toggleListItem } from '../../utils/helpers';
import { PlanBuilder } from './components/PlanBuilder';
import { TrainingHistory } from './components/TrainingHistory';
import { WeeklySchedule } from './components/WeeklySchedule';
import './Plans.css';

export function Plans() {
  const [level, setLevel] = useState<TrainingLevel>('Beginner');
  const [goal, setGoal] = useState<TrainingGoal>('Build strength');
  const [days, setDays] = useState<Weekday[]>(['Mon', 'Wed', 'Fri']);
  const [equipment, setEquipment] = useState<string[]>(['Dumbbells', 'Mat']);
  const [saved, setSaved] = useState(false);

  const schedule = useMemo(
    () => buildWeeklySchedule(level, goal, days, equipment),
    [level, goal, days, equipment],
  );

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
        text="Shape a sample training week around your goals, experience and equipment. Rest days belong in the plan."
        aside={
          <div className="planner-mark">
            <CalendarDays size={21} />
            <span>YOUR WEEK, YOUR WAY</span>
          </div>
        }
      />

      <SampleNotice text="Planner changes stay in this browser preview. Nothing is saved to a profile or server." />

      <div className="planner-layout">
        <PlanBuilder
          level={level}
          goal={goal}
          days={days}
          equipment={equipment}
          saved={saved}
          onLevelChange={(next) => {
            setLevel(next);
            setSaved(false);
          }}
          onGoalChange={(next) => {
            setGoal(next);
            setSaved(false);
          }}
          onToggleDay={(day) => {
            setDays((current) => toggleListItem(day, current));
            setSaved(false);
          }}
          onToggleEquipment={(item) => setEquipment((current) => toggleListItem(item, current))}
          onSave={() => setSaved(true)}
        />

        <WeeklySchedule saved={saved} level={level} goal={goal} schedule={schedule} />
      </div>

      <TrainingHistory />
    </div>
  );
}
