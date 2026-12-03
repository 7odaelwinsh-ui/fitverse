import { Check, Dumbbell, HeartPulse, Timer } from 'lucide-react';
import { MiniLabel } from '../../../components/shared/MiniLabel/MiniLabel';
import { padTwo } from '../../../utils/helpers';

interface StatGridProps {
  sessionsThisWeek: number;
  plannedSessions: number | null;
  activeMinutes: number;
  activeDays: number;
  recoveryEnergy: string | null;
}

export function StatGrid({
  sessionsThisWeek,
  plannedSessions,
  activeMinutes,
  activeDays,
  recoveryEnergy,
}: StatGridProps) {
  const remaining = plannedSessions ? Math.max(0, plannedSessions - sessionsThisWeek) : null;
  const statItems = [
    {
      label: 'Sessions this week',
      value: padTwo(sessionsThisWeek),
      unit: plannedSessions ? `of ${padTwo(plannedSessions)} planned` : 'logged this week',
      icon: <Dumbbell size={18} />,
      delta: plannedSessions
        ? remaining === 0
          ? 'This week’s plan is complete'
          : `${remaining} session${remaining === 1 ? '' : 's'} to go`
        : 'Build a plan to set a target',
    },
    {
      label: 'Active minutes',
      value: String(activeMinutes),
      unit: 'min · this week',
      icon: <Timer size={18} />,
      delta: activeMinutes
        ? `Across ${activeDays} active day${activeDays === 1 ? '' : 's'}`
        : 'Your first session starts the count',
    },
    {
      label: 'Recovery check-in',
      value: recoveryEnergy ?? '—',
      unit: recoveryEnergy ? 'noted today' : 'not checked in',
      icon: <HeartPulse size={18} />,
      delta: recoveryEnergy ? 'Listen to what you need' : 'A small check-in takes a moment',
    },
  ];

  return (
    <section className="stat-grid" aria-label="Weekly overview">
      {statItems.map((item) => (
        <article className="stat-card" key={item.label}>
          <div className="stat-top">
            <MiniLabel icon={item.icon}>{item.label}</MiniLabel>
            <span className="stat-icon">{item.icon}</span>
          </div>
          <div className="stat-value">
            {item.value}
            <small>{item.unit}</small>
          </div>
          <div className="stat-foot">
            <span className="positive-mark">
              <Check size={12} />
            </span>
            {item.delta}
          </div>
        </article>
      ))}
    </section>
  );
}
