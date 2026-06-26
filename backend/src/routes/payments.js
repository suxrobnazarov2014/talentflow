// payments.js
const express = require('express');
const router = express.Router();
const db = require('../models/db');
const { auth } = require('../middleware/auth');
const { v4: uuidv4 } = require('uuid');

router.get('/', auth, (req, res) => {
  const payments = db.payments.filter(p => p.payerId === req.user.id || p.payeeId === req.user.id)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  res.json(payments);
});

router.post('/', auth, (req, res) => {
  const { amount, payeeId, contractId, description, milestoneId } = req.body;
  const payment = {
    id: uuidv4(),
    payerId: req.user.id,
    payeeId, contractId, milestoneId,
    amount: Number(amount),
    currency: 'USD',
    description,
    status: 'escrow',
    createdAt: new Date().toISOString()
  };
  db.payments.push(payment);

  db.notifications.push({
    id: uuidv4(), userId: payeeId,
    title: 'Payment Received',
    message: `$${amount} has been placed in escrow for your work.`,
    type: 'payment', read: false,
    createdAt: new Date().toISOString()
  });

  res.status(201).json(payment);
});

router.post('/:id/release', auth, (req, res) => {
  const payment = db.payments.find(p => p.id === req.params.id);
  if (!payment) return res.status(404).json({ error: 'Not found' });
  payment.status = 'released';
  payment.releasedAt = new Date().toISOString();

  db.notifications.push({
    id: uuidv4(), userId: payment.payeeId,
    title: 'Payment Released',
    message: `$${payment.amount} has been released to your account.`,
    type: 'payment', read: false,
    createdAt: new Date().toISOString()
  });

  res.json(payment);
});

module.exports = router;
