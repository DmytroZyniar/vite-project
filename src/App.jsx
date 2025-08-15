import React, { useState } from 'react';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import ProjectList from './components/ProjectList';
import SearchBar from './components/SearchBar';


const initialTasks = [];
const initialProjects = [];

const App = () => {
  const [tasks, setTasks] = useState(initialTasks);
  const [projects, setProjects] = useState(initialProjects);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('day');

  const addProject = (name) => {
    const newProject = {
      id: Date.now().toString(),
      name,
    };
    setProjects(prev => [...prev, newProject]);
  };

  const addTask = (task) => {
    const newTask = {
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
      <div className="filter-buttons">
        <button onClick={() => setFilter('day')}>На день</button>
        <button onClick={() => setFilter('week')}>На тиждень</button>
        <button onClick={() => setFilter('month')}>На місяць</button>
        <button onClick={() => setFilter('all')}>За весь час</button>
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
