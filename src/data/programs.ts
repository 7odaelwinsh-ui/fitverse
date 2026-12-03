import type { TrainingGoal, TrainingLevel, Weekday } from '../types';

export interface FeaturedProgram {
  id: string;
  label: string;
  title: string;
  text: string;
  iconKey: 'dumbbell' | 'moveUpRight' | 'footprints';
  level: TrainingLevel;
  goal: TrainingGoal;
  days: Weekday[];
  equipment: string[];
}

export const featuredPrograms: FeaturedProgram[] = [
  {
    id: 'strength-foundations',
    label: '04 WEEKS · BEGINNER',
    title: 'Strength foundations',
    text: 'A measured introduction to foundational strength patterns.',
    iconKey: 'dumbbell',
    level: 'Beginner',
    goal: 'Build strength',
    days: ['Mon', 'Wed', 'Fri'],
    equipment: ['Dumbbells', 'Mat'],
  },
  {
    id: 'mobility-reset',
    label: '03 WEEKS · ALL LEVELS',
    title: 'Mobility reset',
    text: 'Short, low-pressure sessions for comfortable range of motion.',
    iconKey: 'moveUpRight',
    level: 'Beginner',
    goal: 'Move with ease',
    days: ['Tue', 'Thu', 'Sat'],
    equipment: ['Mat', 'Bands'],
  },
  {
    id: 'energy-rhythm',
    label: '03 WEEKS · BEGINNER',
    title: 'Energy & rhythm',
    text: 'A gradual, adaptable mix of walking and recovery days.',
    iconKey: 'footprints',
    level: 'Beginner',
    goal: 'Feel more energized',
    days: ['Mon', 'Wed', 'Fri', 'Sun'],
    equipment: ['Bodyweight'],
  },
];

export function getFeaturedProgram(id: string | null | undefined): FeaturedProgram | null {
  if (!id) return null;
  return featuredPrograms.find((program) => program.id === id) ?? null;
}
