import { useEffect, useRef, useState } from 'react';

export type TimerMode = 'focus' | 'break';

const DURATIONS: Record<TimerMode, number> = {
  focus: 25 * 60,
  break: 5 * 60,
};

export function usePomodoro(onFocusComplete?: () => void) {
  const [mode, setMode] = useState<TimerMode>('focus');
  const [secondsLeft, setSecondsLeft] = useState(DURATIONS.focus);
  const [running, setRunning] = useState(false);
  const callbackRef = useRef(onFocusComplete);
  callbackRef.current = onFocusComplete;

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          if (mode === 'focus') {
            callbackRef.current?.();
            setMode('break');
            return DURATIONS.break;
          }
          setMode('focus');
          return DURATIONS.focus;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, mode]);

  const toggle = () => setRunning((r) => !r);
  const reset = () => {
    setRunning(false);
    setSecondsLeft(DURATIONS[mode]);
  };
  const switchMode = (nextMode: TimerMode) => {
    setRunning(false);
    setMode(nextMode);
    setSecondsLeft(DURATIONS[nextMode]);
  };

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const seconds = String(secondsLeft % 60).padStart(2, '0');

  return {
    mode,
    running,
    formatted: `${minutes}:${seconds}`,
    toggle,
    reset,
    switchMode,
  };
}
