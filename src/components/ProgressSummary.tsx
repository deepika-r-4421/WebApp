import { getSteps, getFoodEntries, getSettings, getHabits } from '../services/storage';
import { getLast7Days, daysUntilBirthday } from '../utils/helpers';
import { computeStreaks } from '../utils/streakUtils';

export default function ProgressSummary() {
  const steps = getSteps();
  const settings = getSettings();
  const last7 = getLast7Days();
  const todayDate = last7[6];

  const todaySteps = steps.find((s) => s.date === todayDate)?.steps ?? 0;
  const weekSteps = last7.map((d) => steps.find((s) => s.date === d)?.steps ?? 0);
  const weekAvg = Math.round(weekSteps.reduce((a, b) => a + b, 0) / 7);

  const { current: streak, longest } = computeStreaks(getHabits());

  const daysLeft = daysUntilBirthday(settings.birthday);
  const stepGoalPct =
    settings.dailyStepGoal > 0
      ? Math.min(100, Math.round((todaySteps / settings.dailyStepGoal) * 100))
      : 0;

  const todayFood = getFoodEntries().filter((f) => f.date === todayDate);
  const todayCal = todayFood.reduce((sum, f) => sum + f.calories, 0);
  const calGoalPct =
    settings.dailyCalorieGoal > 0
      ? Math.min(100, Math.round((todayCal / settings.dailyCalorieGoal) * 100))
      : 0;

  return (
    <section className="card">
      <h2>📊 Progress Summary</h2>
      <div className="summary-grid">
        <div className="summary-item">
          <span className="summary-val">{todaySteps.toLocaleString()}</span>
          <span className="summary-lbl">Today's Steps</span>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${stepGoalPct}%` }} />
          </div>
          <span className="progress-pct">
            {stepGoalPct}% of {settings.dailyStepGoal.toLocaleString()} goal
          </span>
        </div>
        <div className="summary-item">
          <span className="summary-val">{weekAvg.toLocaleString()}</span>
          <span className="summary-lbl">7-Day Avg Steps</span>
        </div>
        <div className="summary-item">
          <span className="summary-val">🔥 {streak}</span>
          <span className="summary-lbl">Current Streak</span>
        </div>
        <div className="summary-item">
          <span className="summary-val">🏆 {longest}</span>
          <span className="summary-lbl">Longest Streak</span>
        </div>
        <div className="summary-item">
          <span className="summary-val">{todayCal.toFixed(0)} kcal</span>
          <span className="summary-lbl">Today's Calories</span>
          <div className="progress-bar">
            <div className="progress-fill cal" style={{ width: `${calGoalPct}%` }} />
          </div>
          <span className="progress-pct">
            {calGoalPct}% of {settings.dailyCalorieGoal} kcal goal
          </span>
        </div>
        {daysLeft !== null && (
          <div className="summary-item birthday">
            <span className="summary-val">🎂 {daysLeft}</span>
            <span className="summary-lbl">Days to Birthday</span>
          </div>
        )}
      </div>
    </section>
  );
}
