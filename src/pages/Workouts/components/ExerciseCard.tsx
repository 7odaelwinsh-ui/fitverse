import { useState } from 'react';
import { Activity, ArrowUpRight, Clock3, Play } from 'lucide-react';
import type { Exercise } from '../../../types/exercise';

interface ExerciseCardProps {
  exercise: Exercise;
  onOpen: (exercise: Exercise) => void;
}

export function ExerciseCard({ exercise, onOpen }: ExerciseCardProps) {
  const [imgError, setImgError] = useState(false);
  const showImage = Boolean(exercise.image) && !imgError;

  return (
    <button type="button" className="exercise-card" onClick={() => onOpen(exercise)}>
      <div className={`exercise-art art-${exercise.demo}${showImage ? ' has-image' : ''}`}>
        {showImage ? (
          <img
            className="exercise-art-img"
            src={exercise.image}
            alt={`${exercise.name} demonstration`}
            loading="lazy"
            onError={() => setImgError(true)}
          />
        ) : (
          <>
            <span className="art-orbit" />
            <span className="art-icon">
              <Activity size={24} />
            </span>
          </>
        )}
        <span className="art-play">
          <Play size={11} fill="currentColor" />
        </span>
        <span className="art-time">
          <Clock3 size={12} />
          {exercise.duration}
        </span>
      </div>

      <div className="exercise-card-body">
        <div className="card-meta">
          <span className="category-pill">{exercise.category}</span>
          <span>{exercise.difficulty}</span>
        </div>
        <h3>{exercise.name}</h3>
        <p>{exercise.description}</p>
        <div className="exercise-card-foot">
          <span>{exercise.muscles.slice(0, 2).join(' · ')}</span>
          <span className="card-arrow">
            <ArrowUpRight size={15} />
          </span>
        </div>
      </div>
    </button>
  );
}
