const express = require('express');
const router = express.Router();
const db = require('../models/db');
const { adminAuth } = require('../middleware/auth');

router.get('/stats', adminAuth, (req, res) => {
  res.json({
    totalUsers: db.users.length,
    totalProfessionals: db.professionals.length,
    totalContracts: db.contracts.length,
    totalPayments: db.payments.length,
    totalRevenue: db.payments.filter(p => p.status === 'released').reduce((s, p) => s + p.amount, 0),
    pendingVerifications: db.verifications.filter(v => v.status === 'pending').length,
    activeContracts: db.contracts.filter(c => c.status === 'active').length,
    pendingReports: db.reports.filter(r => r.status === 'open').length,
    verifiedUsers: db.users.filter(u => u.verified).length,
    newUsersToday: db.users.filter(u => new Date(u.createdAt) > new Date(Date.now() - 86400000)).length
  });
});

router.get('/users', adminAuth, (req, res) => {
  const { page = 1, limit = 20, q } = req.query;
  let users = db.users.map(({ passwordHash, ...u }) => u);
  if (q) users = users.filter(u => u.name.toLowerCase().includes(q.toLowerCase()) || u.email.toLowerCase().includes(q.toLowerCase()));
  const total = users.length;
  const start = (page - 1) * limit;
  res.json({ users: users.slice(start, start + Number(limit)), total });
});

router.put('/users/:id/ban', adminAuth, (req, res) => {
  const user = db.users.find(u => u.id === req.params.id);
  if (!user) return res.status(404).json({ error: 'Not found' });
  user.banned = !user.banned;
  res.json({ banned: user.banned });
});

router.get('/verifications', adminAuth, (req, res) => {
  const verifications = db.verifications.map(v => {
    const user = db.users.find(u => u.id === v.userId);
    return { ...v, user: user ? { name: user.name, email: user.email } : null };
  });
  res.json(verifications);
});

router.put('/verifications/:id', adminAuth, (req, res) => {
  const v = db.verifications.find(v => v.id === req.params.id);
  if (!v) return res.status(404).json({ error: 'Not found' });
  v.status = req.body.status;
  v.reviewedAt = new Date().toISOString();
  v.reviewedBy = req.user.id;

  if (req.body.status === 'approved') {
    const user = db.users.find(u => u.id === v.userId);
    if (user) user.verified = true;
    const prof = db.professionals.find(p => p.userId === v.userId);
    if (prof) prof.verified = true;

    db.notifications.push({
      id: require('uuid').v4(), userId: v.userId,
      title: 'Verification Approved ✅',
      message: 'Your identity has been verified. Your profile now shows a verified badge.',
      type: 'verification', read: false,
      createdAt: new Date().toISOString()
    });
  }

  res.json(v);
});

router.get('/payments', adminAuth, (req, res) => {
  res.json(db.payments.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
});

router.get('/reports', adminAuth, (req, res) => {
  res.json(db.reports);
});

module.exports = router;
