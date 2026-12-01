import { Apple, HeartPulse, Moon } from 'lucide-react';
import { recoveryFoundations } from '../../../data/nutrition';

const recoveryIcons = {
  moon: <Moon size={19} />,
  heartPulse: <HeartPulse size={19} />,
  apple: <Apple size={19} />,
};

export function RecoveryFoundations() {
  return (
    <section className="section-block">
      <div className="section-heading">
        <div>
          <span className="eyebrow">THE EVERYDAY FOUNDATIONS</span>
          <h2>Recovery is part of the work.</h2>
        </div>
      </div>

      <div className="recovery-grid">
        {recoveryFoundations.map((item) => (
          <article key={item.tag}>
            {recoveryIcons[item.iconKey]}
            <span className="eyebrow">{item.tag}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
