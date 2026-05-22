import HabitCard from './HabitCard.jsx';

function Dashboard({ habits, onToggle, onDelete }) {
  const completedCount = habits.filter(h => h.completedToday).length;
  const todayLabel = new Date().toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  });
  const allDone = completedCount === habits.length && habits.length > 0;

  return (
    <section className="dashboard">
      <div className="dashboard-header">
        <div className="dashboard-date">{todayLabel}</div>
        <div className="dashboard-stats">
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${(completedCount / habits.length) * 100}%` }}
            />
          </div>
          <span className="stat-count">
            <strong>{completedCount}</strong> / {habits.length} complétée{habits.length > 1 ? 's' : ''}
          </span>
          {allDone && <span className="all-done-badge">Tout complété ! 🎉</span>}
        </div>
      </div>
      <div className="habit-list">
        {habits.map(habit => (
          <HabitCard
            key={habit.id}
            habit={habit}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))}
      </div>
    </section>
  );
}

export default Dashboard;
