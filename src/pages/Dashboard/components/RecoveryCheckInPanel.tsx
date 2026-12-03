import { HeartPulse } from 'lucide-react';
import { energyLevels } from '../../../data/tracking';
import type { EnergyLevel } from '../../../types';

interface RecoveryCheckInPanelProps {
  energy: EnergyLevel | null;
  onSelect: (energy: EnergyLevel) => void;
}

export function RecoveryCheckInPanel({ energy, onSelect }: RecoveryCheckInPanelProps) {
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
            onClick={() => onSelect(item)}
          >
            {item}
            {energy === item ? ' · noted' : ''}
          </button>
        ))}
      </div>

      <small className="muted">
        {energy
          ? `Today's check-in: ${energy.toLowerCase()}. Saved to this device.`
          : 'Choose what feels closest. You can change it anytime today.'}
      </small>
    </section>
  );
}
