import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const exercisesPath = join(__dirname, 'exercises.json');

/**
 * Load exercise library synchronously once at startup so tools stay fast and deterministic.
 */
export function loadExercises() {
  const raw = readFileSync(exercisesPath, 'utf-8');
  return JSON.parse(raw);
}

const EXERCISES = loadExercises();

/**
 * Map common user phrasing / Arabic terms to canonical muscle groups in exercises.json.
 */
const MUSCLE_ALIASES = {
  chest: 'chest',
  pec: 'chest',
  pecs: 'chest',
  صدر: 'chest',
  الصدر: 'chest',
  back: 'back',
  lats: 'back',
  ظهر: 'back',
  الظهر: 'back',
  leg: 'legs',
  legs: 'legs',
  quads: 'legs',
  hamstrings: 'legs',
  رجل: 'legs',
  رجلين: 'legs',
  الأرجل: 'legs',
  glute: 'glutes',
  glutes: 'glutes',
  أرداف: 'glutes',
  الارداف: 'glutes',
  shoulder: 'shoulders',
  shoulders: 'shoulders',
  delts: 'shoulders',
  كتف: 'shoulders',
  اكتاف: 'shoulders',
  الأكتاف: 'shoulders',
  arm: 'arms',
  arms: 'arms',
  bicep: 'arms',
  biceps: 'arms',
  tricep: 'arms',
  triceps: 'arms',
  دراع: 'arms',
  ذراع: 'arms',
  باي: 'arms',
  تراي: 'arms',
  core: 'core',
  abs: 'core',
  بطن: 'core',
  البطن: 'core',
};

const LEVEL_ALIASES = {
  beginner: 'beginner',
  مبتدئ: 'beginner',
  مبتدئة: 'beginner',
  intermediate: 'intermediate',
  متوسط: 'intermediate',
  advanced: 'advanced',
  متقدم: 'advanced',
};

const GYM_EQUIPMENT = new Set(['dumbbells', 'barbell', 'cable', 'machine', 'bar', 'kettlebell']);

/**
 * Tool definitions passed to Claude Messages API.
 */
export const toolDefinitions = [
  {
    name: 'search_exercises',
    description:
      'Search GymGuide verified exercise library (exercises.json) by optional muscle group, equipment, and/or difficulty level. Always use this tool before explaining or listing exercises.',
    input_schema: {
      type: 'object',
      properties: {
        muscle: {
          type: 'string',
          description: 'Optional target muscle group (e.g. chest, back, legs, glutes, shoulders, arms, core).',
        },
        equipment: {
          type: 'string',
          description: 'Optional equipment filter: "none" (bodyweight), "gym" (any gym gear), or specific gear like "dumbbells", "barbell", "cable", "bar".',
        },
        level: {
          type: 'string',
          enum: ['beginner', 'intermediate', 'advanced'],
          description: 'Optional difficulty level.',
        },
      },
      additionalProperties: false,
    },
  },
  {
    name: 'generate_workout_plan',
    description:
      'Generate a structured weekly workout plan deterministically in code using only exercises from exercises.json, with sets and reps based on the goal.',
    input_schema: {
      type: 'object',
      properties: {
        goal: {
          type: 'string',
          enum: ['strength', 'muscle', 'fat_loss', 'fitness'],
          description: 'Training goal: strength, muscle, fat_loss, or fitness.',
        },
        level: {
          type: 'string',
          enum: ['beginner', 'intermediate', 'advanced'],
          description: 'User experience level.',
        },
        days: {
          type: 'integer',
          minimum: 2,
          maximum: 5,
          description: 'Number of workout days per week (2 to 5).',
        },
        equipment: {
          type: 'string',
          enum: ['none', 'gym'],
          description: 'Available equipment: "none" (bodyweight only) or "gym" (all equipment including bodyweight).',
        },
      },
      required: ['goal', 'level', 'days', 'equipment'],
      additionalProperties: false,
    },
  },
  {
    name: 'create_plan_request',
    description:
      'Submit a SIMULATED demo workout plan follow-up request. Call ONLY after the user has explicitly confirmed BOTH their name and the plan summary.',
    input_schema: {
      type: 'object',
      properties: {
        name: {
          type: 'string',
          description: 'User full or first name confirmed by the user.',
        },
        plan_summary: {
          type: 'string',
          description: 'Short summary of the workout plan confirmed by the user.',
        },
      },
      required: ['name', 'plan_summary'],
      additionalProperties: false,
    },
  },
];

