import { buildWeeklySchedule } from './plannerService';
import type { SavedPlan, WorkoutSession } from '../types';
import { getTodayKey, getWeekdayShort, isDateKeyInRange } from '../utils/date';

type NewSession = Omit<WorkoutSession, 'id' | 'createdAt'>;

export function createSession(input: NewSession): WorkoutSession {
  return {
    ...input,
    id: `ses_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    createdAt: new Date().toISOString(),
  };
}

export interface SessionSummary {
  count: number;
  minutes: number;
  activeDays: number;
  sessions: WorkoutSession[];
}

export function summarizeSessions(
  sessions: WorkoutSession[],
  startKey: string,
  endKey: string,
): SessionSummary {
  const inRange = sessions.filter((session) =>
    isDateKeyInRange(session.date, startKey, endKey),
  );
  return {
    count: inRange.length,
    minutes: inRange.reduce((total, session) => total + session.durationMin, 0),
    activeDays: new Set(inRange.map((session) => session.date)).size,
    sessions: inRange,
  };
}

export function getTodayPlanSession(plan: SavedPlan | null): string {
  if (!plan) return '';
  const schedule = buildWeeklySchedule(plan.level, plan.goal, plan.days, plan.equipment);
  const today = getWeekdayShort();
  return schedule.find((day) => day.day === today && day.active)?.sessionName ?? '';
}

export function hasSessionToday(sessions: WorkoutSession[], exerciseId?: string): boolean {
  const todayKey = getTodayKey();
  return sessions.some(
    (session) =>
      session.date === todayKey && (!exerciseId || session.exerciseId === exerciseId),
  );
}
