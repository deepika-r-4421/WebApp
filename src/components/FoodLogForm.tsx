import { useState } from 'react';
import { saveFoodEntry } from '../services/storage';
import { searchFoods, scaleNutrients } from '../services/nutritionService';
import { today, generateId, MEALS } from '../utils/helpers';
import type { FoodItem, FoodEntry } from '../types';

interface Props {
  onSave: () => void;
}

export default function FoodLogForm({ onSave }: Props) {
  const [date, setDate] = useState(today());
  const [meal, setMeal] = useState<FoodEntry['meal']>('Breakfast');
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<FoodItem[]>([]);
  const [selected, setSelected] = useState<FoodItem | null>(null);
  const [amount, setAmount] = useState('');
  const [preview, setPreview] = useState<ReturnType<typeof scaleNutrients> | null>(null);

  function handleSearch(q: string) {
    setQuery(q);
    setSelected(null);
    setPreview(null);
    if (q.length >= 2) setResults(searchFoods(q));
    else setResults([]);
  }

  function handleSelect(food: FoodItem) {
    setSelected(food);
    setResults([]);
    setQuery(food.name);
    setAmount(String(food.servingSizeG));
    updatePreview(food, food.servingSizeG);
  }

  function updatePreview(food: FoodItem, amt: number) {
    if (amt > 0) setPreview(scaleNutrients(food, amt));
    else setPreview(null);
  }

  function handleAmountChange(val: string) {
    setAmount(val);
    if (selected) updatePreview(selected, parseFloat(val) || 0);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!selected || !preview) return;
    const entry: FoodEntry = {
      id: generateId(),
      date,
      meal,
      foodName: selected.name,
      servingAmount: parseFloat(amount),
      servingUnit: 'g',
      ...preview,
    };
    saveFoodEntry(entry);
    setQuery('');
    setSelected(null);
    setAmount('');
    setPreview(null);
    onSave();
  }

  const n = (v: number | null, u = '') =>
    v === null ? <span className="na">Not available</span> : `${v}${u}`;

  return (
    <section className="card">
      <h2>🥗 Log Food</h2>
      <form onSubmit={submit} className="form-grid">
        <label>
          Date
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
        </label>
        <label>
          Meal
          <select value={meal} onChange={(e) => setMeal(e.target.value as FoodEntry['meal'])}>
            {MEALS.map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
        </label>
        <label className="full-width">
          Search Food
          <div className="autocomplete-wrapper">
            <input
              type="text"
              value={query}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="e.g. Chicken Breast"
              autoComplete="off"
            />
            {results.length > 0 && (
              <ul className="autocomplete-list" role="listbox">
                {results.map((f) => (
                  <li key={f.id} role="option" aria-selected={false}>
                    <button
                      type="button"
                      className="autocomplete-item-btn"
                      onClick={() => handleSelect(f)}
                    >
                      {f.name}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </label>
        {selected && (
          <>
            <label className="full-width">
              Amount (grams)
              <input
                type="number"
                value={amount}
                min={0.1}
                step={0.1}
                onChange={(e) => handleAmountChange(e.target.value)}
                required
              />
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                Reference: 1 {selected.servingUnit} = {selected.servingSizeG}g
              </span>
            </label>
          </>
        )}
        {preview && (
          <div className="nutrient-preview full-width">
            <h4>Nutrient Preview</h4>
            <div className="nutrient-grid">
              <span>Calories: <strong>{n(preview.calories, ' kcal')}</strong></span>
              <span>Protein: <strong>{n(preview.protein, 'g')}</strong></span>
              <span>Carbs: <strong>{n(preview.carbs, 'g')}</strong></span>
              <span>Fat: <strong>{n(preview.fat, 'g')}</strong></span>
              <span>Fibre: <strong>{n(preview.fibre, 'g')}</strong></span>
              <span>Sugar: <strong>{n(preview.sugar, 'g')}</strong></span>
              <span>Saturated Fat: <strong>{n(preview.saturatedFat, 'g')}</strong></span>
              <span>Sodium: <strong>{n(preview.sodium, 'mg')}</strong></span>
              <span>Potassium: <strong>{n(preview.potassium, 'mg')}</strong></span>
              <span>Calcium: <strong>{n(preview.calcium, 'mg')}</strong></span>
              <span>Iron: <strong>{n(preview.iron, 'mg')}</strong></span>
              <span>Magnesium: <strong>{n(preview.magnesium, 'mg')}</strong></span>
              <span>Zinc: <strong>{n(preview.zinc, 'mg')}</strong></span>
              <span>Vitamin A: <strong>{n(preview.vitaminA, ' µg')}</strong></span>
              <span>Vitamin C: <strong>{n(preview.vitaminC, 'mg')}</strong></span>
              <span>Vitamin D: <strong>{n(preview.vitaminD, ' µg')}</strong></span>
              <span>Vitamin E: <strong>{n(preview.vitaminE, 'mg')}</strong></span>
              <span>Vitamin K: <strong>{n(preview.vitaminK, ' µg')}</strong></span>
              <span>Vitamin B6: <strong>{n(preview.vitaminB6, 'mg')}</strong></span>
              <span>Vitamin B12: <strong>{n(preview.vitaminB12, ' µg')}</strong></span>
              <span>Folate: <strong>{n(preview.folate, ' µg')}</strong></span>
              <span>Cholesterol: <strong>{n(preview.cholesterol, 'mg')}</strong></span>
            </div>
          </div>
        )}
        <button type="submit" className="btn-primary" disabled={!selected || !preview}>
          Add Food Entry
        </button>
      </form>
    </section>
  );
}
