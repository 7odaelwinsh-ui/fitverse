export const weekPreviewDays = [
  { letter: 'M', done: true, label: 'Strength', isRest: false },
  { letter: 'T', done: false, label: 'Open', isRest: false },
  { letter: 'W', done: true, label: 'Walk', isRest: false },
  { letter: 'T', done: false, label: 'Open', isRest: false },
  { letter: 'F', done: true, label: 'Core', isRest: false },
  { letter: 'S', done: false, label: 'Open', isRest: false },
  { letter: 'S', done: false, label: 'Rest', isRest: true },
] as const;

export const energyLevels = ['Low', 'Steady', 'High'] as const;

export const featuredProgramsData = [
  {
    label: '04 WEEKS · BEGINNER',
    title: 'Strength foundations',
    text: 'A measured introduction to foundational strength patterns.',
    iconKey: 'dumbbell' as const,
  },
  {
    label: '03 WEEKS · ALL LEVELS',
    title: 'Mobility reset',
    text: 'Short, low-pressure sessions for comfortable range of motion.',
    iconKey: 'moveUpRight' as const,
  },
  {
    label: '03 WEEKS · BEGINNER',
    title: 'Energy & rhythm',
    text: 'A gradual, adaptable mix of walking and recovery days.',
    iconKey: 'footprints' as const,
  },
];
