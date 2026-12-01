import { Check, Dumbbell, HeartPulse, Timer } from 'lucide-react';
import { MiniLabel } from '../../../components/shared/MiniLabel/MiniLabel';

export function StatGrid() {
  const statItems = [
    { label: 'Sessions this week', value: '03', unit: 'of 04 planned', icon: <Dumbbell size={18} />, delta: 'On your pace' },
    { label: 'Active minutes', value: '128', unit: 'min · this week', icon: <Timer size={18} />, delta: 'Across 3 days' },
    { label: 'Recovery check-in', value: 'Good', unit: 'Keep listening in', icon: <HeartPulse size={18} />, delta: 'Rest is training' },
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
