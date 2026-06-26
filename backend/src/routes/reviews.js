const express = require('express');
const router = express.Router();
const db = require('../models/db');
const { auth } = require('../middleware/auth');
const { v4: uuidv4 } = require('uuid');

router.get('/professional/:id', (req, res) => {
  const reviews = db.reviews
    .filter(r => r.professionalId === req.params.id)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  res.json(reviews);
});

router.post('/', auth, (req, res) => {
  const { professionalId, rating, comment, contractId } = req.body;
  const reviewer = db.users.find(u => u.id === req.user.id);
  
  const review = {
    id: uuidv4(),
    professionalId, contractId,
    reviewerId: req.user.id,
    reviewerName: reviewer?.name || 'Anonymous',
    reviewerInitials: reviewer?.avatarInitials || 'AN',
    reviewerColor: reviewer?.avatarColor || '#3B82F6',
    rating: Number(rating),
    comment,
    createdAt: new Date().toISOString()
  };
  db.reviews.push(review);

  // Update professional rating
  const prof = db.professionals.find(p => p.id === professionalId);
  if (prof) {
    const profReviews = db.reviews.filter(r => r.professionalId === professionalId);
    prof.rating = parseFloat((profReviews.reduce((s, r) => s + r.rating, 0) / profReviews.length).toFixed(1));
    prof.reviewCount = profReviews.length;
    prof.trustScore = Math.min(100, 50 + prof.rating * 8 + Math.min(prof.completedProjects, 25));
  }

  db.notifications.push({
    id: uuidv4(), userId: prof?.userId,
    title: 'New Review',
    message: `${reviewer?.name} left you a ${rating}-star review.`,
    type: 'review', read: false,
    createdAt: new Date().toISOString()
  });

  res.status(201).json(review);
});

module.exports = router;
