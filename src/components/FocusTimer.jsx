
function FocusTimer({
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
}) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return (
    <div className="focus-timer">
      <h3>{isBreak ? "Break Time" : "Focus Time"}</h3>

      <div className="timer-display">
        {String(minutes).padStart(2, "0")}:
        {String(remainingSeconds).padStart(2, "0")}
      </div>

      <div className="timer-buttons">
        <button onClick={startPause}>
          {isRunning ? "Pause" : "Start"}
        </button>

        <button onClick={reset}>
          Reset
        </button>
      </div>

      <div className="timer-settings">
        <label>
          Focus (minutes)
          <input
            type="number"
            min="1"
            max="120"
            value={focusMinutes}
            disabled={isRunning}
            onChange={(e) =>
              setFocusMinutes(Math.min(120, Math.max(1, Number(e.target.value) || 1)))
            }
          />
        </label>

        <label>
          Break (minutes)
          <input
            type="number"
            min="1"
            max="60"
            value={breakMinutes}
            disabled={isRunning}
            onChange={(e) =>
              setBreakMinutes(Math.min(60, Math.max(1, Number(e.target.value) || 1)))
            }
          />
        </label>
      </div>

      <p className="session-count">
        Focus sessions completed: {sessionsCompleted}
      </p>
    </div>
  );
}

export default FocusTimer;
