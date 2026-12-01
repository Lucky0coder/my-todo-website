
import { useState } from "react";

import useTasks from "./hooks/useTasks";
import useTheme from "./hooks/useTheme";
import useTimer from "./hooks/useTimer";

import Header from "./components/Header";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
import TaskFilters from "./components/TaskFilters";
import Progress from "./components/Progress";
import FocusTimer from "./components/FocusTimer";

import mountain from "./Image/Screenshot 2026-11-30 180901.png";

import "./bg.css";
import "./App.css";

function App() {
  // Custom hooks
  const {
    tasks,
    addTask,
    toggleTask,
    deleteTask
  } = useTasks();

  const { dark, toggleTheme } = useTheme();

  const {
    seconds,
    isRunning,
    isBreak,
    startPause,
    reset,
    focusMinutes,
    setFocusMinutes,
    breakMinutes,
    setBreakMinutes,
    sessionsCompleted
  } = useTimer();

  // Filter state
  const [filter, setFilter] = useState("All");

  // Focus mode state
  const [focusMode, setFocusMode] = useState(false);

  // Filter tasks
  const filteredTasks = tasks.filter(task => {
    if (filter === "Active") return !task.completed;
    if (filter === "Completed") return task.completed;
    return true;
  });

  return (
    <div
      className={`app ${dark ? "dark" : "light"}`}
      style={{ "--wallpaper": `url(${mountain})` }}
    >

      <Header
        dark={dark}
        toggleTheme={toggleTheme}
      />

      <main className={`main-content ${focusMode ? "focus-active" : ""}`}>

        {/* Normal mode features */}
        {!focusMode && (
          <>
            <Progress tasks={tasks} />

            <TaskInput onAddTask={addTask} />

            <TaskFilters
              filter={filter}
              setFilter={setFilter}
            />
          </>
        )}

        {/* Focus mode button */}
        <button
          className="focus-toggle"
          onClick={() => setFocusMode(prev => !prev)}
        >
          {focusMode ? "Exit Focus Mode" : "Enter Focus Mode"}
        </button>

        {/* Task list */}
        <TaskList
          tasks={filteredTasks}
          onToggle={toggleTask}
          onDelete={deleteTask}
        />

        {/* Pomodoro timer */}
        <FocusTimer
          seconds={seconds}
          isRunning={isRunning}
          isBreak={isBreak}
          startPause={startPause}
          reset={reset}
          focusMinutes={focusMinutes}
          setFocusMinutes={setFocusMinutes}
          breakMinutes={breakMinutes}
          setBreakMinutes={setBreakMinutes}
          sessionsCompleted={sessionsCompleted}
        />

      </main>

    </div>
  );
}

export default App;
