const express = require('express');
const router = express.Router();
const db = require('../models/db');
const { auth } = require('../middleware/auth');

router.get('/me', auth, (req, res) => {
  const user = db.users.find(u => u.id === req.user.id);
  if (!user) return res.status(404).json({ error: 'Not found' });
  const { passwordHash, ...safe } = user;
  res.json(safe);
});

router.put('/me', auth, (req, res) => {
  const idx = db.users.findIndex(u => u.id === req.user.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  const { passwordHash, ...rest } = req.body;
  db.users[idx] = { ...db.users[idx], ...rest, updatedAt: new Date().toISOString() };
  const { passwordHash: _, ...safe } = db.users[idx];
  res.json(safe);
});

router.get('/:id', (req, res) => {
  const user = db.users.find(u => u.id === req.params.id);
  if (!user) return res.status(404).json({ error: 'Not found' });
  const { passwordHash, email, ...safe } = user;
  res.json(safe);
});

router.post('/saved/:professionalId', auth, (req, res) => {
  const user = db.users.find(u => u.id === req.user.id);
  if (!user.saved) user.saved = [];
  if (!user.saved.includes(req.params.professionalId)) {
    user.saved.push(req.params.professionalId);
  } else {
    user.saved = user.saved.filter(id => id !== req.params.professionalId);
  }
  res.json({ saved: user.saved });
});

router.get('/saved/list', auth, (req, res) => {
  const user = db.users.find(u => u.id === req.user.id);
  const saved = db.professionals.filter(p => (user?.saved || []).includes(p.id));
  res.json(saved);
});

module.exports = router;
