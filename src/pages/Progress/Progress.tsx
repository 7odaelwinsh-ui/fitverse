import { useState } from 'react';
import { BarChart3, HeartPulse } from 'lucide-react';
import { PageIntro } from '../../components/shared/PageIntro/PageIntro';
import { SampleNotice } from '../../components/shared/SampleNotice/SampleNotice';
import { baselineWeeklySessions } from '../../data/progress';
import { ActivityHistoryTable } from './components/ActivityHistoryTable';
import { PersonalGoalPanel } from './components/PersonalGoalPanel';
import { WeeklyChartPanel } from './components/WeeklyChartPanel';
import './Progress.css';

export function Progress() {
  const [goal, setGoal] = useState(4);
  const [completed, setCompleted] = useState([true, true, true]);

  const completedCount = completed.filter(Boolean).length;
  const weekly = [...baselineWeeklySessions, completedCount];
  const max = Math.max(goal, ...weekly);

  const handleToggleSession = (index: number) => {
    setCompleted((values) => values.map((value, i) => (i === index ? !value : value)));
  };

  return (
    <div className="page-wrap">
      <PageIntro
        kicker="NOTICE YOUR PROGRESS"
        title={
          <>
            Progress has
            <br />
            <em>many shapes.</em>
          </>
        }
        text="Track your consistency, effort and recovery—not how you compare with someone else."
        aside={
          <div className="progress-emblem">
            <BarChart3 size={25} />
            <span>
              STEADY
              <br />
              OVER EXTREME
            </span>
          </div>
        }
      />

      <SampleNotice text="These charts and session records are sample data. They are not saved or connected to a personal account." />

      <div className="progress-top-grid">
        <WeeklyChartPanel weekly={weekly} max={max} />
        <PersonalGoalPanel goal={goal} completedCount={completedCount} onGoalChange={setGoal} />
      </div>

      <ActivityHistoryTable completed={completed} onToggleSession={handleToggleSession} />

      <div className="gentle-reminder">
        <HeartPulse size={17} />
        <p>
          <b>Remember:</b> Rest and missed sessions are a normal part of life. A tracker is a tool
          for noticing patterns, not judging yourself.
        </p>
      </div>
    </div>
  );
}
