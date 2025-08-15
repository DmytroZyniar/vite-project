import React, { useState } from 'react';
import { Project, Priority } from '../models';

interface Props {
  addTask: (task: Omit<import('../models').Task, 'id'>) => void;
  projects: Project[];
}

const TaskForm: React.FC<Props> = ({ addTask, projects }) => {
  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [projectId, setProjectId] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !dueDate) return;
    addTask({
      title,
      dueDate,
      description,
      tags: tags.split(',').map(t => t.trim()).filter(Boolean),
      priority,
      projectId: projectId || undefined,
    });
    setTitle('');
    setDueDate('');
    setDescription('');
    setTags('');
    setPriority('medium');
    setProjectId('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Додати справу</h2>
      <input
        type="text"
        placeholder="Назва"
        value={title}
        onChange={e => setTitle(e.target.value)}
        required
      />
      <input
        type="datetime-local"
        value={dueDate}
        onChange={e => setDueDate(e.target.value)}
        required
      />
      <textarea
        placeholder="Опис"
        value={description}
        onChange={e => setDescription(e.target.value)}
      />
      <input
        type="text"
        placeholder="Теги (через кому)"
        value={tags}
        onChange={e => setTags(e.target.value)}
      />
      <select value={priority} onChange={e => setPriority(e.target.value as Priority)}>
        <option value="low">Низький</option>
        <option value="medium">Середній</option>
        <option value="high">Високий</option>
      </select>
      <select value={projectId} onChange={e => setProjectId(e.target.value)}>
        <option value="">Без проєкту</option>
        {projects.map(p => (
          <option key={p.id} value={p.id}>{p.name}</option>
        ))}
      </select>
      <button type="submit">Додати</button>
    </form>
  );
};

export default TaskForm;
