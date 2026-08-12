import { useState, useCallback } from 'react';
import SettingsPage from './components/SettingsPage';
import StepForm from './components/StepForm';
import FoodLogForm from './components/FoodLogForm';
import HabitChecklist from './components/HabitChecklist';
import StreakTracker from './components/StreakTracker';
import Charts from './components/Charts';
import ProgressSummary from './components/ProgressSummary';
import DataTables from './components/DataTables';
import NutritionDashboard from './components/NutritionDashboard';
import CSVImport from './components/CSVImport';

type Tab = 'dashboard' | 'steps' | 'food' | 'nutrition' | 'settings';

const TABS: { id: Tab; label: string }[] = [
  { id: 'dashboard', label: '🏠 Dashboard' },
  { id: 'steps', label: '👟 Steps' },
  { id: 'food', label: '🥗 Food' },
  { id: 'nutrition', label: '🥦 Nutrition' },
  { id: 'settings', label: '⚙️ Settings' },
];

export default function App() {
  const [tab, setTab] = useState<Tab>('dashboard');
  const [refreshKey, setRefreshKey] = useState(0);

  const refresh = useCallback(() => setRefreshKey((k) => k + 1), []);

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎂 Birthday Fit Tracker</h1>
        <p className="subtitle">Stay consistent. Hit your goals. Celebrate strong!</p>
      </header>

      <nav className="tab-nav">
        {TABS.map((t) => (
          <button
            key={t.id}
            className={`tab-btn ${tab === t.id ? 'active' : ''}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </nav>

      <main className="app-main" key={refreshKey}>
        {tab === 'dashboard' && (
          <>
            <ProgressSummary />
            <HabitChecklist onSave={refresh} />
            <StreakTracker />
            <Charts />
          </>
        )}
        {tab === 'steps' && (
          <>
            <StepForm onSave={refresh} />
            <DataTables onDelete={refresh} />
          </>
        )}
        {tab === 'food' && (
          <>
            <FoodLogForm onSave={refresh} />
            <CSVImport onImport={refresh} />
            <DataTables onDelete={refresh} />
          </>
        )}
        {tab === 'nutrition' && <NutritionDashboard />}
        {tab === 'settings' && <SettingsPage />}
      </main>
    </div>
  );
}
