export type ExerciseCategory = 'Strength' | 'Cardio' | 'Core' | 'Flexibility' | 'Yoga' | 'Pilates' | 'Full body';
export type DemoKind = 'squat' | 'row' | 'press' | 'walk' | 'core' | 'plank' | 'stretch' | 'yoga' | 'pilates' | 'circuit';

export type Exercise = {
  id: string;
  name: string;
  category: ExerciseCategory;
  description: string;
  muscles: string[];
  equipment: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  prescription: string;
  demo: DemoKind;
  instructions: string[];
  mistakes: string[];
  safety: string;
};

export const categories: Array<'All' | ExerciseCategory> = ['All', 'Strength', 'Cardio', 'Core', 'Flexibility', 'Yoga', 'Pilates', 'Full body'];

export const exercises: Exercise[] = [
  {
    id: 'goblet-squat', name: 'Goblet squat', category: 'Strength', description: 'A controlled squat variation that builds lower-body strength and movement confidence.',
    muscles: ['Quadriceps', 'Glutes', 'Core'], equipment: 'One dumbbell or kettlebell', difficulty: 'Beginner', duration: '8 min', prescription: '3 sets · 8–12 reps', demo: 'squat',
    instructions: ['Hold the weight close to your chest with elbows angled down.', 'Set feet around shoulder width and brace gently through your trunk.', 'Sit between your hips while keeping the whole foot grounded.', 'Stand by pressing the floor away; finish tall without locking your knees.'],
    mistakes: ['Letting the heels lift', 'Rushing the descent', 'Allowing the knees to collapse inward'], safety: 'Use a comfortable range of motion. Stop if you feel sharp pain, dizziness, or unusual shortness of breath.'
  },
  {
    id: 'dumbbell-row', name: 'Supported dumbbell row', category: 'Strength', description: 'A back-focused pull with a stable support position.',
    muscles: ['Upper back', 'Lats', 'Biceps'], equipment: 'Dumbbell and bench or stable support', difficulty: 'Beginner', duration: '7 min', prescription: '3 sets · 8–12 reps per side', demo: 'row',
    instructions: ['Support one hand on a stable bench and keep your spine long.', 'Let the working arm hang beneath the shoulder.', 'Pull the elbow toward your hip without twisting your torso.', 'Lower the weight with control and repeat before changing sides.'],
    mistakes: ['Rotating the trunk to lift', 'Shrugging the shoulder toward the ear', 'Using momentum'], safety: 'Choose a load you can control. Keep support surfaces stable and stop for sharp shoulder or back pain.'
  },
  {
    id: 'incline-push-up', name: 'Incline push-up', category: 'Strength', description: 'An adjustable pressing exercise using a stable raised surface.',
    muscles: ['Chest', 'Shoulders', 'Triceps', 'Core'], equipment: 'Stable bench or counter', difficulty: 'Beginner', duration: '6 min', prescription: '3 sets · 6–12 reps', demo: 'press',
    instructions: ['Place hands on a secure raised surface, a little wider than your shoulders.', 'Walk feet back and keep your head, hips, and heels aligned.', 'Bend elbows as your chest moves toward the surface.', 'Press away smoothly while keeping your trunk steady.'],
    mistakes: ['Letting the hips sag', 'Flaring elbows straight out', 'Using an unstable surface'], safety: 'Use a secure, non-slippery support and a height that lets you move comfortably.'
  },
  {
    id: 'brisk-walk', name: 'Brisk walk intervals', category: 'Cardio', description: 'A low-barrier aerobic session with effort you can adjust in real time.',
    muscles: ['Legs', 'Cardiovascular system'], equipment: 'Comfortable shoes', difficulty: 'Beginner', duration: '20 min', prescription: '5 min easy · 6 × (1 min brisk / 1 min easy)', demo: 'walk',
    instructions: ['Begin with an easy five-minute warm-up.', 'Alternate one brisk minute with one comfortable recovery minute.', 'Keep your shoulders relaxed and use a pace you can sustain.', 'Cool down gently and let breathing return toward baseline.'],
    mistakes: ['Starting at an unsustainable pace', 'Ignoring heat, terrain, or fatigue', 'Skipping the warm-up'], safety: 'Choose a safe route and adjust to weather, health conditions, and personal comfort. Stop for concerning symptoms.'
  },
  {
    id: 'dead-bug', name: 'Dead bug', category: 'Core', description: 'A controlled trunk-stability exercise performed on your back.',
    muscles: ['Deep core', 'Hip flexors'], equipment: 'Mat optional', difficulty: 'Beginner', duration: '5 min', prescription: '2–3 sets · 6–10 slow reps per side', demo: 'core',
    instructions: ['Lie on your back with arms raised and knees bent above your hips.', 'Exhale gently and keep your trunk steady.', 'Reach one arm overhead as the opposite leg moves away.', 'Return smoothly and alternate sides without forcing your back flat.'],
    mistakes: ['Moving too quickly', 'Letting the ribs flare', 'Choosing a range that strains the back'], safety: 'Reduce the range or pause if your back or neck feels uncomfortable.'
  },
  {
    id: 'forearm-plank', name: 'Forearm plank', category: 'Core', description: 'An isometric trunk exercise with an adjustable hold time.',
    muscles: ['Core', 'Shoulders'], equipment: 'Mat optional', difficulty: 'Intermediate', duration: '4 min', prescription: '3 holds · 15–40 sec', demo: 'plank',
    instructions: ['Set elbows beneath shoulders and extend your legs behind you.', 'Press the floor away and keep a comfortable straight line through your body.', 'Breathe steadily rather than holding your breath.', 'End the hold before your form changes.'],
    mistakes: ['Dropping the hips', 'Holding the breath', 'Continuing after form breaks down'], safety: 'Use a knees-down variation if more comfortable; stop if discomfort develops.'
  },
  {
    id: 'hip-flexor-stretch', name: 'Half-kneeling hip stretch', category: 'Flexibility', description: 'A gentle mobility position for the front of the hip.',
    muscles: ['Hip flexors', 'Quadriceps'], equipment: 'Mat optional', difficulty: 'Beginner', duration: '4 min', prescription: '2 holds · 20–30 sec per side', demo: 'stretch',
    instructions: ['Kneel on a padded surface with one foot planted in front.', 'Stand tall and lightly brace your abdomen.', 'Shift your pelvis forward slightly until you feel a mild stretch.', 'Breathe calmly, then switch sides without bouncing.'],
    mistakes: ['Arching the lower back', 'Forcing a deep stretch', 'Bouncing at end range'], safety: 'Keep the stretch gentle and pain-free. Add padding or choose a standing alternative if kneeling is uncomfortable.'
  },
  {
    id: 'sunrise-flow', name: 'Sunrise mobility flow', category: 'Yoga', description: 'A slow, adaptable sequence that links breathing with comfortable movement.',
    muscles: ['Full body', 'Shoulders', 'Hips'], equipment: 'Mat optional', difficulty: 'Beginner', duration: '8 min', prescription: '3–5 calm rounds', demo: 'yoga',
    instructions: ['Stand comfortably and take a few easy breaths.', 'Reach upward only as far as feels comfortable.', 'Hinge at the hips and bend your knees as needed to fold.', 'Step back to a supported lunge and return to standing at an unhurried pace.'],
    mistakes: ['Forcing flexibility', 'Holding the breath', 'Moving through pain to match a shape'], safety: 'Adapt or skip any position that causes pain, dizziness, or balance concerns.'
  },
  {
    id: 'pilates-bridge', name: 'Pilates bridge', category: 'Pilates', description: 'A measured spinal-articulation and hip-extension sequence.',
    muscles: ['Glutes', 'Hamstrings', 'Core'], equipment: 'Mat optional', difficulty: 'Beginner', duration: '6 min', prescription: '2–3 sets · 8–10 slow reps', demo: 'pilates',
    instructions: ['Lie on your back with knees bent and feet planted comfortably.', 'Exhale and gently lift your hips without pushing into pain.', 'Pause briefly while keeping your ribs relaxed.', 'Lower slowly with control and reset your breathing.'],
    mistakes: ['Overarching the back', 'Pressing through the neck', 'Moving faster than you can control'], safety: 'Keep the range small and comfortable; stop if you feel neck, back, or hip pain.'
  },
  {
    id: 'full-body-circuit', name: 'Bodyweight full-body circuit', category: 'Full body', description: 'A flexible movement circuit with rest built in and no equipment requirement.',
    muscles: ['Legs', 'Chest', 'Back', 'Core'], equipment: 'None; chair optional', difficulty: 'Intermediate', duration: '12 min', prescription: '2 rounds · 30 sec work / 30 sec rest', demo: 'circuit',
    instructions: ['Cycle through sit-to-stands, incline push-ups, and alternating step-backs.', 'Work at an effort that still allows controlled technique.', 'Rest or modify whenever needed.', 'Finish with easy movement and a gradual cool-down.'],
    mistakes: ['Treating the circuit as a race', 'Skipping recovery intervals', 'Using a painful range or unstable chair'], safety: 'Adjust movement and pace to your needs. Rest freely; this sample circuit is not a medical prescription.'
  }
];
