import type { StepEntry, FoodEntry, HabitEntry, Settings } from '../types';

const KEYS = {
  steps: 'bft_steps',
  food: 'bft_food',
  habits: 'bft_habits',
  settings: 'bft_settings',
};

// --- Helpers ---
function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function save<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

// --- Steps ---
export function getSteps(): StepEntry[] {
  return load<StepEntry[]>(KEYS.steps, []);
}

export function saveStep(entry: StepEntry): void {
  const all = getSteps().filter((s) => s.id !== entry.id);
  save(KEYS.steps, [entry, ...all].sort((a, b) => b.date.localeCompare(a.date)));
}

export function deleteStep(id: string): void {
  save(KEYS.steps, getSteps().filter((s) => s.id !== id));
}

// --- Food ---
export function getFoodEntries(): FoodEntry[] {
  return load<FoodEntry[]>(KEYS.food, []);
}

export function saveFoodEntry(entry: FoodEntry): void {
  const all = getFoodEntries().filter((f) => f.id !== entry.id);
  save(KEYS.food, [entry, ...all].sort((a, b) => b.date.localeCompare(a.date)));
}

export function deleteFoodEntry(id: string): void {
  save(KEYS.food, getFoodEntries().filter((f) => f.id !== id));
}

// --- Habits ---
export function getHabits(): HabitEntry[] {
  return load<HabitEntry[]>(KEYS.habits, []);
}

export function saveHabit(entry: HabitEntry): void {
  const all = getHabits().filter((h) => h.date !== entry.date);
  save(KEYS.habits, [entry, ...all].sort((a, b) => b.date.localeCompare(a.date)));
}

// --- Settings ---
const DEFAULT_SETTINGS: Settings = {
  birthday: '',
  dailyStepGoal: 10000,
  dailyCalorieGoal: 2000,
};

export function getSettings(): Settings {
  return load<Settings>(KEYS.settings, DEFAULT_SETTINGS);
}

export function saveSettings(s: Settings): void {
  save(KEYS.settings, s);
}
