
import { useState, useEffect } from "react";

function useTimer() {
  const [focusMinutes, setFocusMinutes] = useState(25);
  const [breakMinutes, setBreakMinutes] = useState(5);

  const [seconds, setSeconds] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const [sessionsCompleted, setSessionsCompleted] = useState(0);

  // Countdown
  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setSeconds(prev => {
        if (prev > 1) {
          return prev - 1;
        }

        const nextIsBreak = !isBreak;

        if (!isBreak) {
          setSessionsCompleted(count => count + 1);
        }

        setIsBreak(nextIsBreak);

        return (nextIsBreak ? breakMinutes : focusMinutes) * 60;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning, isBreak, focusMinutes, breakMinutes]);

  // Update displayed time when settings change while paused
  useEffect(() => {
    if (!isRunning) {
      setSeconds(
        (isBreak ? breakMinutes : focusMinutes) * 60
      );
    }
  }, [isRunning, isBreak, focusMinutes, breakMinutes]);

  const startPause = () => {
    setIsRunning(prev => !prev);
  };

  const reset = () => {
    setIsRunning(false);
    setIsBreak(false);
    setSeconds(focusMinutes * 60);
  };

  return {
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
  };
}

export default useTimer;
