function StreakBadge({ streak }) {
  const tier = streak >= 7 ? 'high' : streak >= 1 ? 'mid' : 'zero';
  return (
    <div className={`streak-badge streak-${tier}`} title={`${streak} jour${streak !== 1 ? 's' : ''} consécutif${streak !== 1 ? 's' : ''}`}>
      <span className="streak-icon">🔥</span>
      <span className="streak-count">{streak}</span>
    </div>
  );
}

export default StreakBadge;
