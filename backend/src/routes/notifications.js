// notifications.js
const express = require('express');
const router = express.Router();
const db = require('../models/db');
const { auth } = require('../middleware/auth');

router.get('/', auth, (req, res) => {
  const notifications = db.notifications
    .filter(n => n.userId === req.user.id)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 50);
  res.json(notifications);
});

router.put('/read-all', auth, (req, res) => {
  db.notifications.filter(n => n.userId === req.user.id).forEach(n => n.read = true);
  res.json({ success: true });
});

router.put('/:id/read', auth, (req, res) => {
  const n = db.notifications.find(n => n.id === req.params.id);
  if (n) n.read = true;
  res.json({ success: true });
});

module.exports = router;
