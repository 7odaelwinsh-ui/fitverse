import type { FaqItem, NutritionArticleData } from '../types';

export const nutrientTiles = [
  {
    title: 'Macronutrients',
    tag: 'THE BUILDING BLOCKS',
    text: 'Carbohydrate, protein and fat each play roles in energy, structure and normal body function.',
    iconKey: 'zap' as const,
  },
  {
    title: 'Micronutrients',
    tag: 'SMALL, ESSENTIAL',
    text: 'Vitamins and minerals support many body processes. Needs depend on age, life stage and health.',
    iconKey: 'sparkles' as const,
  },
  {
    title: 'Hydration',
    tag: 'NOTICE THE CONTEXT',
    text: 'Thirst, activity, heat and health can all affect fluid needs. Avoid forcing a one-size target.',
    iconKey: 'droplets' as const,
  },
];

export const recoveryFoundations = [
  {
    tag: 'SLEEP',
    title: 'Make room to restore.',
    text: 'A regular wind-down routine can support consistent rest. Seek personalized advice if sleep problems persist.',
    iconKey: 'moon' as const,
  },
  {
    tag: 'RECOVERY',
    title: "Adjust, don't push through.",
    text: 'Rest days and lighter sessions help make training more adaptable. Pain or unusual symptoms deserve attention.',
    iconKey: 'heartPulse' as const,
  },
  {
    tag: 'NOURISHMENT',
    title: 'Choose what sustains you.',
    text: 'Enjoyment, access, culture and health all belong in a realistic approach to eating.',
    iconKey: 'apple' as const,
  },
];

export const nutritionArticles: NutritionArticleData[] = [
  {
    id: 'balanced-plate',
    label: 'NUTRITION BASICS',
    title: 'A balanced plate, without the math',
    desc: 'A practical way to bring variety and satisfaction to everyday meals.',
  },
  {
    id: 'hydration-context',
    label: 'HYDRATION',
    title: 'Hydrate with your day in mind',
    desc: 'Activity, temperature and health all shape what feels right.',
  },
  {
    id: 'quiet-sleep',
    label: 'RECOVERY',
    title: 'The quiet value of a good night',
    desc: 'Sleep and rest are part of how your body restores between sessions.',
  },
];

export const nutritionFaqItems: FaqItem[] = [
  {
    q: 'Do I need to track every macro?',
    a: 'No. Tracking can be useful for some people, but it is optional. Many people prefer consistent meals, a variety of foods and noticing hunger and fullness cues.',
  },
  {
    q: 'How much water should I drink?',
    a: 'Hydration needs vary with body size, activity, climate, health and food intake. Use thirst and context as guides; medical conditions may change fluid needs.',
  },
  {
    q: 'Does recovery count as training?',
    a: 'Recovery supports adaptation. Sleep, rest days, regular meals and adjusting effort when fatigued all belong in a sustainable training routine.',
  },
];
