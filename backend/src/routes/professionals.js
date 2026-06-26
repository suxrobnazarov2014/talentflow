const express = require('express');
const router = express.Router();
const db = require('../models/db');
const { auth } = require('../middleware/auth');
const { v4: uuidv4 } = require('uuid');

router.get('/', (req, res) => {
  const {
    q, country, language, skills, minRate, maxRate,
    available, verified, minRating, role, page = 1, limit = 12, sort = 'rating'
  } = req.query;

  let results = [...db.professionals];

  if (q) {
    const query = q.toLowerCase();
    results = results.filter(p =>
      p.name.toLowerCase().includes(query) ||
      p.role.toLowerCase().includes(query) ||
      p.title.toLowerCase().includes(query) ||
      p.skills.some(s => s.toLowerCase().includes(query)) ||
      p.bio.toLowerCase().includes(query)
    );
  }

  if (country) results = results.filter(p => p.country === country);
  if (role) results = results.filter(p => p.role === role);
  if (language) results = results.filter(p => p.languages.includes(language));
  if (skills) {
    const skillList = skills.split(',');
    results = results.filter(p => skillList.some(s => p.skills.includes(s)));
  }
  if (minRate) results = results.filter(p => p.hourlyRate >= Number(minRate));
  if (maxRate) results = results.filter(p => p.hourlyRate <= Number(maxRate));
  if (available === 'true') results = results.filter(p => p.available);
  if (verified === 'true') results = results.filter(p => p.verified);
  if (minRating) results = results.filter(p => p.rating >= Number(minRating));

  if (sort === 'rating') results.sort((a, b) => b.rating - a.rating);
  else if (sort === 'rate_asc') results.sort((a, b) => a.hourlyRate - b.hourlyRate);
  else if (sort === 'rate_desc') results.sort((a, b) => b.hourlyRate - a.hourlyRate);
  else if (sort === 'reviews') results.sort((a, b) => b.reviewCount - a.reviewCount);
  else if (sort === 'projects') results.sort((a, b) => b.completedProjects - a.completedProjects);

  const total = results.length;
  const start = (page - 1) * limit;
  const paginated = results.slice(start, start + Number(limit));

  res.json({ professionals: paginated, total, page: Number(page), totalPages: Math.ceil(total / limit) });
});

router.get('/trending', (req, res) => {
  const trending = db.professionals
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 6);
  res.json(trending);
});

router.get('/featured', (req, res) => {
  const featured = db.professionals
    .filter(p => p.verified && p.rating >= 4.5)
    .sort((a, b) => b.completedProjects - a.completedProjects)
    .slice(0, 4);
  res.json(featured);
});

router.get('/:id', (req, res) => {
  const professional = db.professionals.find(p => p.id === req.params.id || p.userId === req.params.id);
  if (!professional) return res.status(404).json({ error: 'Professional not found' });
  
  const reviews = db.reviews.filter(r => r.professionalId === professional.id).slice(0, 10);
  res.json({ ...professional, reviews });
});

router.post('/', auth, (req, res) => {
  const existing = db.professionals.find(p => p.userId === req.user.id);
  if (existing) return res.status(400).json({ error: 'Profile already exists' });

  const user = db.users.find(u => u.id === req.user.id);
  const profile = {
    id: uuidv4(),
    userId: req.user.id,
    name: user.name,
    ...req.body,
    rating: 0, reviewCount: 0,
    completedProjects: 0,
    verified: false, available: true,
    avatarInitials: user.avatarInitials,
    avatarColor: user.avatarColor,
    aiSummary: '',
    trustScore: 50,
    createdAt: new Date().toISOString()
  };

  db.professionals.push(profile);
  res.status(201).json(profile);
});

router.put('/:id', auth, (req, res) => {
  const idx = db.professionals.findIndex(p => p.userId === req.user.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  db.professionals[idx] = { ...db.professionals[idx], ...req.body, updatedAt: new Date().toISOString() };
  res.json(db.professionals[idx]);
});

module.exports = router;
