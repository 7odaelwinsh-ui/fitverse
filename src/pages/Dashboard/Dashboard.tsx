import { PageIntro } from '../../components/shared/PageIntro/PageIntro';
import { SampleNotice } from '../../components/shared/SampleNotice/SampleNotice';
import { useTheme } from '../../context/ThemeContext';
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

  return (
    <div className="page-wrap">
      <PageIntro
        kicker="MONDAY · YOUR SPACE"
        title={
          <>
            Good energy,
            <br />
            <em>Mahmoud.</em>
          </>
        }
        text="A steady week is built one choice at a time. Here's a gentle place to begin."
        aside={
          <div className="theme-indicator">
            <span className="status-dot" />
            {theme === 'women' ? 'WOMEN' : 'MEN'} EXPERIENCE <span className="tiny-divider" /> SAMPLE PROFILE
          </div>
        }
      />

      <SampleNotice text="This is a sample dashboard. Your activity is not connected to an account or saved to a server." />

      <StatGrid />

      <div className="dashboard-grid">
        <WeekOverviewPanel />
        <RecoveryCheckInPanel />
      </div>

      <RecommendedExercises />
      <QuickAccessSection />
      <FeaturedProgramsSection />
      <ConsistencyBanner />
    </div>
  );
}
