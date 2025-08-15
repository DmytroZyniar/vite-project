import React from 'react';
import { Task, Project } from '../models';

interface Props {
  tasks: Task[];
  projects: Project[];
  filter: 'day' | 'week' | 'month' | 'all';
  search: string;
}

function isInPeriod(dateStr: string, filter: 'day' | 'week' | 'month' | 'all') {
  if (filter === 'all') return true;
  const date = new Date(dateStr);
  const now = new Date();
  if (filter === 'day') {
    return (
      date.getFullYear() === now.getFullYear() &&
      date.getMonth() === now.getMonth() &&
      date.getDate() === now.getDate()
    );
  }
  if (filter === 'week') {
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay());
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
    return date >= startOfWeek && date <= endOfWeek;
  }
  if (filter === 'month') {
    return (
      date.getFullYear() === now.getFullYear() &&
      date.getMonth() === now.getMonth()
    );
  }
  return true;
}

const TaskList: React.FC<Props> = ({ tasks, projects, filter, search }) => {
  const lowerSearch = search.toLowerCase();

  const filtered = tasks.filter(task => {
    if (!isInPeriod(task.dueDate, filter)) return false;
    if (
      lowerSearch &&
      !task.title.toLowerCase().includes(lowerSearch) &&
      !task.description.toLowerCase().includes(lowerSearch) &&
      !task.tags.some(tag => tag.toLowerCase().includes(lowerSearch)) &&
      !task.priority.toLowerCase().includes(lowerSearch)
    ) {
      return false;
    }
    return true;
  });

  return (
    <div>
      <h2>Справи</h2>
      {filtered.length === 0 && <div>Немає справ</div>}
      <ul>
        {filtered.map(task => (
          <li key={task.id}>
            <b>{task.title}</b> ({new Date(task.dueDate).toLocaleString()})<br />
            {task.description && <span>{task.description}<br /></span>}
            {task.tags.length > 0 && (
              <span>Теги: {task.tags.join(', ')}<br /></span>
            )}
            Пріоритет: {task.priority}<br />
            {task.projectId && (
              <span>
                Проєкт: {projects.find(p => p.id === task.projectId)?.name || '—'}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TaskList;
