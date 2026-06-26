const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
const db = require('../models/db');

const JWT_SECRET = process.env.JWT_SECRET || 'talentflow-secret-2024';

router.post('/signup', async (req, res) => {
  try {
    const { email, password, name, role, provider } = req.body;
    if (!email || !name) return res.status(400).json({ error: 'Email and name required' });
    
    const exists = db.users.find(u => u.email === email);
    if (exists) return res.status(400).json({ error: 'Email already registered' });

    const colors = ['#3B82F6','#8B5CF6','#EC4899','#10B981','#F59E0B'];
    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    const userId = uuidv4();
    const passwordHash = provider ? 'oauth' : await bcrypt.hash(password || 'oauth', 10);

    const user = {
      id: userId, email, passwordHash, name,
      avatarInitials: initials,
      avatarColor: colors[Math.floor(Math.random() * colors.length)],
      role: role || 'Freelancer',
      country: '', verified: false, isAdmin: false,
      provider: provider || 'email',
      createdAt: new Date().toISOString()
    };

    db.users.push(user);

    // Create notification
    db.notifications.push({
      id: uuidv4(), userId,
      title: 'Welcome to TalentFlow! 🎉',
      message: 'Your account has been created. Complete your profile to get started.',
      type: 'system', read: false,
      createdAt: new Date().toISOString()
    });

    const token = jwt.sign({ id: userId, email, role: user.role, isAdmin: false }, JWT_SECRET, { expiresIn: '30d' });
    const { passwordHash: _, ...safeUser } = user;
    res.json({ token, user: safeUser });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password, provider } = req.body;
    const user = db.users.find(u => u.email === email);
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    if (!provider) {
      const valid = await bcrypt.compare(password, user.passwordHash);
      if (!valid) return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role, isAdmin: user.isAdmin },
      JWT_SECRET, { expiresIn: '30d' }
    );
    const { passwordHash: _, ...safeUser } = user;
    res.json({ token, user: safeUser });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/google', (req, res) => {
  const { email, name, googleId } = req.body;
  let user = db.users.find(u => u.email === email);
  if (!user) {
    const colors = ['#3B82F6','#8B5CF6','#EC4899','#10B981','#F59E0B'];
    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    user = {
      id: uuidv4(), email, name,
      avatarInitials: initials,
      avatarColor: colors[Math.floor(Math.random() * colors.length)],
      role: 'Freelancer', country: '', verified: false,
      isAdmin: false, provider: 'google', googleId,
      createdAt: new Date().toISOString()
    };
    db.users.push(user);
  }
  const token = jwt.sign({ id: user.id, email: user.email, role: user.role, isAdmin: user.isAdmin }, JWT_SECRET, { expiresIn: '30d' });
  res.json({ token, user });
});

router.post('/apple', (req, res) => {
  const { email, name, appleId } = req.body;
  let user = db.users.find(u => u.email === email);
  if (!user) {
    const initials = (name || 'Apple User').split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    user = {
      id: uuidv4(), email: email || `${appleId}@privaterelay.appleid.com`,
      name: name || 'Apple User',
      avatarInitials: initials, avatarColor: '#3B82F6',
      role: 'Freelancer', country: '', verified: false,
      isAdmin: false, provider: 'apple', appleId,
      createdAt: new Date().toISOString()
    };
    db.users.push(user);
  }
  const token = jwt.sign({ id: user.id, email: user.email, role: user.role, isAdmin: user.isAdmin }, JWT_SECRET, { expiresIn: '30d' });
  res.json({ token, user });
});

module.exports = router;
