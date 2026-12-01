import { Link } from 'react-router-dom';
import { ArrowRight, Utensils } from 'lucide-react';

export function NutritionHero() {
  return (
    <section className="nutrition-hero panel">
      <div className="nutrition-hero-copy">
        <span className="eyebrow">A GENTLER FRAMEWORK</span>
        <h2>Food is more than a number.</h2>
        <p>
          Build meals around variety, nourishment and enjoyment. There is no single perfect way to eat.
        </p>
        <Link to="/supplements" className="text-link">
          Explore supplement education <ArrowRight size={14} />
        </Link>
      </div>

      <div className="nutrition-hero-graphic">
        <div className="plate-graphic">
          <span className="plate-half" />
          <span className="plate-quarter" />
          <span className="plate-quarter two" />
          <div className="plate-center">
            <Utensils size={17} />
          </div>
        </div>
        <span className="plate-caption">A simple visual, not a prescription.</span>
      </div>
    </section>
  );
}
