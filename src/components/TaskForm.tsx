import { FormEvent, useState } from 'react';
import { TaskPriority, TaskStatus } from '../types/task';

interface TaskFormProps {
  onAdd: (input: {
    title: string;
    description: string;
    priority: TaskPriority;
    status: TaskStatus;
    tags: string[];
  }) => void;
}

export function TaskForm({ onAdd }: TaskFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('medium');
  const [tagsRaw, setTagsRaw] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    const tags = tagsRaw
      .split(',')
      .map((t) => t.trim().toLowerCase())
      .filter(Boolean)
      .slice(0, 4);

    onAdd({
      title: trimmed,
      description: description.trim(),
      priority,
      status: 'backlog',
      tags,
    });

    setTitle('');
    setDescription('');
    setPriority('medium');
    setTagsRaw('');
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Nova tarefa (ex: Finalizar integração da API)"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Descrição curta (opcional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
        type="text"
        placeholder="Tags separadas por vírgula (ex: react, api)"
        value={tagsRaw}
        onChange={(e) => setTagsRaw(e.target.value)}
      />
      <select value={priority} onChange={(e) => setPriority(e.target.value as TaskPriority)}>
        <option value="low">Prioridade Baixa</option>
        <option value="medium">Prioridade Média</option>
        <option value="high">Prioridade Alta</option>
      </select>
      <button type="submit" className="btn primary">
        + Adicionar
      </button>
    </form>
  );
}
