import express from 'express';

const app = express();
const port = process.env.PORT || 8787;
app.use(express.json({ limit: '100kb' }));

app.get('/api/health', (_req, res) => res.json({ ok: true, service: 'quantumx-labs' }));
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || !email || !message) return res.status(400).json({ error: 'Name, email, and message are required.' });
  return res.status(201).json({ ok: true, message: 'Inquiry received.' });
});
app.listen(port, () => console.log(`QuantumX API listening on http://localhost:${port}`));
