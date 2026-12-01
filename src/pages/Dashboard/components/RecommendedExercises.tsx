import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { exercises } from '../../../data/exercises';

export function RecommendedExercises() {
  return (
    <section className="section-block">
      <div className="section-heading">
        <div>
          <span className="eyebrow">SELECTED FOR YOU</span>
          <h2>Start where you are.</h2>
        </div>
        <Link className="text-link" to="/workouts">
          Explore movement <ArrowRight size={14} />
        </Link>
      </div>

      <div className="recommend-grid">
        {exercises.slice(0, 3).map((exercise, index) => (
          <Link key={exercise.id} to="/workouts" className={`recommend-card recommend-${index}`}>
            <div className="recommend-number">0{index + 1}</div>
            <span className="eyebrow">
              {exercise.category.toUpperCase()} · {exercise.duration}
            </span>
            <h3>{exercise.name}</h3>
            <p>{exercise.description}</p>
            <span className="round-arrow">
              <ArrowUpRight size={16} />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
