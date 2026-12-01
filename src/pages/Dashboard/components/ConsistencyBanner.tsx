import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

export function ConsistencyBanner() {
  return (
    <section className="feature-strip">
      <div className="feature-symbol">
        <Sparkles size={21} />
      </div>
      <div>
        <span className="eyebrow">A PLAN THAT FITS REAL LIFE</span>
        <h2>Consistency is a practice, not a streak.</h2>
        <p>Build a flexible weekly rhythm—with space for rest days and life as it happens.</p>
      </div>
      <Link className="button button-outline" to="/plans">
        Shape your week <ArrowRight size={15} />
      </Link>
    </section>
  );
}
