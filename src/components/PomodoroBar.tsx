import { TimerMode } from '../hooks/usePomodoro';

interface PomodoroBarProps {
  activeTaskTitle: string | null;
  mode: TimerMode;
  running: boolean;
  formatted: string;
  onToggle: () => void;
  onReset: () => void;
  onSwitchMode: (mode: TimerMode) => void;
}

export function PomodoroBar({
  activeTaskTitle,
  mode,
  running,
  formatted,
  onToggle,
  onReset,
  onSwitchMode,
}: PomodoroBarProps) {
  return (
    <section className="pomodoro-bar" aria-label="Timer Pomodoro">
      <div className="pomodoro-info">
        <span className={`mode-pill ${mode}`}>
          {mode === 'focus' ? 'Foco 25m' : 'Pausa 5m'}
        </span>
        <span className="active-task">
          {activeTaskTitle ? `Focando em: ${activeTaskTitle}` : 'Selecione uma tarefa para vincular ao foco'}
        </span>
      </div>

      <div className="pomodoro-controls">
        <strong className="timer-display">{formatted}</strong>
        <button type="button" className="btn primary" onClick={onToggle}>
          {running ? 'Pausar' : 'Iniciar'}
        </button>
        <button type="button" className="btn ghost" onClick={onReset}>
          Resetar
        </button>
        <button
          type="button"
          className="btn ghost"
          onClick={() => onSwitchMode(mode === 'focus' ? 'break' : 'focus')}
        >
          {mode === 'focus' ? 'Ir para Pausa' : 'Ir para Foco'}
        </button>
      </div>
    </section>
  );
}
