
function Progress({ tasks }) {
  const total = tasks.length;

  const completed = tasks.filter(
    task => task.completed
  ).length;

  const percentage = total === 0
    ? 0
    : Math.round((completed / total) * 100);

  return (
    <div className="progress-section">
      <div className="progress-info">
        <span>Progress</span>
        <span>{completed} / {total} completed</span>
      </div>

      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export default Progress;
