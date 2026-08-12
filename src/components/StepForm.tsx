import { useState } from 'react';
import { saveStep } from '../services/storage';
import { today, generateId } from '../utils/helpers';

interface Props {
  onSave: () => void;
}

export default function StepForm({ onSave }: Props) {
  const [date, setDate] = useState(today());
  const [steps, setSteps] = useState('');

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const n = parseInt(steps, 10);
    if (isNaN(n) || n < 0) return;
    saveStep({ id: generateId(), date, steps: n });
    setSteps('');
    onSave();
  }

  return (
    <section className="card">
      <h2>👟 Log Steps</h2>
      <form onSubmit={submit} className="form-grid">
        <label>
          Date
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
        </label>
        <label>
          Steps
          <input
            type="number"
            value={steps}
            onChange={(e) => setSteps(e.target.value)}
            min={0}
            placeholder="e.g. 8500"
            required
          />
        </label>
        <button type="submit" className="btn-primary">
          Save Steps
        </button>
      </form>
    </section>
  );
}
