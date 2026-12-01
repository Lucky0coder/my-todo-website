
function TaskItem({ task, onToggle, onDelete }) {
  const today = new Date().toLocaleDateString("en-CA");

  const isOverdue =
    task.dueDate &&
    task.dueDate < today &&
    !task.completed;

  const formattedDate = task.dueDate
    ? new Date(task.dueDate + "T00:00:00").toLocaleDateString(
        "en-IN",
        {
          day: "numeric",
          month: "short",
          year: "numeric"
        }
      )
    : "";

  return (
    <div className={`task-item ${task.completed ? "completed" : ""}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
      />

      <div className="task-content">
      <div className="task-details">
  <span className="task-name">{task.text}</span>

  <span className={`priority ${task.priority.toLowerCase()}`}>
    {task.priority}
  </span>

  {task.category && (
    <span className={`category ${task.category.toLowerCase()}`}>
      {task.category}
    </span>
  )}
</div>

        {task.dueDate && (
          <p className={`due-date ${isOverdue ? "overdue" : ""}`}>
            {isOverdue ? "Overdue: " : "Due: "}
            {formattedDate}
          </p>
        )}
      </div>

      <button onClick={() => onDelete(task.id)}>
        Delete
      </button>
    </div>
  );
}

export default TaskItem;
