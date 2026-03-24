import React, { useState } from 'react';
import ColorGenerator from './pages/ColorGenerator';
import TaskTracker from './pages/TaskTracker';

function App() {
  const [view, setView] = useState('palette'); // 'palette' or 'tasks'

  return (
    <div style={{ minHeight: '100vh', background: '#f1f5f9', padding: '20px' }}>
      <nav style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '40px' }}>
        <button 
          onClick={() => setView('palette')}
          style={{ padding: '10px 20px', borderRadius: '20px', border: 'none', cursor: 'pointer', background: view === 'palette' ? '#1e293b' : 'white', color: view === 'palette' ? 'white' : '#1e293b', fontWeight: 'bold' }}
        >
          Project 1: Palette
        </button>
        <button 
          onClick={() => setView('tasks')}
          style={{ padding: '10px 20px', borderRadius: '20px', border: 'none', cursor: 'pointer', background: view === 'tasks' ? '#1e293b' : 'white', color: view === 'tasks' ? 'white' : '#1e293b', fontWeight: 'bold' }}
        >
          Project 2: Tasks
        </button>
      </nav>

      {view === 'palette' ? <ColorGenerator /> : <TaskTracker />}
    </div>
  );
}

export default App;