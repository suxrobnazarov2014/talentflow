const express = require('express');
const router = express.Router();
const db = require('../models/db');
const { auth } = require('../middleware/auth');
const { v4: uuidv4 } = require('uuid');

router.get('/', auth, (req, res) => {
  const contracts = db.contracts.filter(c => c.clientId === req.user.id || c.freelancerId === req.user.id);
  res.json(contracts);
});

router.post('/', auth, (req, res) => {
  const { freelancerId, title, description, budget, deadline, milestones } = req.body;
  const contract = {
    id: uuidv4(),
    clientId: req.user.id,
    freelancerId, title, description,
    budget: Number(budget),
    deadline,
    milestones: milestones || [],
    status: 'draft',
    createdAt: new Date().toISOString()
  };
  db.contracts.push(contract);

  db.notifications.push({
    id: uuidv4(), userId: freelancerId,
    title: 'New Contract Offer',
    message: `You have received a contract offer: ${title}`,
    type: 'contract', read: false,
    createdAt: new Date().toISOString()
  });

  res.status(201).json(contract);
});

router.put('/:id/status', auth, (req, res) => {
  const contract = db.contracts.find(c => c.id === req.params.id);
  if (!contract) return res.status(404).json({ error: 'Not found' });
  contract.status = req.body.status;
  contract.updatedAt = new Date().toISOString();

  const otherUserId = contract.clientId === req.user.id ? contract.freelancerId : contract.clientId;
  db.notifications.push({
    id: uuidv4(), userId: otherUserId,
    title: 'Contract Updated',
    message: `Contract "${contract.title}" status changed to ${req.body.status}`,
    type: 'contract', read: false,
    createdAt: new Date().toISOString()
  });

  res.json(contract);
});

module.exports = router;
