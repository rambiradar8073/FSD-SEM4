import { useState, useRef, useEffect } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #08080a; }

  .ta-root {
    font-family: 'DM Sans', sans-serif;
    min-height: 100vh;
    background: #0d0d0f;
    color: #e8e6e1;
    padding: 2.5rem 1.5rem;
    max-width: 540px;
    margin: 0 auto;
  }
  .ta-header {
    display: flex;
    align-items: baseline;
    gap: 10px;
    margin-bottom: 2rem;
  }
  .ta-title {
    font-size: 24px;
    font-weight: 500;
    letter-spacing: -0.5px;
    color: #f0ede8;
  }
  .ta-count {
    font-family: 'DM Mono', monospace;
    font-size: 11px;
    color: #5a5855;
    padding: 3px 8px;
    background: #1a1a1d;
    border-radius: 20px;
    border: 0.5px solid #2a2a2d;
  }
  .ta-form {
    display: flex;
    gap: 8px;
    margin-bottom: 1.5rem;
  }
  .ta-input {
    flex: 1;
    background: #141416;
    border: 0.5px solid #2e2e32;
    border-radius: 10px;
    padding: 11px 14px;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    color: #e8e6e1;
    outline: none;
    transition: border-color 0.2s;
  }
  .ta-input::placeholder { color: #4a4a50; }
  .ta-input:focus { border-color: #5a6fff; }
  .ta-btn-add {
    background: #5a6fff;
    border: none;
    border-radius: 10px;
    padding: 11px 20px;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 500;
    color: #fff;
    cursor: pointer;
    transition: background 0.15s, transform 0.1s;
    white-space: nowrap;
  }
  .ta-btn-add:hover { background: #7080ff; }
  .ta-btn-add:active { transform: scale(0.97); }
  .ta-filters {
    display: flex;
    gap: 6px;
    margin-bottom: 1.25rem;
  }
  .ta-filter-btn {
    font-family: 'DM Sans', sans-serif;
    font-size: 12px;
    padding: 4px 12px;
    border-radius: 20px;
    border: 0.5px solid #2e2e32;
    background: transparent;
    color: #6a6a72;
    cursor: pointer;
    transition: all 0.15s;
  }
  .ta-filter-btn.active {
    background: #1e1f28;
    border-color: #5a6fff;
    color: #8a97ff;
  }
  .ta-list { display: flex; flex-direction: column; gap: 6px; }

  @keyframes slideIn {
    from { opacity: 0; transform: translateY(-6px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes slideOut {
    to { opacity: 0; transform: translateX(12px) scale(0.97); }
  }

  .ta-item {
    display: flex;
    align-items: center;
    gap: 10px;
    background: #141416;
    border: 0.5px solid #222226;
    border-radius: 11px;
    padding: 12px 14px;
    transition: border-color 0.2s, opacity 0.25s;
    animation: slideIn 0.22s cubic-bezier(0.4,0,0.2,1);
  }
  .ta-item:hover { border-color: #2e2e36; }
  .ta-item.done { opacity: 0.45; }
  .ta-item.removing {
    animation: slideOut 0.2s cubic-bezier(0.4,0,0.2,1) forwards;
  }
  .ta-check {
    width: 18px; height: 18px;
    border-radius: 5px;
    border: 1.5px solid #3a3a40;
    background: transparent;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
    transition: all 0.15s;
  }
  .ta-check.checked { background: #5a6fff; border-color: #5a6fff; }
  .ta-text-wrap { flex: 1; min-width: 0; }
  .ta-text {
    font-size: 14px;
    color: #d8d6d1;
    word-break: break-word;
  }
  .ta-item.done .ta-text {
    text-decoration: line-through;
    color: #4a4a52;
  }
  .ta-edit-input {
    width: 100%;
    background: transparent;
    border: none;
    border-bottom: 1px solid #5a6fff;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    color: #d8d6d1;
    outline: none;
    padding: 0 0 2px;
  }
  .ta-actions {
    display: flex;
    gap: 4px;
    opacity: 0;
    transition: opacity 0.15s;
  }
  .ta-item:hover .ta-actions { opacity: 1; }
  .ta-icon-btn {
    width: 28px; height: 28px;
    border-radius: 7px;
    border: 0.5px solid transparent;
    background: transparent;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: background 0.15s, border-color 0.15s;
  }
  .ta-icon-btn:hover { background: #1e1e24; border-color: #2e2e36; }
  .ta-icon-btn.del:hover { background: #2a1515; border-color: #4a2020; }
  .ta-empty {
    text-align: center;
    padding: 3rem 1rem;
    color: #3a3a42;
    font-size: 13px;
  }

  /* --- Notification & Install Banner styles --- */
  .ta-banner {
    border-radius: 10px;
    padding: 12px 14px;
    margin-bottom: 1rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    font-size: 13px;
  }
  .ta-banner.install {
    background: #0e1a1a;
    border: 0.5px solid #1a3a3a;
    color: #7acfcf;
  }
  .ta-banner.notif {
    background: #0e0e1a;
    border: 0.5px solid #2a2a4a;
    color: #8a8aff;
  }
  .ta-banner-btn {
    border: none;
    border-radius: 7px;
    padding: 6px 14px;
    font-family: 'DM Sans', sans-serif;
    font-size: 12px;
    font-weight: 500;
    cursor: pointer;
    white-space: nowrap;
    transition: opacity 0.15s;
  }
  .ta-banner-btn:hover { opacity: 0.85; }
  .ta-banner.install .ta-banner-btn { background: #00838f; color: #fff; }
  .ta-banner.notif .ta-banner-btn { background: #5a6fff; color: #fff; }
  .ta-permission-dot {
    display: inline-block;
    width: 7px; height: 7px;
    border-radius: 50%;
    margin-right: 6px;
  }
  .dot-granted { background: #4caf82; }
  .dot-denied { background: #cf4c4c; }
  .dot-default { background: #8a8a40; }
`;

function CheckIcon() {
  return (
    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
      <path d="M1 4L3.8 7L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
function EditIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
      <path d="M9.5 1.5L11.5 3.5L4.5 10.5H2.5V8.5L9.5 1.5Z" stroke="#6a6a72" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
function TrashIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
      <path d="M2 3.5H11M4.5 3.5V2.5H8.5V3.5M5 6V9.5M8 6V9.5M3 3.5L3.5 10.5H9.5L10 3.5H3Z" stroke="#7a4040" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [editVal, setEditVal] = useState(task.text);
  const [removing, setRemoving] = useState(false);
  const editRef = useRef(null);

  useEffect(() => { if (editing) editRef.current?.focus(); }, [editing]);

  const commitEdit = () => {
    setEditing(false);
    onEdit(task.id, editVal.trim() || task.text);
  };

  const handleDelete = () => {
    setRemoving(true);
    setTimeout(() => onDelete(task.id), 190);
  };

  return (
    <div className={`ta-item${task.done ? " done" : ""}${removing ? " removing" : ""}`}>
      <div className={`ta-check${task.done ? " checked" : ""}`} onClick={() => onToggle(task.id)}>
        {task.done && <CheckIcon />}
      </div>
      <div className="ta-text-wrap">
        {editing ? (
          <input
            ref={editRef}
            className="ta-edit-input"
            value={editVal}
            onChange={e => setEditVal(e.target.value)}
            onBlur={commitEdit}
            onKeyDown={e => {
              if (e.key === "Enter") commitEdit();
              if (e.key === "Escape") { setEditing(false); setEditVal(task.text); }
            }}
          />
        ) : (
          <span className="ta-text" onDoubleClick={() => setEditing(true)}>{task.text}</span>
        )}
      </div>
      <div className="ta-actions">
        <button className="ta-icon-btn" onClick={() => setEditing(true)} title="Edit"><EditIcon /></button>
        <button className="ta-icon-btn del" onClick={handleDelete} title="Delete"><TrashIcon /></button>
      </div>
    </div>
  );
}

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all");
  const [permission, setPermission] = useState(Notification.permission);
  const [deferredPrompt, setDeferredPrompt] = useState(null);

  // Capture install prompt
  useEffect(() => {
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    });
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') console.log('PWA installed');
      setDeferredPrompt(null);
    }
  };

  const requestNotificationPermission = async () => {
    if (!('Notification' in window)) {
      alert("This browser does not support notifications.");
      return;
    }
    const status = await Notification.requestPermission();
    setPermission(status);
  };

  const addTask = () => {
    if (!text.trim()) return;
    setTasks(prev => [...prev, { id: Date.now(), text: text.trim(), done: false }]);
    setText("");
  };

  const filtered = tasks.filter(t =>
    filter === "active" ? !t.done : filter === "done" ? t.done : true
  );
  const doneCount = tasks.filter(t => t.done).length;

  const dotClass = permission === 'granted' ? 'dot-granted' : permission === 'denied' ? 'dot-denied' : 'dot-default';

  return (
    <>
      <style>{styles}</style>
      <div className="ta-root">

        <div className="ta-header">
          <span className="ta-title">Tasks</span>
          <span className="ta-count">
            {tasks.length === 0 ? "0 tasks" : `${doneCount}/${tasks.length} done`}
          </span>
        </div>

        {/* Install Banner */}
        {deferredPrompt && (
          <div className="ta-banner install">
            <span>📲 Install this app on your device</span>
            <button className="ta-banner-btn" onClick={handleInstallClick}>Install App</button>
          </div>
        )}

        {/* Notification Banner */}
        {permission !== 'granted' && (
          <div className="ta-banner notif">
            <span>
              <span className={`ta-permission-dot ${dotClass}`}></span>
              Enable push notifications
            </span>
            <button className="ta-banner-btn" onClick={requestNotificationPermission}>
              Enable Alerts
            </button>
          </div>
        )}

        {/* Show granted status */}
        {permission === 'granted' && (
          <div className="ta-banner notif" style={{marginBottom: '1rem'}}>
            <span>
              <span className="ta-permission-dot dot-granted"></span>
              Push notifications enabled ✓
            </span>
          </div>
        )}

        <div className="ta-form">
          <input
            className="ta-input"
            value={text}
            onChange={e => setText(e.target.value)}
            onKeyDown={e => e.key === "Enter" && addTask()}
            placeholder="What needs to be done?"
          />
          <button className="ta-btn-add" onClick={addTask}>+ Add</button>
        </div>

        <div className="ta-filters">
          {["all", "active", "done"].map(f => (
            <button
              key={f}
              className={`ta-filter-btn${filter === f ? " active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <div className="ta-list">
          {filtered.length === 0 ? (
            <div className="ta-empty">
              {tasks.length === 0 ? "No tasks yet. Add one above." : "No tasks in this filter."}
            </div>
          ) : (
            filtered.map(task => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={id => setTasks(prev => prev.map(t => t.id === id ? {...t, done: !t.done} : t))}
                onDelete={id => setTasks(prev => prev.filter(t => t.id !== id))}
                onEdit={(id, val) => setTasks(prev => prev.map(t => t.id === id ? {...t, text: val} : t))}
              />
            ))
          )}
        </div>

      </div>
    </>
  );
}