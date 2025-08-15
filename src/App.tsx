import React, { useState } from 'react';
import { Task, Project, Priority } from './models';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import ProjectList from './components/ProjectList';
import SearchBar from './components/SearchBar';

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'day' | 'week' | 'month'>('day');


  const addProject = (name: string) => {
    const newProject: Project = {
      id: Date.now().toString(),
      name,
    };
    setProjects(prev => [...prev, newProject]);
  };


  const addTask = (task: Omit<Task, 'id'>) => {
    const newTask: Task = {
      ...task,
      id: Date.now().toString(),
    };
    setTasks(prev => [...prev, newTask]);
  };

  return (
    <div>
      <h1>Список справ</h1>
      <ProjectList projects={projects} addProject={addProject} />
      <TaskForm addTask={addTask} projects={projects} />
      <SearchBar search={search} setSearch={setSearch} />
      <div>
        <button onClick={() => setFilter('day')}>На день</button>
        <button onClick={() => setFilter('week')}>На тиждень</button>
        <button onClick={() => setFilter('month')}>На місяць</button>
      </div>
      <TaskList
        tasks={tasks}
        projects={projects}
        filter={filter}
        search={search}
      />
    </div>
  );
};

export default App;