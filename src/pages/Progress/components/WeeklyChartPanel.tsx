import { ChevronDown } from 'lucide-react';

interface WeeklyChartPanelProps {
  weekly: number[];
  max: number;
}

export function WeeklyChartPanel({ weekly, max }: WeeklyChartPanelProps) {
  return (
    <section className="panel progress-chart-panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">SESSIONS COMPLETED</span>
          <h2>A rhythm is taking shape.</h2>
        </div>
        <span className="chart-range">
          LAST 8 WEEKS <ChevronDown size={13} />
        </span>
      </div>

      <div
        className="bar-chart"
        role="img"
        aria-label="Chart showing logged sessions per week across eight weeks"
      >
        {weekly.map((value, index) => (
          <div className="chart-column" key={index}>
            <div className="chart-bar-track">
              <span
                className={`chart-bar${index === weekly.length - 1 ? ' chart-current' : ''}`}
                style={{ height: `${(value / max) * 100}%` }}
              >
                <small>{value}</small>
              </span>
            </div>
            <span className="chart-label">W{index + 1}</span>
          </div>
        ))}
      </div>

      <div className="chart-legend">
        <span>
          <i /> Weekly sessions logged
        </span>
        <span>Consistency, not a score.</span>
      </div>
    </section>
  );
}
