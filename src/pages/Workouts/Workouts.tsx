import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Dumbbell, RotateCcw, Search } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { PageIntro } from '../../components/shared/PageIntro/PageIntro';
import { InfoNotice } from '../../components/shared/InfoNotice/InfoNotice';
import { SearchBar } from '../../components/shared/SearchBar/SearchBar';
import { categories, exercises, type Exercise } from '../../data/exercises';
import { useWorkoutSearch } from '../../hooks/useWorkoutSearch';
import { CategoryFilter } from './components/CategoryFilter';
import { ExerciseCard } from './components/ExerciseCard';
import { ExerciseDetailsModal } from './components/ExerciseDetailsModal';
import './Workouts.css';

export function Workouts() {
  const { query, setQuery } = useWorkoutSearch();
  const [searchParams, setSearchParams] = useSearchParams();
  const [category, setCategory] = useState<(typeof categories)[number]>('All');
  const [selected, setSelected] = useState<Exercise | null>(null);

  useEffect(() => {
    const exerciseId = searchParams.get('exercise');
    if (!exerciseId) return;
    const match = exercises.find((item) => item.id === exerciseId);
    if (match) setSelected(match);
    const next = new URLSearchParams(searchParams);
    next.delete('exercise');
    setSearchParams(next, { replace: true });
  }, [searchParams, setSearchParams]);

  const filtered = useMemo(
    () =>
      exercises.filter(
        (item) =>
          (category === 'All' || item.category === category) &&
          `${item.name} ${item.description} ${item.muscles.join(' ')}`
            .toLowerCase()
            .includes(query.toLowerCase()),
      ),
    [category, query],
  );

  return (
    <div className="page-wrap">
      <PageIntro
        kicker="MOVE WITH INTENTION"
        title={
          <>
            The movement
            <br />
            <em>library.</em>
          </>
        }
        text="Clear, adaptable movement guides for strength, mobility and everyday energy."
        aside={
          <div className="library-badge">
            <span>{exercises.length}</span>
            <small>
              COACHING
              <br />
              GUIDES
            </small>
            <Dumbbell size={20} />
          </div>
        }
      />

      <InfoNotice text="Movement guides are illustrative coaching cues, not diagnostic or individualized instruction. Stop if anything feels sharp or unsafe." />

      <div className="library-tools">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Try “core” or “glutes”"
          ariaLabel="Search exercises"
        />
        <span className="result-count">
          {filtered.length} MOVEMENT{filtered.length === 1 ? '' : 'S'}
        </span>
      </div>

      <CategoryFilter selected={category} onSelect={setCategory} />

      {filtered.length ? (
        <div className="exercise-grid">
          {filtered.map((item) => (
            <ExerciseCard key={item.id} exercise={item} onOpen={setSelected} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Search size={24} />
          <h2>No movement found</h2>
          <p>Try another keyword or choose a different category.</p>
          <button
            className="text-link"
            onClick={() => {
              setQuery('');
              setCategory('All');
            }}
            type="button"
          >
            Reset filters <RotateCcw size={14} />
          </button>
        </div>
      )}

      <AnimatePresence>
        {selected && <ExerciseDetailsModal exercise={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </div>
  );
}
