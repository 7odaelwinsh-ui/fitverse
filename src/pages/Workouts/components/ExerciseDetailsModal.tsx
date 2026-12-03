import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  Award,
  Check,
  Clock3,
  Dumbbell,
  Info,
  Play,
  Plus,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { Modal } from '../../../components/common/Modal/Modal';
import { MiniLabel } from '../../../components/shared/MiniLabel/MiniLabel';
import { useAuth } from '../../../context/AuthContext';
import { demoMotion, type Exercise } from '../../../data/exercises';
import { storageService } from '../../../services/storageService';
import { createSession, hasSessionToday } from '../../../services/trackingService';
import { getTodayKey, parseDurationMinutes } from '../../../utils/date';
import { padTwo } from '../../../utils/helpers';

interface ExerciseDetailsModalProps {
  exercise: Exercise;
  onClose: () => void;
}

const coachPhases = ['Set up', 'Move with control', 'Reset & breathe'];

export function ExerciseDetailsModal({ exercise, onClose }: ExerciseDetailsModalProps) {
  const { user } = useAuth();
  const [logged, setLogged] = useState(() =>
    user ? hasSessionToday(storageService.getSessions(user.email), exercise.id) : false,
  );

  const handleLog = () => {
    if (!user) return;
    storageService.addSession(
      user.email,
      createSession({
        date: getTodayKey(),
        name: exercise.name,
        focus: exercise.category,
        durationMin: parseDurationMinutes(exercise.duration),
        source: 'workout',
        exerciseId: exercise.id,
        notes: '',
      }),
    );
    setLogged(true);
  };

  return (
    <Modal
      ariaLabel={`${exercise.name} details`}
      closeAriaLabel="Close exercise details"
      onClose={onClose}
    >
      <div className="detail-hero">
        <div className={`detail-demo art-${exercise.demo}`}>
          <span className="demo-ring" />
          <motion.div
            className="demo-figure"
            animate={demoMotion[exercise.demo]}
            transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Activity size={49} strokeWidth={1.5} />
          </motion.div>
          <span className="demo-loop">
            <Play size={12} fill="currentColor" /> MOTION GUIDE
          </span>
        </div>

        <div className="detail-title">
          <span className="category-pill">{exercise.category}</span>
          <h2>{exercise.name}</h2>
          <p>{exercise.description}</p>
          <div className="detail-facts">
            <span>
              <Clock3 size={14} />
              {exercise.duration}
            </span>
            <span>
              <Award size={14} />
              {exercise.difficulty}
            </span>
            <span>
              <Dumbbell size={14} />
              {exercise.equipment}
            </span>
          </div>
        </div>
      </div>

      <div className="detail-body">
        <div>
          <h3>How to move</h3>
          <ol className="instruction-list">
            {exercise.instructions.map((step, index) => (
              <li key={step}>
                <span>{padTwo(index + 1)}</span>
                {step}
              </li>
            ))}
          </ol>

          <div className="coach-phases">
            {coachPhases.map((phase, index) => (
              <div key={phase} className="coach-phase">
                <span>0{index + 1}</span>
                {phase}
              </div>
            ))}
          </div>
        </div>

        <aside className="detail-aside">
          <div>
            <MiniLabel icon={<Target size={14} />}>TARGETS</MiniLabel>
            <p>{exercise.muscles.join(' · ')}</p>
          </div>
          <div>
            <MiniLabel icon={<Dumbbell size={14} />}>EQUIPMENT</MiniLabel>
            <p>{exercise.equipment}</p>
          </div>
          <div>
            <MiniLabel icon={<Info size={14} />}>COMMON MISTAKES</MiniLabel>
            <ul>
              {exercise.mistakes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="safety-note">
            <ShieldCheck size={16} />
            <p>
              <b>Move safely.</b> {exercise.safety}
            </p>
          </div>
        </aside>
      </div>

      <div className="detail-actions">
        <button className="button" type="button" onClick={handleLog} disabled={logged || !user}>
          {logged ? (
            <>
              <Check size={15} /> Added to progress
            </>
          ) : (
            <>
              <Plus size={15} /> Log this workout
            </>
          )}
        </button>
        <span>
          {logged
            ? "Today's session is saved to your progress."
            : "Saves today's session to your progress tracker."}
        </span>
      </div>

      <div className="detail-bottom">
        <span>
          <Info size={14} />
          Movement guide is illustrative; it is not individualized coaching.
        </span>
        <strong>{exercise.prescription}</strong>
      </div>
    </Modal>
  );
}
