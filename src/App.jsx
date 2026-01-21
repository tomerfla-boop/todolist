import { useState, useEffect } from 'react';
import { TaskForm } from './components/TaskForm';
import { FilterBar } from './components/FilterBar';
import { TaskList } from './components/TaskList';
import './components/components.css';

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse tasks', e);
        return [];
      }
    }
    return [];
  });

  const [filter, setFilter] = useState('all');

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text) => {
    const newTask = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      createdAt: Date.now()
    };
    setTasks([newTask, ...tasks]);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const editTask = (id, newText) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, text: newText } : task
    ));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter(task => !task.completed));
  };

  const markAllCompleted = () => {
    const allCompleted = tasks.every(task => task.completed);
    setTasks(tasks.map(task => ({ ...task, completed: !allCompleted })));
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const activeCount = tasks.filter(task => !task.completed).length;

  return (
    <div className="app-container">
      <header style={{ marginBottom: '2rem' }}>
        <h1>Task Manager</h1>
        {tasks.length > 0 && (
          <button
            onClick={markAllCompleted}
            style={{
              fontSize: '0.9rem',
              color: 'var(--primary)',
              textDecoration: 'underline',
              display: 'block',
              margin: '0 auto'
            }}
          >
            {tasks.every(task => task.completed) ? 'Mark all active' : 'Mark all completed'}
          </button>
        )}
      </header>

      <TaskForm onAdd={addTask} />

      <div style={{ background: 'var(--bg-card)', borderRadius: 'var(--border-radius)', padding: '0.5rem' }}>
        <FilterBar
          filter={filter}
          setFilter={setFilter}
          activeCount={activeCount}
          onClearCompleted={clearCompleted}
        />

        <TaskList
          tasks={filteredTasks}
          onToggle={toggleTask}
          onDelete={deleteTask}
          onEdit={editTask}
        />
      </div>
    </div>
  );
}

export default App;
