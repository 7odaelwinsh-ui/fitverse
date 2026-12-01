export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

export function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

export function toggleListItem<T>(item: T, list: T[]): T[] {
  return list.includes(item) ? list.filter((entry) => entry !== item) : [...list, item];
}
