import { useMemo, useState } from 'react';
import { PomodoroBar } from './components/PomodoroBar';
import { TaskCard } from './components/TaskCard';
import { TaskForm } from './components/TaskForm';
import { useLocalStorage } from './hooks/useLocalStorage';
import { usePomodoro } from './hooks/usePomodoro';
import { STATUS_LABELS, Task, TaskPriority, TaskStatus } from './types/task';

const INITIAL_TASKS: Task[] = [
  {
    id: 'seed-1',
    title: 'Estruturar autenticação JWT no backend',
    description: 'Validar refresh token e middleware de rotas privadas.',
    status: 'in_progress',
    priority: 'high',
    tags: ['backend', 'seguranca'],
    pomodorosCompleted: 2,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'seed-2',
    title: 'Criar testes de componentes principais',
    description: 'Cobrir criação, movimentação e filtro de tarefas.',
    status: 'backlog',
    priority: 'medium',
    tags: ['frontend', 'testes'],
    pomodorosCompleted: 0,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'seed-3',
    title: 'Configurar deploy contínuo',
    description: 'Pipeline automatizado de build e verificação de tipos.',
    status: 'done',
    priority: 'low',
    tags: ['devops'],
    pomodorosCompleted: 1,
    createdAt: new Date().toISOString(),
  },
];

const COLUMNS: TaskStatus[] = ['backlog', 'in_progress', 'done'];

export default function App() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('focusflow.tasks.v1', INITIAL_TASKS);
  const [activeTaskId, setActiveTaskId] = useLocalStorage<string | null>('focusflow.activeTask', 'seed-1');
  const [search, setSearch] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<'all' | TaskPriority>('all');

  const activeTask = useMemo(
    () => tasks.find((t) => t.id === activeTaskId) ?? null,
    [tasks, activeTaskId]
  );

  const pomodoro = usePomodoro(() => {
    if (!activeTaskId) return;
    setTasks((prev) =>
      prev.map((task) =>
        task.id === activeTaskId
          ? { ...task, pomodorosCompleted: task.pomodorosCompleted + 1 }
          : task
      )
    );
  });

  const filteredTasks = useMemo(() => {
    const query = search.trim().toLowerCase();
    return tasks.filter((task) => {
      if (priorityFilter !== 'all' && task.priority !== priorityFilter) return false;
      if (!query) return true;
      return (
        task.title.toLowerCase().includes(query) ||
        task.description.toLowerCase().includes(query) ||
        task.tags.some((tag) => tag.includes(query))
      );
    });
  }, [tasks, search, priorityFilter]);

  const handleAdd = (input: {
    title: string;
    description: string;
    priority: TaskPriority;
    status: TaskStatus;
    tags: string[];
  }) => {
    const next: Task = {
      id: crypto.randomUUID(),
      ...input,
      pomodorosCompleted: 0,
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [next, ...prev]);
  };

  const handleMove = (id: string, nextStatus: TaskStatus) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, status: nextStatus } : task))
    );
  };

  const handleDelete = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
    if (activeTaskId === id) setActiveTaskId(null);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(tasks, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'focusflow-tasks.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="app-shell">
      <header className="top-header">
        <div>
          <h1>FocusFlow Board</h1>
          <p className="subtitle">Kanban enxuto com Pomodoro integrado e persistência local.</p>
        </div>
        <div className="header-actions">
          <input
            type="search"
            className="search-input"
            placeholder="Buscar tarefa ou #tag..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value as 'all' | TaskPriority)}
            aria-label="Filtrar por prioridade"
          >
            <option value="all">Todas prioridades</option>
            <option value="high">Alta</option>
            <option value="medium">Média</option>
            <option value="low">Baixa</option>
          </select>
          <button type="button" className="btn ghost" onClick={handleExportJson}>
            Exportar JSON
          </button>
        </div>
      </header>

      <PomodoroBar
        activeTaskTitle={activeTask?.title ?? null}
        mode={pomodoro.mode}
        running={pomodoro.running}
        formatted={pomodoro.formatted}
        onToggle={pomodoro.toggle}
        onReset={pomodoro.reset}
        onSwitchMode={pomodoro.switchMode}
      />

      <TaskForm onAdd={handleAdd} />

      <main className="board-grid">
        {COLUMNS.map((status) => {
          const columnTasks = filteredTasks.filter((t) => t.status === status);
          return (
            <section key={status} className="board-column">
              <div className="column-header">
                <h2>{STATUS_LABELS[status]}</h2>
                <span className="column-count">{columnTasks.length}</span>
              </div>
              <div className="column-body">
                {columnTasks.length === 0 ? (
                  <p className="empty-state">Nenhuma tarefa nesta coluna.</p>
                ) : (
                  columnTasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      isActive={task.id === activeTaskId}
                      onSelectFocus={setActiveTaskId}
                      onMove={handleMove}
                      onDelete={handleDelete}
                    />
                  ))
                )}
              </div>
            </section>
          );
        })}
      </main>
    </div>
  );
}