function normalizeMuscle(raw) {
  if (!raw || typeof raw !== 'string') return '';
  const key = raw.trim().toLowerCase();
  return MUSCLE_ALIASES[key] ?? key;
}

function normalizeLevel(raw) {
  if (!raw || typeof raw !== 'string') return '';
  const key = raw.trim().toLowerCase();
  return LEVEL_ALIASES[key] ?? key;
}

/**
 * Filter exercises.json by muscle, equipment, and level.
 */
export function searchExercises({ muscle, equipment, level } = {}) {
  const targetMuscle = normalizeMuscle(muscle);
  const targetLevel = normalizeLevel(level);
  const targetEquipment = typeof equipment === 'string' ? equipment.trim().toLowerCase() : '';

  const matches = EXERCISES.filter((ex) => {
    if (targetMuscle) {
      const exMuscle = ex.muscle.toLowerCase();
      const exName = `${ex.name} ${ex.nameAr}`.toLowerCase();
      if (exMuscle !== targetMuscle && !exName.includes(targetMuscle)) {
        return false;
      }
    }

    if (targetLevel && ex.level.toLowerCase() !== targetLevel) {
      return false;
    }

    if (targetEquipment) {
      const exEq = ex.equipment.toLowerCase();
      if (targetEquipment === 'none' || targetEquipment === 'bodyweight') {
        if (exEq !== 'none') return false;
      } else if (targetEquipment === 'gym') {
        if (!GYM_EQUIPMENT.has(exEq) && exEq !== 'none') return false;
      } else if (exEq !== targetEquipment) {
        return false;
      }
    }

    return true;
  });

  return {
    count: matches.length,
    exercises: matches,
  };
}

const GOAL_PRESCRIPTIONS = {
  strength: { sets: 4, reps: '4-6 reps', rest: '2-3 min rest' },
  muscle: { sets: 3, reps: '8-12 reps', rest: '60-90 sec rest' },
  fat_loss: { sets: 3, reps: '12-15 reps', rest: '45-60 sec rest' },
  fitness: { sets: 3, reps: '10-12 reps', rest: '60 sec rest' },
};

const LEVEL_RANK = {
  beginner: 1,
  intermediate: 2,
  advanced: 3,
};

function getDayTemplates(days) {
  switch (days) {
    case 2:
      return [
        { title: 'Day 1 - Full Body A', muscles: ['Legs', 'Chest', 'Back', 'Core'] },
        { title: 'Day 2 - Full Body B', muscles: ['Glutes', 'Shoulders', 'Back', 'Arms'] },
      ];
    case 3:
      return [
        { title: 'Day 1 - Push (Chest, Shoulders, Arms)', muscles: ['Chest', 'Shoulders', 'Arms'] },
        { title: 'Day 2 - Pull (Back, Arms, Core)', muscles: ['Back', 'Arms', 'Core'] },
        { title: 'Day 3 - Legs & Core', muscles: ['Legs', 'Glutes', 'Core'] },
      ];
    case 4:
      return [
        { title: 'Day 1 - Upper Body A', muscles: ['Chest', 'Back', 'Shoulders'] },
        { title: 'Day 2 - Lower Body A', muscles: ['Legs', 'Glutes', 'Core'] },
        { title: 'Day 3 - Upper Body B', muscles: ['Back', 'Chest', 'Arms'] },
        { title: 'Day 4 - Lower Body B & Core', muscles: ['Legs', 'Glutes', 'Core'] },
      ];
    case 5:
    default:
      return [
        { title: 'Day 1 - Push', muscles: ['Chest', 'Shoulders', 'Arms'] },
        { title: 'Day 2 - Pull', muscles: ['Back', 'Arms'] },
        { title: 'Day 3 - Legs & Glutes', muscles: ['Legs', 'Glutes'] },
        { title: 'Day 4 - Upper Mixed', muscles: ['Chest', 'Back', 'Shoulders'] },
        { title: 'Day 5 - Lower & Core', muscles: ['Legs', 'Core'] },
      ];
  }
}

/**
 * Deterministically build a weekly workout plan in code using only exercises.json entries.
 */
