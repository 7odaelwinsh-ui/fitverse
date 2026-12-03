import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { exercises } from '../../../data/exercises';
import type { ExerciseCategory } from '../../../types/exercise';
import type { TrainingGoal } from '../../../types';

const categoriesByGoal: Record<TrainingGoal, ExerciseCategory[]> = {
  'Build strength': ['Strength', 'Full body'],
  'Move with ease': ['Flexibility', 'Yoga', 'Pilates'],
  'Feel more energized': ['Cardio', 'Full body'],
  'Build a steady routine': ['Strength', 'Core', 'Flexibility'],
};

interface RecommendedExercisesProps {
  goal: TrainingGoal | null;
}

export function RecommendedExercises({ goal }: RecommendedExercisesProps) {
  const preferred = goal
    ? exercises.filter((exercise) => categoriesByGoal[goal].includes(exercise.category))
    : [];
  const picks = [...preferred, ...exercises.filter((exercise) => !preferred.includes(exercise))].slice(
    0,
    3,
  );

  return (
    <section className="section-block">
      <div className="section-heading">
        <div>
          <span className="eyebrow">{goal ? `MATCHED TO ${goal.toUpperCase()}` : 'SELECTED FOR YOU'}</span>
          <h2>Start where you are.</h2>
        </div>
        <Link className="text-link" to="/workouts">
          Explore movement <ArrowRight size={14} />
        </Link>
      </div>

      <div className="recommend-grid">
        {picks.map((exercise, index) => (
          <Link
            key={exercise.id}
            to={`/workouts?exercise=${exercise.id}`}
            className={`recommend-card recommend-${index}`}
          >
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
