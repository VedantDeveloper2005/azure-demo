import React, { useState, useEffect } from 'react';
import { Cloud, CheckCircle2, Activity, Plus, Trash2, Server, Cpu, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function App() {
  const [requestCount, setRequestCount] = useState(42);
  const [uptime, setUptime] = useState(0);
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Deploy web app package to Azure App Service', completed: true },
    { id: 2, text: 'Verify Key Vault database connection string', completed: true },
    { id: 3, text: 'Test zero-downtime Staging slot swap', completed: false }
  ]);
  const [newTaskText, setNewTaskText] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      setUptime(prev => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;
    setTasks(prev => [
      ...prev,
      { id: Date.now(), text: newTaskText.trim(), completed: false }
    ]);
    setNewTaskText('');
    setRequestCount(prev => prev + 1);
  };

  const toggleTask = (id) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    setRequestCount(prev => prev + 1);
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const handleCelebrate = () => {
    confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
    setRequestCount(prev => prev + 1);
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Header */}
      <header className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.75rem', borderRadius: '12px', background: 'rgba(0, 120, 212, 0.2)', color: '#60a5fa', border: '1px solid rgba(0, 120, 212, 0.3)', display: 'flex' }}>
            <Cloud style={{ width: '28px', height: '28px' }} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <h1 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#f3f4f6' }}>CloudDemo Web App</h1>
              <span className="badge-emerald">v1.0.0</span>
            </div>
            <p style={{ fontSize: '0.75rem', color: '#9ca3af', marginTop: '0.2rem' }}>
              Simple Target Application for Azure AI Deployer
            </p>
          </div>
        </div>

        <button onClick={handleCelebrate} className="btn-primary">
          <Zap style={{ width: '16px', height: '16px' }} /> Ping App
        </button>
      </header>

      {/* Metrics Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
        <div className="glass-card" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: '#9ca3af', marginBottom: '0.5rem' }}>
            <span>Health Status</span>
            <CheckCircle2 style={{ width: '16px', height: '16px', color: '#34d399' }} />
          </div>
          <div style={{ fontSize: '1.125rem', fontWeight: 700, color: '#34d399' }}>Healthy (200 OK)</div>
          <div style={{ fontSize: '0.7rem', color: '#6b7280', fontFamily: 'var(--font-mono)', marginTop: '0.25rem' }}>GET /api/health</div>
        </div>

        <div className="glass-card" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: '#9ca3af', marginBottom: '0.5rem' }}>
            <span>Requests Handled</span>
            <Activity style={{ width: '16px', height: '16px', color: '#60a5fa' }} />
          </div>
          <div style={{ fontSize: '1.125rem', fontWeight: 700, color: '#f3f4f6', fontFamily: 'var(--font-mono)' }}>{requestCount}</div>
          <div style={{ fontSize: '0.7rem', color: '#6b7280', marginTop: '0.25rem' }}>Live request counter</div>
        </div>

        <div className="glass-card" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: '#9ca3af', marginBottom: '0.5rem' }}>
            <span>Process Uptime</span>
            <Cpu style={{ width: '16px', height: '16px', color: '#c084fc' }} />
          </div>
          <div style={{ fontSize: '1.125rem', fontWeight: 700, color: '#e9d5ff', fontFamily: 'var(--font-mono)' }}>{uptime}s</div>
          <div style={{ fontSize: '0.7rem', color: '#6b7280', marginTop: '0.25rem' }}>Active Node process</div>
        </div>
      </div>

      {/* Task Checklist */}
      <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ display: 'flex', justify: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255, 255, 255, 0.08)', paddingBottom: '0.75rem' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: 700, color: '#f3f4f6', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Server style={{ width: '18px', height: '18px', color: '#60a5fa' }} />
            Deployment Checklist & Tasks
          </h2>
          <span style={{ fontSize: '0.75rem', color: '#9ca3af' }}>
            {tasks.filter(t => t.completed).length} / {tasks.length} Completed
          </span>
        </div>

        <form onSubmit={handleAddTask} style={{ display: 'flex', gap: '0.5rem' }}>
          <input
            type="text"
            placeholder="Add a new deployment task..."
            value={newTaskText}
            onChange={(e) => setNewTaskText(e.target.value)}
            style={{
              flex: 1,
              background: '#030712',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '10px',
              padding: '0.6rem 1rem',
              fontSize: '0.8rem',
              color: '#f3f4f6',
              outline: 'none'
            }}
          />
          <button type="submit" className="btn-primary">
            <Plus style={{ width: '16px', height: '16px' }} /> Add Task
          </button>
        </form>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {tasks.map((task) => (
            <div
              key={task.id}
              onClick={() => toggleTask(task.id)}
              style={{
                padding: '0.75rem 1rem',
                borderRadius: '10px',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                background: task.completed ? 'rgba(6, 78, 59, 0.2)' : 'rgba(17, 24, 39, 0.6)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '0.8rem',
                cursor: 'pointer',
                color: task.completed ? '#9ca3af' : '#f3f4f6',
                textDecoration: task.completed ? 'line-through' : 'none',
                transition: 'all 0.2s ease'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => {}}
                  style={{ cursor: 'pointer' }}
                />
                <span>{task.text}</span>
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); deleteTask(task.id); }}
                style={{ background: 'none', border: 'none', color: '#6b7280', cursor: 'pointer', padding: '0.2rem' }}
              >
                <Trash2 style={{ width: '16px', height: '16px' }} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Metadata */}
      <footer className="glass-card" style={{ padding: '1rem 1.25rem', display: 'flex', justify: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: '#9ca3af', fontFamily: 'var(--font-mono)', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div>Environment: <span style={{ color: '#60a5fa' }}>production</span> • Port: <span style={{ color: '#f3f4f6' }}>8080</span></div>
        <div>Azure Region: <span style={{ color: '#f3f4f6' }}>East US</span></div>
      </footer>

    </div>
  );
}
