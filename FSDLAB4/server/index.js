const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// In-memory data (resets on server restart)
let tasks = [
  { id: 1, title: 'Learn Express', done: false, createdAt: Date.now() - 10000 },
  { id: 2, title: 'Build React app', done: false, createdAt: Date.now() - 5000 },
];

// Health check / hello route
app.get('/api/hello', (req, res) => {
  res.json({ message: 'API Connected ✦' });
});

// Get all tasks
app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

// Add a task: { title: string }
app.post('/api/tasks', (req, res) => {
  const { title } = req.body;
  if (!title || !title.trim()) {
    return res.status(400).json({ error: 'Title is required' });
  }
  const newTask = { id: Date.now(), title: title.trim(), done: false, createdAt: Date.now() };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// Toggle task done by id
app.patch('/api/tasks/:id/toggle', (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find(t => t.id === id);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  task.done = !task.done;
  res.json(task);
});

// Delete task by id
app.delete('/api/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = tasks.findIndex(t => t.id === id);
  if (index === -1) return res.status(404).json({ error: 'Task not found' });
  tasks.splice(index, 1);
  res.json({ success: true });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ API running at http://localhost:${PORT}`);
});