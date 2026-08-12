import { getFoodEntries } from '../services/storage';
import { sumNutrient, displayVal, getLast7Days } from '../utils/helpers';
import type { FoodEntry } from '../types';

const NUTRIENT_GOALS: Partial<Record<keyof FoodEntry, { label: string; unit: string; goal: number }>> = {
  calories: { label: 'Calories', unit: 'kcal', goal: 2000 },
  protein: { label: 'Protein', unit: 'g', goal: 50 },
  carbs: { label: 'Carbohydrates', unit: 'g', goal: 260 },
  fat: { label: 'Fat', unit: 'g', goal: 70 },
  fibre: { label: 'Fibre', unit: 'g', goal: 25 },
  sugar: { label: 'Sugar', unit: 'g', goal: 50 },
  saturatedFat: { label: 'Saturated Fat', unit: 'g', goal: 20 },
  sodium: { label: 'Sodium', unit: 'mg', goal: 2300 },
  potassium: { label: 'Potassium', unit: 'mg', goal: 3500 },
  calcium: { label: 'Calcium', unit: 'mg', goal: 1000 },
  iron: { label: 'Iron', unit: 'mg', goal: 18 },
  magnesium: { label: 'Magnesium', unit: 'mg', goal: 400 },
  zinc: { label: 'Zinc', unit: 'mg', goal: 11 },
  vitaminA: { label: 'Vitamin A', unit: 'µg', goal: 900 },
  vitaminC: { label: 'Vitamin C', unit: 'mg', goal: 90 },
  vitaminD: { label: 'Vitamin D', unit: 'µg', goal: 20 },
  vitaminE: { label: 'Vitamin E', unit: 'mg', goal: 15 },
  vitaminK: { label: 'Vitamin K', unit: 'µg', goal: 120 },
  vitaminB6: { label: 'Vitamin B6', unit: 'mg', goal: 1.7 },
  vitaminB12: { label: 'Vitamin B12', unit: 'µg', goal: 2.4 },
  folate: { label: 'Folate', unit: 'µg', goal: 400 },
  cholesterol: { label: 'Cholesterol', unit: 'mg', goal: 300 },
};

export default function NutritionDashboard() {
  const allFood = getFoodEntries();
  const last7 = getLast7Days();
  const todayDate = last7[6];
  const todayFood = allFood.filter((f) => f.date === todayDate);
  const MEALS = ['Breakfast', 'Lunch', 'Dinner', 'Snack'] as const;

  // Macro totals for today
  const totalCal = sumNutrient(todayFood, 'calories') ?? 0;
  const totalProt = sumNutrient(todayFood, 'protein') ?? 0;
  const totalCarbs = sumNutrient(todayFood, 'carbs') ?? 0;
  const totalFat = sumNutrient(todayFood, 'fat') ?? 0;
  const macroTotal = totalProt * 4 + totalCarbs * 4 + totalFat * 9;

  function macroBar(val: number, cal: number, color: string, label: string) {
    const pct = macroTotal > 0 ? Math.round((cal / macroTotal) * 100) : 0;
    return (
      <div className="macro-bar-row">
        <span>{label}</span>
        <div className="macro-bar-track">
          <div className="macro-bar-fill" style={{ width: `${pct}%`, background: color }} />
        </div>
        <span>{val}g ({pct}%)</span>
      </div>
    );
  }

  return (
    <section className="card">
      <h2>🥦 Nutrition Dashboard</h2>

      <h3>Today's Macro Breakdown</h3>
      <p>Total Calories: <strong>{totalCal.toFixed(0)} kcal</strong></p>
      {macroBar(totalProt, totalProt * 4, '#2196f3', 'Protein')}
      {macroBar(totalCarbs, totalCarbs * 4, '#ff9800', 'Carbohydrates')}
      {macroBar(totalFat, totalFat * 9, '#f44336', 'Fat')}

      <h3 style={{ marginTop: '1.5rem' }}>Daily Nutrient Goals</h3>
      <div className="nutrient-goal-grid">
        {(Object.keys(NUTRIENT_GOALS) as Array<keyof FoodEntry>).map((key) => {
          const meta = NUTRIENT_GOALS[key]!;
          const val = sumNutrient(todayFood, key);
          const pct = val !== null ? Math.min(100, Math.round((val / meta.goal) * 100)) : null;
          return (
            <div key={String(key)} className="nutrient-goal-item">
              <span className="ng-label">{meta.label}</span>
              <span className="ng-val">
                {val !== null ? `${val} ${meta.unit}` : <span className="na">Not available</span>}
              </span>
              {pct !== null ? (
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${pct}%`, background: pct >= 100 ? '#4caf50' : '#1976d2' }} />
                </div>
              ) : null}
              <span className="ng-goal">Goal: {meta.goal} {meta.unit}</span>
            </div>
          );
        })}
      </div>

      <h3 style={{ marginTop: '1.5rem' }}>Per-Meal Totals</h3>
      {MEALS.map((meal) => {
        const mealFood = todayFood.filter((f) => f.meal === meal);
        if (mealFood.length === 0) return null;
        const cal = sumNutrient(mealFood, 'calories');
        const prot = sumNutrient(mealFood, 'protein');
        const carbs = sumNutrient(mealFood, 'carbs');
        const fat = sumNutrient(mealFood, 'fat');
        return (
          <div key={meal} className="meal-summary">
            <strong>{meal}</strong>
            <span>Cal: {displayVal(cal, ' kcal')}</span>
            <span>Protein: {displayVal(prot, 'g')}</span>
            <span>Carbs: {displayVal(carbs, 'g')}</span>
            <span>Fat: {displayVal(fat, 'g')}</span>
          </div>
        );
      })}
    </section>
  );
}
