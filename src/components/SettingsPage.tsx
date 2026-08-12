import { useState } from 'react';
import { getSettings, saveSettings } from '../services/storage';

export default function SettingsPage() {
  const [form, setForm] = useState(getSettings);
  const [saved, setSaved] = useState(false);

  function handle(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((f) => ({
      ...f,
      [name]: name === 'birthday' ? value : Number(value),
    }));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    saveSettings(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <section className="card">
      <h2>⚙️ Settings</h2>
      <form onSubmit={submit} className="form-grid">
        <label>
          Birthday
          <input type="date" name="birthday" value={form.birthday} onChange={handle} />
        </label>
        <label>
          Daily Step Goal
          <input
            type="number"
            name="dailyStepGoal"
            value={form.dailyStepGoal}
            min={1}
            onChange={handle}
          />
        </label>
        <label>
          Daily Calorie Goal (kcal)
          <input
            type="number"
            name="dailyCalorieGoal"
            value={form.dailyCalorieGoal}
            min={1}
            onChange={handle}
          />
        </label>
        <button type="submit" className="btn-primary">
          Save Settings
        </button>
        {saved && <span className="success-msg">✓ Saved!</span>}
      </form>
    </section>
  );
}
