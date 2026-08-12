import { getSteps, getFoodEntries, getSettings } from '../services/storage';
import { getLast7Days } from '../utils/helpers';

export default function Charts() {
  const steps = getSteps();
  const food = getFoodEntries();
  const settings = getSettings();
  const last7 = getLast7Days();

  const stepData = last7.map((d) => ({
    date: d.slice(5),
    val: steps.find((s) => s.date === d)?.steps ?? 0,
  }));

  const calData = last7.map((d) => ({
    date: d.slice(5),
    val: parseFloat(food.filter((f) => f.date === d).reduce((s, f) => s + f.calories, 0).toFixed(0)),
  }));

  const maxStep = Math.max(...stepData.map((d) => d.val), settings.dailyStepGoal, 1);
  const maxCal = Math.max(...calData.map((d) => d.val), settings.dailyCalorieGoal, 1);

  function Bar({ val, max, label, goal, color }: { val: number; max: number; label: string; goal: number; color: string }) {
    const pct = Math.round((val / max) * 100);
    const atGoal = val >= goal;
    return (
      <div className="bar-col">
        <div className="bar-wrapper">
          <div
            className="bar-fill"
            style={{ height: `${pct}%`, backgroundColor: atGoal ? '#4caf50' : color }}
            title={`${val}`}
          />
        </div>
        <span className="bar-label">{label}</span>
        <span className="bar-val">{val.toLocaleString()}</span>
      </div>
    );
  }

  return (
    <section className="card">
      <h2>📈 Charts</h2>
      <h3>7-Day Steps</h3>
      <div className="chart-container">
        {stepData.map((d) => (
          <Bar key={d.date} val={d.val} max={maxStep} label={d.date} goal={settings.dailyStepGoal} color="#1976d2" />
        ))}
        <div className="goal-line" style={{ bottom: `${Math.round((settings.dailyStepGoal / maxStep) * 100)}%` }} title={`Goal: ${settings.dailyStepGoal}`} />
      </div>
      <p className="chart-note">Green bars = step goal reached. Line = daily step goal.</p>

      <h3>7-Day Calories</h3>
      <div className="chart-container">
        {calData.map((d) => (
          <Bar key={d.date} val={d.val} max={maxCal} label={d.date} goal={settings.dailyCalorieGoal} color="#e67e22" />
        ))}
        <div className="goal-line" style={{ bottom: `${Math.round((settings.dailyCalorieGoal / maxCal) * 100)}%` }} title={`Goal: ${settings.dailyCalorieGoal} kcal`} />
      </div>
      <p className="chart-note">Orange bars = below calorie goal. Green = at/above goal. Line = calorie goal.</p>
    </section>
  );
}
