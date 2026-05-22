import { useState, useEffect, useCallback } from 'react';
import { getHabits, createHabit, deleteHabit, toggleCompletion } from './api.js';
import Dashboard from './components/Dashboard.jsx';
import AddHabitForm from './components/AddHabitForm.jsx';
import EmptyState from './components/EmptyState.jsx';

function App() {
  const [habits, setHabits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const today = new Date().toLocaleDateString('en-CA');

  const fetchHabits = useCallback(async () => {
    try {
      const data = await getHabits();
      setHabits(data);
      setError(null);
    } catch {
      setError('Impossible de charger les habitudes. Vérifiez que le backend est démarré.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHabits();
  }, [fetchHabits]);

  const handleAdd = async (name, description) => {
    await createHabit(name, description);
    await fetchHabits();
  };

  const handleToggle = async (habitId, isCurrentlyCompleted) => {
    await toggleCompletion(habitId, today, isCurrentlyCompleted);
    await fetchHabits();
  };

  const handleDelete = async (habitId) => {
    await deleteHabit(habitId);
    await fetchHabits();
  };

  if (loading) {
    return (
      <div className="app-loading">
        <div className="spinner" />
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>🔥 Mes Habitudes</h1>
      </header>
      <main className="app-main">
        {error && <div className="error-banner">{error}</div>}
        <AddHabitForm onAdd={handleAdd} />
        {habits.length === 0 ? (
          <EmptyState />
        ) : (
          <Dashboard
            habits={habits}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        )}
      </main>
    </div>
  );
}

export default App;
