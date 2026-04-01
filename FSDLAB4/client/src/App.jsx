import { useEffect, useRef, useState, useCallback } from 'react';
import axios from 'axios';

const API_BASE = 'http://localhost:3000/api';

// ── Trash Icon ──────────────────────────────────────────────
function TrashIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6"/>
      <path d="M19 6l-1 14H6L5 6"/>
      <path d="M10 11v6M14 11v6"/>
      <path d="M9 6V4h6v2"/>
    </svg>
  );
}

// ── Plus Icon ──────────────────────────────────────────────
function PlusIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
    </svg>
  );
}

// ── Refresh Icon ──────────────────────────────────────────
function RefreshIcon({ spinning }) {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      style={{ animation: spinning ? 'spin 0.8s linear infinite' : 'none' }}>
      <polyline points="23 4 23 10 17 10"/>
      <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
    </svg>
  );
}

// ── Counter Card ──────────────────────────────────────────
function CounterCard() {
  const [count, setCount] = useState(0);
  const [bump, setBump] = useState(false);

  const triggerBump = () => {
    setBump(true);
    setTimeout(() => setBump(false), 200);
  };

  const increment = () => { setCount(c => c + 1); triggerBump(); };
  const decrement = () => { setCount(c => Math.max(0, c - 1)); triggerBump(); };
  const reset = () => { setCount(0); triggerBump(); };

  return (
    <div className="glass-card">
      <div className="card-header">
        <h2>Counter</h2>
        <div className="card-icon">⚡</div>
      </div>
      <div className="card-body">
        <div className="counter-display">
          <div className={`counter-number${bump ? ' bump' : ''}`}>{count}</div>
          <div className="counter-label">frontend only</div>
        </div>
        <div className="counter-controls">
          <button className="btn btn-ghost" onClick={decrement} disabled={count === 0}>−</button>
          <button className="btn btn-primary" onClick={increment}><PlusIcon /> Increment</button>
          <button className="btn btn-ghost" onClick={reset}>Reset</button>
        </div>
      </div>
    </div>
  );
}

// ── Task Item ─────────────────────────────────────────────
function TaskItem({ task, onToggle, onDelete }) {
  const [removing, setRemoving] = useState(false);

  const handleDelete = async () => {
    setRemoving(true);
    setTimeout(() => onDelete(task.id), 260);
  };

  return (
    <li
      className={`task-item${task.done ? ' done' : ''}${removing ? ' removing' : ''}`}
      style={removing ? { opacity: 0, transform: 'translateX(20px)', transition: 'all 0.25s ease' } : {}}
    >
      <input
        className="task-checkbox"
        type="checkbox"
        checked={task.done}
        onChange={() => onToggle(task.id)}
      />
      <span className="task-title">{task.title}</span>
      <button
        className="btn btn-danger-ghost"
        onClick={handleDelete}
        title="Delete task"
      >
        <TrashIcon />
      </button>
    </li>
  );
}

// ── Tasks Card ────────────────────────────────────────────
function TasksCard() {
  const [tasks, setTasks] = useState([]);
  const [newTitle, setNewTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);

  const loadTasks = useCallback(async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE}/tasks`);
      setTasks(res.data);
    } catch {
      console.error('Failed to load tasks. Is the server running on port 3000?');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadTasks(); }, [loadTasks]);

  const addTask = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    try {
      const res = await axios.post(`${API_BASE}/tasks`, { title: newTitle.trim() });
      setTasks(prev => [...prev, res.data]);
      setNewTitle('');
      inputRef.current?.focus();
    } catch {
      console.error('Failed to add task');
    }
  };

  const toggleTask = async (id) => {
    try {
      const res = await axios.patch(`${API_BASE}/tasks/${id}/toggle`);
      setTasks(prev => prev.map(t => (t.id === id ? res.data : t)));
    } catch {
      console.error('Failed to toggle task');
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_BASE}/tasks/${id}`);
      setTasks(prev => prev.filter(t => t.id !== id));
    } catch {
      console.error('Failed to delete task');
    }
  };

  const doneCount = tasks.filter(t => t.done).length;
  const totalCount = tasks.length;

  return (
    <div className="glass-card">
      <div className="card-header">
        <h2>Tasks</h2>
        <div className="card-icon">📋</div>
      </div>
      <div className="card-body">
        {/* Input */}
        <form className="task-input-row" onSubmit={addTask}>
          <input
            ref={inputRef}
            className="glass-input"
            type="text"
            placeholder="Add a new task…"
            value={newTitle}
            onChange={e => setNewTitle(e.target.value)}
          />
          <button className="btn btn-primary" type="submit" disabled={!newTitle.trim()}>
            <PlusIcon /> Add
          </button>
        </form>

        <div className="section-divider" />

        {/* Meta row */}
        <div className="task-meta">
          <span className="task-count">
            {totalCount === 0 ? 'No tasks' : `${doneCount} / ${totalCount} completed`}
          </span>
          <button className="btn btn-ghost" style={{ padding: '5px 10px', fontSize: '12px', gap: '5px' }} onClick={loadTasks} disabled={loading}>
            <RefreshIcon spinning={loading} /> Sync
          </button>
        </div>

        {/* List */}
        {totalCount === 0 && !loading ? (
          <div className="empty-state">
            <div className="empty-icon">✦</div>
            <div>Nothing here yet.<br />Add your first task above.</div>
          </div>
        ) : (
          <ul className="task-list">
            {tasks.map(t => (
              <TaskItem key={t.id} task={t} onToggle={toggleTask} onDelete={deleteTask} />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

// ── App ───────────────────────────────────────────────────
export default function App() {
  const [apiMessage, setApiMessage] = useState('');
  const [apiOnline, setApiOnline] = useState(null);

  useEffect(() => {
    axios.get(`${API_BASE}/hello`)
      .then(res => { setApiMessage(res.data.message); setApiOnline(true); })
      .catch(() => { setApiMessage('Cannot reach API'); setApiOnline(false); });
  }, []);

  return (
    <div className="bg-wrap">
      {/* Background orbs */}
      <div className="bg-orb bg-orb-1" />
      <div className="bg-orb bg-orb-2" />
      <div className="bg-orb bg-orb-3" />

      <div className="app-container">
        {/* Header */}
        <header className="app-header">
          <p className="eyebrow">Lab 4 — React + Express</p>
          <h1>Full‑Stack Studio</h1>
          <p className="subtitle">Counter · Tasks · REST API</p>
          {apiOnline !== null && (
            <div className={`status-badge${apiOnline ? '' : ' offline'}`}>
              <span className="status-dot" />
              {apiMessage}
            </div>
          )}
        </header>

        {/* Cards */}
        <CounterCard />
        <TasksCard />
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}