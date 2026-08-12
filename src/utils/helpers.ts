import type { FoodEntry } from '../types';

export const MEALS = ['Breakfast', 'Lunch', 'Dinner', 'Snack'] as const;

export function formatDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

export function today(): string {
  return formatDate(new Date());
}

export function getLast7Days(): string[] {
  const days: string[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(formatDate(d));
  }
  return days;
}

export function daysUntilBirthday(birthdayStr: string): number | null {
  if (!birthdayStr) return null;
  const now = new Date();
  const [, mm, dd] = birthdayStr.split('-').map(Number);
  let next = new Date(now.getFullYear(), mm - 1, dd);
  if (next < now) next = new Date(now.getFullYear() + 1, mm - 1, dd);
  return Math.ceil((next.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function sumNutrient(
  entries: FoodEntry[],
  key: keyof FoodEntry
): number | null {
  let total = 0;
  let hasAny = false;
  for (const e of entries) {
    const v = e[key];
    if (typeof v === 'number') {
      total += v;
      hasAny = true;
    }
  }
  return hasAny ? parseFloat(total.toFixed(1)) : null;
}

export function displayVal(v: number | null, unit = ''): string {
  if (v === null) return 'Not available';
  return `${v}${unit}`;
}
