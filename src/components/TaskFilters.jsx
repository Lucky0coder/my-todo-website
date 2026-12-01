
function TaskFilters({ filter, setFilter }) {
  const filters = ["All", "Active", "Completed"];

  return (
    <div className="task-filters">
      {filters.map(item => (
        <button
          key={item}
          className={filter === item ? "active-filter" : ""}
          onClick={() => setFilter(item)}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

export default TaskFilters;
