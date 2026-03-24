import  { useState } from 'react';
import '../App.css';

const TaskTracker = () => {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Review ALX documentation", status: "In Progress" },
    { id: 2, text: "Build 2 React Projects", status: "Pending" }
  ]);
  const [input, setInput] = useState('');

  const addTask = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setTasks([{ id: Date.now(), text: input, status: "Pending" }, ...tasks]);
    setInput('');
  };

  const toggleStatus = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status: t.status === "Done" ? "Pending" : "Done" } : t));
  };

  return (
    <div className="tf-wrapper">
      <div className="tf-content">
        <header className="tf-header">
          <h1>My Sprint</h1>
          <p>Organize your engineering workflow</p>
        </header>

        <form onSubmit={addTask} className="tf-input-area">
          <input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Write a new task..."
          />
          <button type="submit">Deploy Task</button>
        </form>

        <div className="tf-list">
          {tasks.map(task => (
            <div 
              key={task.id} 
              className={`tf-item ${task.status === "Done" ? 'is-done' : ''}`}
              onClick={() => toggleStatus(task.id)}
            >
              <div className="tf-status-indicator"></div>
              <span className="tf-text">{task.text}</span>
              <span className={`tf-badge ${task.status.toLowerCase().replace(' ', '-')}`}>
                {task.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TaskTracker;