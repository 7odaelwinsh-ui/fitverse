export type ExerciseCategory =
  | 'Strength'
  | 'Cardio'
  | 'Core'
  | 'Flexibility'
  | 'Yoga'
  | 'Pilates'
  | 'Full body';

export type DemoKind =
  | 'squat'
  | 'row'
  | 'press'
  | 'walk'
  | 'core'
  | 'plank'
  | 'stretch'
  | 'yoga'
  | 'pilates'
  | 'circuit';

export type ExerciseDifficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export interface Exercise {
  id: string;
  name: string;
  category: ExerciseCategory;
  description: string;
  muscles: string[];
  equipment: string;
  difficulty: ExerciseDifficulty;
  duration: string;
  prescription: string;
  demo: DemoKind;
  image: string;
  instructions: string[];
  mistakes: string[];
  safety: string;
}

export type DemoMotionPreset = {
  x?: number[];
  y?: number[];
  rotate?: number[];
  scale?: number[];
};
