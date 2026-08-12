import type { HabitEntry } from '../types';

export function allHabitsDone(entry: HabitEntry): boolean {
  return entry.workout && entry.water && entry.sleep && entry.stepsGoal;
}

export interface StreakResult {
  current: number;
  longest: number;
}

export function computeStreaks(habits: HabitEntry[]): StreakResult {
  const today = new Date().toISOString().slice(0, 10);

  const doneSet = new Set(habits.filter(allHabitsDone).map((h) => h.date));

  // Current streak: count backward from today (or yesterday if today not done)
  let current = 0;
  const d = new Date();
  if (!doneSet.has(today)) d.setDate(d.getDate() - 1);
  for (let i = 0; i < 365; i++) {
    const ds = d.toISOString().slice(0, 10);
    if (!doneSet.has(ds)) break;
    current++;
    d.setDate(d.getDate() - 1);
  }

  // Longest streak over all history
  const sortedDates = Array.from(doneSet).sort();
  let longest = 0;
  let cur = 0;
  let prev: string | null = null;
  for (const dt of sortedDates) {
    if (prev) {
      const diff =
        (new Date(dt).getTime() - new Date(prev).getTime()) / (1000 * 60 * 60 * 24);
      cur = diff === 1 ? cur + 1 : 1;
    } else {
      cur = 1;
    }
    if (cur > longest) longest = cur;
    prev = dt;
  }

  return { current, longest };
}
