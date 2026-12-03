import type { Weekday } from '../types';

const WEEKDAY_BY_INDEX: Weekday[] = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function toDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getTodayKey(): string {
  return toDateKey(new Date());
}

export function parseDateKey(key: string): Date {
  const [year, month, day] = key.split('-').map(Number);
  return new Date(year || 1970, (month || 1) - 1, day || 1, 12, 0, 0, 0);
}

export function addDays(date: Date, amount: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + amount);
  return next;
}

export function startOfWeek(date = new Date()): Date {
  const start = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12, 0, 0, 0);
  const day = start.getDay();
  const offset = day === 0 ? -6 : 1 - day;
  start.setDate(start.getDate() + offset);
  return start;
}

export function getWeekdayShort(date = new Date()): Weekday {
  return WEEKDAY_BY_INDEX[date.getDay()];
}

export interface WeekDayInfo {
  key: string;
  weekday: Weekday;
  letter: string;
  date: Date;
}

export function getWeekDays(date = new Date()): WeekDayInfo[] {
  const start = startOfWeek(date);
  return Array.from({ length: 7 }, (_, index) => {
    const current = addDays(start, index);
    const weekday = getWeekdayShort(current);
    return {
      key: toDateKey(current),
      weekday,
      letter: weekday.slice(0, 1),
      date: current,
    };
  });
}

export interface DateRange {
  startKey: string;
  endKey: string;
}

export function getWeekRange(date = new Date()): DateRange {
  const days = getWeekDays(date);
  return { startKey: days[0].key, endKey: days[6].key };
}

export function getMonthRange(date = new Date()): DateRange {
  return {
    startKey: toDateKey(new Date(date.getFullYear(), date.getMonth(), 1)),
    endKey: toDateKey(new Date(date.getFullYear(), date.getMonth() + 1, 0)),
  };
}

export function isDateKeyInRange(key: string, startKey: string, endKey: string): boolean {
  return key >= startKey && key <= endKey;
}

export interface WeekRange extends DateRange {
  label: string;
  shortLabel: string;
}

export function getLastWeekRanges(count = 8, date = new Date()): WeekRange[] {
  const currentStart = startOfWeek(date);
  return Array.from({ length: count }, (_, index) => {
    const start = addDays(currentStart, (index - (count - 1)) * 7);
    const end = addDays(start, 6);
    return {
      startKey: toDateKey(start),
      endKey: toDateKey(end),
      label: `W${index + 1}`,
      shortLabel: new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
      }).format(start),
    };
  });
}

export function formatSessionDate(key: string): string {
  const todayKey = getTodayKey();
  if (key === todayKey) return 'Today';
  if (key === toDateKey(addDays(new Date(), -1))) return 'Yesterday';

  return new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(parseDateKey(key));
}

export function formatFullDate(key: string): string {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(parseDateKey(key));
}

export function formatDuration(minutes: number): string {
  return `${Math.max(1, Math.round(minutes))} min`;
}

export function parseDurationMinutes(value: string): number {
  const match = value.match(/\d+/);
  return match ? Math.max(5, Number(match[0])) : 20;
}

export function getDayName(date = new Date()): string {
  return new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(date);
}

export function getTimeOfDay(date = new Date()): string {
  const hour = date.getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}
