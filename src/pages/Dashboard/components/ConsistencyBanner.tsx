import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

interface ConsistencyBannerProps {
  sessionsThisMonth: number;
}

export function ConsistencyBanner({ sessionsThisMonth }: ConsistencyBannerProps) {
  return (
    <section className="feature-strip">
      <div className="feature-symbol">
        <Sparkles size={21} />
      </div>
      <div>
        <span className="eyebrow">A PLAN THAT FITS REAL LIFE</span>
        <h2>Consistency is a practice, not a streak.</h2>
        <p>
          {sessionsThisMonth > 0
            ? `${sessionsThisMonth} session${sessionsThisMonth === 1 ? '' : 's'} logged this month. Keep the rhythm gentle and sustainable.`
            : 'Build a flexible weekly rhythm—with space for rest days and life as it happens.'}
        </p>
      </div>
      <Link className="button button-outline" to="/plans">
        Shape your week <ArrowRight size={15} />
      </Link>
    </section>
  );
}
