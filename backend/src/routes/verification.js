const express = require('express');
const router = express.Router();
const db = require('../models/db');
const { auth } = require('../middleware/auth');
const { v4: uuidv4 } = require('uuid');

router.post('/submit', auth, (req, res) => {
  const { type, documentType, documentData } = req.body;
  const existing = db.verifications.find(v => v.userId === req.user.id && v.type === type && v.status === 'pending');
  if (existing) return res.status(400).json({ error: 'Verification already submitted' });

  const verification = {
    id: uuidv4(),
    userId: req.user.id,
    type, documentType,
    status: 'pending',
    submittedAt: new Date().toISOString()
  };
  db.verifications.push(verification);

  db.notifications.push({
    id: uuidv4(), userId: req.user.id,
    title: 'Verification Submitted',
    message: `Your ${type} verification is under review. We'll notify you within 24 hours.`,
    type: 'verification', read: false,
    createdAt: new Date().toISOString()
  });

  res.status(201).json(verification);
});

router.get('/status', auth, (req, res) => {
  const verifications = db.verifications.filter(v => v.userId === req.user.id);
  res.json(verifications);
});

module.exports = router;
