import { useState } from 'react';
import { PageIntro } from '../../components/shared/PageIntro/PageIntro';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { storageService } from '../../services/storageService';
import { summarizeSessions } from '../../services/trackingService';
import type { EnergyLevel, RecoveryCheckIn } from '../../types';
import {
  getDayName,
  getMonthRange,
  getTimeOfDay,
  getTodayKey,
  getWeekRange,
} from '../../utils/date';
import { ConsistencyBanner } from './components/ConsistencyBanner';
import { FeaturedProgramsSection } from './components/FeaturedProgramsSection';
import { QuickAccessSection } from './components/QuickAccessSection';
import { RecommendedExercises } from './components/RecommendedExercises';
import { RecoveryCheckInPanel } from './components/RecoveryCheckInPanel';
import { StatGrid } from './components/StatGrid';
import { WeekOverviewPanel } from './components/WeekOverviewPanel';
import './Dashboard.css';

export function Dashboard() {
  const { theme } = useTheme();
  const { user } = useAuth();
  const email = user?.email ?? '';
  const firstName = user?.name.trim().split(/\s+/)[0] || 'there';
  const todayKey = getTodayKey();

  const [plan] = useState(() => storageService.getPlan(email));
  const [sessions] = useState(() => storageService.getSessions(email));
  const [recovery, setRecovery] = useState<RecoveryCheckIn | null>(() =>
    storageService.getRecoveryCheckIn(email, todayKey),
  );

  const weekRange = getWeekRange();
  const monthRange = getMonthRange();
  const weekSummary = summarizeSessions(sessions, weekRange.startKey, weekRange.endKey);
  const monthSummary = summarizeSessions(sessions, monthRange.startKey, monthRange.endKey);

  const handleRecovery = (energy: EnergyLevel) => {
    const checkIn: RecoveryCheckIn = {
      date: todayKey,
      energy,
      createdAt: new Date().toISOString(),
    };
    storageService.saveRecoveryCheckIn(email, checkIn);
    setRecovery(checkIn);
  };

  return (
    <div className="page-wrap">
      <PageIntro
        kicker={`${getDayName().toUpperCase()} · YOUR SPACE`}
        title={
          <>
            {getTimeOfDay()},
            <br />
            <em>{firstName}.</em>
          </>
        }
        text="A steady week is built one choice at a time. Here is the activity you have saved so far."
        aside={
          <div className="theme-indicator">
            <span className="status-dot" />
            {theme === 'women' ? 'WOMEN' : 'MEN'} EXPERIENCE <span className="tiny-divider" /> LOCAL
            ACCOUNT
          </div>
        }
      />

      <StatGrid
        sessionsThisWeek={weekSummary.count}
        plannedSessions={plan ? plan.days.length : null}
        activeMinutes={weekSummary.minutes}
        activeDays={weekSummary.activeDays}
        recoveryEnergy={recovery?.energy ?? null}
      />

      <div className="dashboard-grid">
        <WeekOverviewPanel plan={plan} sessions={sessions} />
        <RecoveryCheckInPanel energy={recovery?.energy ?? null} onSelect={handleRecovery} />
      </div>

      <RecommendedExercises goal={plan?.goal ?? null} />
      <QuickAccessSection />
      <FeaturedProgramsSection />
      <ConsistencyBanner sessionsThisMonth={monthSummary.count} />
    </div>
  );
}
