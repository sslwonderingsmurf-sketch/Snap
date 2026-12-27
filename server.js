const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

const sessions = new Map();

app.post('/api/submit', (req, res) => {
  const id = Math.random().toString(36).slice(2);
  sessions.set(id, { state: 'awaiting_code', ...req.body });
  res.json({ ok: true, id });
});

app.post('/api/code', (req, res) => {
  const s = sessions.get(req.body.id);
  if (!s) return res.json({ ok: false, error: 'session' });
  s.state = 'done';
  res.json({ ok: true });
});

app.get('/api/state/:id', (req, res) => {
  const s = sessions.get(req.params.id);
  res.json({ ok: !!s, state: s?.state, username: s?.username });
});

app.get('/api/live', (req, res) => {
  res.json({ ok: true, users: 1234, activations: 567 });
});

app.listen(3000, () => console.log('Backend sur http://localhost:3000'));