import { Link } from 'react-router-dom';
import { Activity, ArrowUpRight, BarChart3, CalendarDays, ShieldCheck, Utensils } from 'lucide-react';

const quickAccessLinks = [
  { to: '/workouts', label: 'Exercise library', icon: <Activity size={17} /> },
  { to: '/plans', label: 'Training planner', icon: <CalendarDays size={17} /> },
  { to: '/nutrition', label: 'Health & nutrition', icon: <Utensils size={17} /> },
  { to: '/supplements', label: 'Supplement center', icon: <ShieldCheck size={17} /> },
  { to: '/progress', label: 'Progress tracker', icon: <BarChart3 size={17} /> },
];

export function QuickAccessSection() {
  return (
    <section className="section-block">
      <div className="section-heading">
        <div>
          <span className="eyebrow">QUICK ACCESS</span>
          <h2>Your whole practice, one step away.</h2>
        </div>
      </div>

      <div className="quick-access-grid">
        {quickAccessLinks.map((item) => (
          <Link key={item.to} to={item.to} className="quick-access-link">
            <span>{item.icon}</span>
            {item.label}
            <ArrowUpRight size={13} />
          </Link>
        ))}
      </div>
    </section>
  );
}
