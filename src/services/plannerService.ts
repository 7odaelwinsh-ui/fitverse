import { baseWeekSessions, weekdays } from '../data/planner';
import type { PlannedDay, TrainingGoal, TrainingLevel, Weekday } from '../types';

export function buildWeeklySchedule(
  level: TrainingLevel,
  goal: TrainingGoal,
  selectedDays: Weekday[],
  equipment: string[],
): PlannedDay[] {
  return weekdays.map((day, index) => {
    const active = selectedDays.includes(day);
    const focusSession =
      goal === 'Move with ease'
        ? 'Mobility & flexibility'
        : goal === 'Feel more energized'
          ? 'Easy cardio & reset'
          : goal === 'Build a steady routine'
            ? 'Steady movement session'
            : baseWeekSessions[index];

    const sessionName = active
      ? level === 'Advanced' && index % 2 === 0
        ? `Progressive ${focusSession.toLowerCase()}`
        : level === 'Intermediate' && index % 2 === 0
          ? `Balanced ${focusSession.toLowerCase()}`
          : focusSession
      : 'Rest day';

    const equipmentSummary = equipment.length ? equipment.slice(0, 2).join(' + ') : 'Bodyweight';
    const detail = active
      ? index % 2
        ? 'Move at your pace'
        : `${level} · ${equipmentSummary}`
      : 'No workout planned';

    return {
      day,
      active,
      sessionName,
      detail,
    };
  });
}
