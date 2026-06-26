// jobs.js
const express = require('express');
const router = express.Router();
const db = require('../models/db');
const { auth } = require('../middleware/auth');
const { v4: uuidv4 } = require('uuid');

router.get('/', (req, res) => {
  res.json(db.jobs.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
});

router.post('/', auth, (req, res) => {
  const job = {
    id: uuidv4(),
    clientId: req.user.id,
    ...req.body,
    status: 'open',
    proposals: [],
    createdAt: new Date().toISOString()
  };
  db.jobs.push(job);
  res.status(201).json(job);
});

router.post('/:id/proposals', auth, (req, res) => {
  const job = db.jobs.find(j => j.id === req.params.id);
  if (!job) return res.status(404).json({ error: 'Not found' });
  job.proposals.push({ userId: req.user.id, ...req.body, createdAt: new Date().toISOString() });
  res.json(job);
});

module.exports = router;
