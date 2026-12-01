import { useCallback, useEffect, useState } from 'react';
import { storageService } from '../services/storageService';

const WORKOUT_SEARCH_EVENT = 'fitverse:workout-search';

export function useWorkoutSearch() {
  const [query, setQueryState] = useState<string>(() => storageService.getWorkoutSearch());

  const setQuery = useCallback((next: string) => {
    setQueryState(next);
    storageService.setWorkoutSearch(next);
    window.dispatchEvent(new CustomEvent<string>(WORKOUT_SEARCH_EVENT, { detail: next }));
  }, []);

  useEffect(() => {
    const onSearchUpdate = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      setQueryState(customEvent.detail ?? storageService.getWorkoutSearch());
    };
    window.addEventListener(WORKOUT_SEARCH_EVENT, onSearchUpdate);
    return () => window.removeEventListener(WORKOUT_SEARCH_EVENT, onSearchUpdate);
  }, []);

  return { query, setQuery };
}
