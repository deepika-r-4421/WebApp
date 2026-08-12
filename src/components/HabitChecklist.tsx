import { useState, useEffect } from 'react';
import { getHabits, saveHabit } from '../services/storage';
import { today, generateId } from '../utils/helpers';
import type { HabitEntry } from '../types';

interface Props {
  onSave: () => void;
}

const HABITS: { key: keyof Omit<HabitEntry, 'id' | 'date'>; label: string; emoji: string }[] = [
  { key: 'workout', label: 'Workout', emoji: '💪' },
  { key: 'water', label: 'Drink enough water', emoji: '💧' },
  { key: 'sleep', label: 'Good sleep (7h+)', emoji: '😴' },
  { key: 'stepsGoal', label: 'Hit step goal', emoji: '👟' },
];

export default function HabitChecklist({ onSave }: Props) {
  const [entry, setEntry] = useState<HabitEntry>(() => {
    const todayDate = today();
    const existing = getHabits().find((h) => h.date === todayDate);
    return existing ?? { id: generateId(), date: todayDate, workout: false, water: false, sleep: false, stepsGoal: false };
  });

  useEffect(() => {
    const todayDate = today();
    const existing = getHabits().find((h) => h.date === todayDate);
    if (existing) setEntry(existing);
  }, []);

  function toggle(key: keyof Omit<HabitEntry, 'id' | 'date'>) {
    const updated = { ...entry, [key]: !entry[key] };
    setEntry(updated);
    saveHabit(updated);
    onSave();
  }

  return (
    <section className="card">
      <h2>✅ Today's Habits</h2>
      <ul className="habit-list">
        {HABITS.map(({ key, label, emoji }) => (
          <li key={key} className={`habit-item ${entry[key] ? 'done' : ''}`}>
            <button onClick={() => toggle(key)} className="habit-btn" aria-label={label}>
              <span className="habit-check">{entry[key] ? '✔' : '○'}</span>
              {emoji} {label}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
