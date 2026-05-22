import StreakBadge from './StreakBadge.jsx';

function HabitCard({ habit, onToggle, onDelete }) {
  const handleDelete = () => {
    if (window.confirm(`Supprimer "${habit.name}" ?`)) {
      onDelete(habit.id);
    }
  };

  return (
    <div className={`habit-card${habit.completedToday ? ' completed' : ''}`}>
      <button
        className="habit-toggle"
        onClick={() => onToggle(habit.id, habit.completedToday)}
        aria-label={habit.completedToday ? 'Décocher' : 'Cocher comme fait'}
      >
        {habit.completedToday ? '✓' : ''}
      </button>
      <div className="habit-info">
        <span className="habit-name">{habit.name}</span>
        {habit.description && (
          <span className="habit-description">{habit.description}</span>
        )}
      </div>
      <StreakBadge streak={habit.streak} />
      <button
        className="habit-delete"
        onClick={handleDelete}
        aria-label={`Supprimer ${habit.name}`}
        title="Supprimer"
      >
        ×
      </button>
    </div>
  );
}

export default HabitCard;
