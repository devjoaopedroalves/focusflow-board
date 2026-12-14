import { PRIORITY_LABELS, Task, TaskStatus } from '../types/task';

interface TaskCardProps {
  task: Task;
  isActive: boolean;
  onSelectFocus: (id: string) => void;
  onMove: (id: string, nextStatus: TaskStatus) => void;
  onDelete: (id: string) => void;
}

const NEXT_STATUS: Record<TaskStatus, TaskStatus | null> = {
  backlog: 'in_progress',
  in_progress: 'done',
  done: null,
};

const PREV_STATUS: Record<TaskStatus, TaskStatus | null> = {
  backlog: null,
  in_progress: 'backlog',
  done: 'in_progress',
};

export function TaskCard({ task, isActive, onSelectFocus, onMove, onDelete }: TaskCardProps) {
  const prev = PREV_STATUS[task.status];
  const next = NEXT_STATUS[task.status];

  return (
    <article className={`task-card ${isActive ? 'active-focus' : ''}`}>
      <div className="task-card-header">
        <span className={`priority-badge ${task.priority}`}>
          {PRIORITY_LABELS[task.priority]}
        </span>
        <span className="pomodoro-count" title="Ciclos Pomodoro concluídos">
          {task.pomodorosCompleted} foco(s)
        </span>
      </div>

      <h3 className="task-title">{task.title}</h3>
      {task.description && <p className="task-desc">{task.description}</p>}

      {task.tags.length > 0 && (
        <div className="tag-list">
          {task.tags.map((tag) => (
            <span key={tag} className="tag">
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div className="task-actions">
        <button
          type="button"
          className="btn small"
          onClick={() => onSelectFocus(task.id)}
        >
          {isActive ? 'Em Foco' : 'Focar'}
        </button>
        {prev && (
          <button type="button" className="btn small ghost" onClick={() => onMove(task.id, prev)}>
            ←
          </button>
        )}
        {next && (
          <button type="button" className="btn small ghost" onClick={() => onMove(task.id, next)}>
            →
          </button>
        )}
        <button
          type="button"
          className="btn small danger"
          onClick={() => onDelete(task.id)}
          aria-label={`Remover ${task.title}`}
        >
          Excluir
        </button>
      </div>
    </article>
  );
}
