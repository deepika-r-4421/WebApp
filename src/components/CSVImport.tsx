import { useState, useRef } from 'react';
import { saveFoodEntry } from '../services/storage';
import { parseCSV, getCSVTemplate } from '../utils/csvHelper';
import { generateId } from '../utils/helpers';

interface Props {
  onImport: () => void;
}

export default function CSVImport({ onImport }: Props) {
  const [errors, setErrors] = useState<string[]>([]);
  const [success, setSuccess] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  function downloadTemplate() {
    const content = getCSVTemplate();
    const blob = new Blob([content], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'food_log_template.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrors([]);
    setSuccess(null);
    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = ev.target?.result as string;
      const { entries, errors: errs } = parseCSV(text);
      if (errs.length) {
        setErrors(errs);
      }
      if (entries.length) {
        entries.forEach((entry) => saveFoodEntry({ ...entry, id: generateId() }));
        setSuccess(`✓ Imported ${entries.length} food entr${entries.length === 1 ? 'y' : 'ies'} successfully!`);
        onImport();
      }
      if (!entries.length && !errs.length) {
        setErrors(['No valid rows found in the CSV.']);
      }
    };
    reader.readAsText(file);
    if (fileRef.current) fileRef.current.value = '';
  }

  return (
    <section className="card">
      <h2>📤 Bulk Food Import (CSV)</h2>
      <p>
        Upload a CSV file to bulk-import food log entries.{' '}
        <button className="btn-link" onClick={downloadTemplate}>
          Download Template
        </button>
      </p>
      <p className="csv-format-note">
        Required columns: <code>date, meal, foodName, servingAmount, servingUnit, calories, protein, carbs, fat</code>
        <br />
        Optional: <code>fibre, sugar, saturatedFat, sodium, potassium, calcium, iron, magnesium, zinc, vitaminA, vitaminC, vitaminD, vitaminE, vitaminK, vitaminB6, vitaminB12, folate, cholesterol</code>
        <br />
        Leave optional columns blank for "Not available". Meal must be: Breakfast, Lunch, Dinner, or Snack.
      </p>
      <input ref={fileRef} type="file" accept=".csv,text/csv" onChange={handleFile} />
      {success && <p className="success-msg">{success}</p>}
      {errors.length > 0 && (
        <div className="csv-errors">
          <strong>Validation errors:</strong>
          <ul>
            {errors.map((e, i) => (
              <li key={i}>{e}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
