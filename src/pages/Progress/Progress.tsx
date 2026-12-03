import { useMemo, useState } from 'react';
import { BarChart3, HeartPulse } from 'lucide-react';
import { PageIntro } from '../../components/shared/PageIntro/PageIntro';
import { useAuth } from '../../context/AuthContext';
import { storageService } from '../../services/storageService';
import { summarizeSessions } from '../../services/trackingService';
import { getLastWeekRanges, getWeekRange } from '../../utils/date';
import { ActivityHistoryTable } from './components/ActivityHistoryTable';
import { PersonalGoalPanel } from './components/PersonalGoalPanel';
import { WeeklyChartPanel } from './components/WeeklyChartPanel';
import './Progress.css';

export function Progress() {
  const { user } = useAuth();
  const email = user?.email ?? '';

  const [sessions, setSessions] = useState(() => storageService.getSessions(email));
  const [goal, setGoal] = useState(() => storageService.getWeeklyGoal(email));

  const weekRanges = useMemo(() => getLastWeekRanges(8), []);
  const weekly = useMemo(
    () =>
      weekRanges.map(
        (range) => summarizeSessions(sessions, range.startKey, range.endKey).count,
      ),
    [weekRanges, sessions],
  );

  const currentWeek = getWeekRange();
  const completedCount = summarizeSessions(
    sessions,
    currentWeek.startKey,
    currentWeek.endKey,
  ).count;
  const max = Math.max(1, goal, ...weekly);

  const handleGoalChange = (nextGoal: number) => {
    setGoal(nextGoal);
    storageService.setWeeklyGoal(email, nextGoal);
  };

  const handleDeleteSession = (sessionId: string) => {
    setSessions(storageService.deleteSession(email, sessionId));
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

      <div className="progress-top-grid">
        <WeeklyChartPanel weekly={weekly} max={max} />
        <PersonalGoalPanel
          goal={goal}
          completedCount={completedCount}
          onGoalChange={handleGoalChange}
        />
      </div>

      <ActivityHistoryTable sessions={sessions} onDeleteSession={handleDeleteSession} />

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
