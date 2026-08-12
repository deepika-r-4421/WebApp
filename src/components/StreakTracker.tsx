import { getHabits } from '../services/storage';
import { computeStreaks } from '../utils/streakUtils';

export default function StreakTracker() {
  const { current, longest } = computeStreaks(getHabits());

  return (
    <section className="card streak-card">
      <h2>🔥 Streak</h2>
      <div className="streak-numbers">
        <div className="streak-box">
          <span className="streak-num">{current}</span>
          <span className="streak-label">Current Streak</span>
        </div>
        <div className="streak-box">
          <span className="streak-num">{longest}</span>
          <span className="streak-label">Longest Streak</span>
        </div>
      </div>
      <p className="streak-info">Complete all 4 habits daily to build your streak!</p>
    </section>
  );
}
