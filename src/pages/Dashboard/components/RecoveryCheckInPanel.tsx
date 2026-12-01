import { useState } from 'react';
import { HeartPulse } from 'lucide-react';
import { energyLevels } from '../../../data/dashboard';

export function RecoveryCheckInPanel() {
  const [energy, setEnergy] = useState('');

  return (
    <section className="panel recovery-panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">A SMALL CHECK-IN</span>
          <h2>How are you feeling?</h2>
        </div>
        <span className="subtle-circle">
          <HeartPulse size={16} />
        </span>
      </div>

      <p>Effort is information. Give yourself permission to adjust.</p>

      <div className="energy-options">
        {energyLevels.map((item) => (
          <button
            type="button"
            key={item}
            className={energy === item ? 'energy-selected' : ''}
            aria-pressed={energy === item}
            onClick={() => setEnergy(item)}
          >
            {item}
            {energy === item ? ' · noted' : ''}
          </button>
        ))}
      </div>

      <small className="muted">
        {energy
          ? `Check-in: ${energy.toLowerCase()} · preview only`
          : 'This check-in is only shown in this preview.'}
      </small>
    </section>
  );
}