export function generateWorkoutPlan({ goal, level, days, equipment }) {
  const normalizedGoal = GOAL_PRESCRIPTIONS[goal] ? goal : 'fitness';
  const normalizedLevel = LEVEL_RANK[level] ? level : 'beginner';
  const clampedDays = Math.min(5, Math.max(2, Number(days) || 3));
  const eqMode = equipment === 'gym' ? 'gym' : 'none';

  const maxRank = LEVEL_RANK[normalizedLevel];
  const prescription = GOAL_PRESCRIPTIONS[normalizedGoal];

  // Filter eligible exercises by equipment and difficulty ceiling.
  const pool = EXERCISES.filter((ex) => {
    const rankOk = (LEVEL_RANK[ex.level] ?? 1) <= maxRank;
    const eqOk = eqMode === 'none' ? ex.equipment === 'none' : true;
    return rankOk && eqOk;
  });

  // Prefer gym equipment first when eqMode === 'gym', falling back to bodyweight if needed.
  const sortForEquipment = (list) =>
    [...list].sort((a, b) => {
      if (eqMode === 'gym') {
        const aScore = a.equipment === 'none' ? 1 : 0;
        const bScore = b.equipment === 'none' ? 1 : 0;
        if (aScore !== bScore) return aScore - bScore;
      }
      return (LEVEL_RANK[b.level] ?? 1) - (LEVEL_RANK[a.level] ?? 1);
    });

  const usedCounts = new Map();
  const templates = getDayTemplates(clampedDays);

  const schedule = templates.map((dayTpl) => {
    const picked = [];
    const pickedIds = new Set();

    for (const targetMuscle of dayTpl.muscles) {
      const candidates = sortForEquipment(
        pool.filter((ex) => ex.muscle === targetMuscle && !pickedIds.has(ex.id)),
      ).sort((a, b) => (usedCounts.get(a.id) ?? 0) - (usedCounts.get(b.id) ?? 0));

      const chosen = candidates[0];
      if (chosen) {
        pickedIds.add(chosen.id);
        usedCounts.set(chosen.id, (usedCounts.get(chosen.id) ?? 0) + 1);
        picked.push({
          id: chosen.id,
          name: chosen.name,
          nameAr: chosen.nameAr,
          muscle: chosen.muscle,
          equipment: chosen.equipment,
          sets: prescription.sets,
          reps: chosen.id === 'forearm-plank' ? '30-45 sec hold' : prescription.reps,
          rest: prescription.rest,
        });
      }
    }

    // Backfill up to 3 exercises per day if a muscle group had no bodyweight match.
    if (picked.length < 3) {
      const backfill = sortForEquipment(pool.filter((ex) => !pickedIds.has(ex.id))).sort(
        (a, b) => (usedCounts.get(a.id) ?? 0) - (usedCounts.get(b.id) ?? 0),
      );
      for (const extra of backfill) {
        if (picked.length >= 3) break;
        pickedIds.add(extra.id);
        usedCounts.set(extra.id, (usedCounts.get(extra.id) ?? 0) + 1);
        picked.push({
          id: extra.id,
          name: extra.name,
          nameAr: extra.nameAr,
          muscle: extra.muscle,
          equipment: extra.equipment,
          sets: prescription.sets,
          reps: extra.id === 'forearm-plank' ? '30-45 sec hold' : prescription.reps,
          rest: prescription.rest,
        });
      }
    }

    return {
      day: dayTpl.title,
      exercises: picked,
    };
  });

  return {
    goal: normalizedGoal,
    level: normalizedLevel,
    daysPerWeek: clampedDays,
    equipment: eqMode,
    prescription,
    schedule,
    note: 'Built directly from GymGuide verified exercises.',
  };
}

/**
 * Simulated demo action creating a non-real plan follow-up request.
 */
export function createPlanRequest({ name, plan_summary }) {
  const cleanName = typeof name === 'string' ? name.trim() : '';
  const cleanSummary = typeof plan_summary === 'string' ? plan_summary.trim() : '';

  if (!cleanName || !cleanSummary) {
    return {
      error: 'Both confirmed name and plan_summary are required before creating a demo request.',
    };
  }

  const id = `GG-${Date.now().toString(36).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;

  return {
    status: 'confirmed_demo',
    id,
    name: cleanName,
    plan_summary: cleanSummary,
    label: 'Demo request - not a real booking',
  };
}

/**
 * Dispatch tool execution by tool name.
 */
export function executeTool(name, input = {}) {
  switch (name) {
    case 'search_exercises':
      return searchExercises(input);
    case 'generate_workout_plan':
      return generateWorkoutPlan(input);
    case 'create_plan_request':
      return createPlanRequest(input);
    default:
      return { error: `Unknown tool: ${name}` };
  }
}
