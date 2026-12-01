import { PageIntro } from '../../components/shared/PageIntro/PageIntro';
import { SampleNotice } from '../../components/shared/SampleNotice/SampleNotice';
import { useAuth } from '../../context/AuthContext';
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
  const { user, isAuthenticated } = useAuth();
  const firstName = user?.name.trim().split(/\s+/)[0] || 'Mahmoud';

  return (
    <div className="page-wrap">
      <PageIntro
        kicker="MONDAY · YOUR SPACE"
        title={
          <>
            Good energy,
            <br />
            <em>{firstName}.</em>
          </>
        }
        text="A steady week is built one choice at a time. Here's a gentle place to begin."
        aside={
          <div className="theme-indicator">
            <span className="status-dot" />
            {theme === 'women' ? 'WOMEN' : 'MEN'} EXPERIENCE <span className="tiny-divider" />{' '}
            {isAuthenticated ? 'ACTIVE SESSION' : 'SAMPLE PROFILE'}
          </div>
        }
      />

      <SampleNotice
        text={
          isAuthenticated && user
            ? `Signed in locally as ${user.email}. Your experience preference is saved in this browser; activity metrics remain sample previews.`
            : 'This is a sample dashboard. Your activity is not connected to an account or saved to a server.'
        }
      />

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
