
import { useState, useEffect } from "react";

function useTasks() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("my-todo-tasks");
    return saved ? JSON.parse(saved) : [];
  });

  // Save tasks automatically
  useEffect(() => {
    localStorage.setItem("my-todo-tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add a task
  const addTask = (text, priority, dueDate, category) => {
    if (!text.trim()) return;

    setTasks(prev => [
      ...prev,
      {
        id: Date.now(),
        text: text.trim(),
        priority,
        dueDate,
        category,
        completed: false
      }
    ]);
  };

  // Complete a task
  const toggleTask = (id) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  // Delete a task
  const deleteTask = (id) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  return {
    tasks,
    addTask,
    toggleTask,
    deleteTask
  };
}

export default useTasks;
