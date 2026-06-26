const express = require('express');
const router = express.Router();
const db = require('../models/db');
const { auth } = require('../middleware/auth');
const { v4: uuidv4 } = require('uuid');

router.get('/conversations', auth, (req, res) => {
  const convs = db.conversations
    .filter(c => c.participants.includes(req.user.id))
    .map(c => {
      const otherId = c.participants.find(p => p !== req.user.id);
      const other = db.users.find(u => u.id === otherId);
      const lastMsg = db.messages.filter(m => m.conversationId === c.id).slice(-1)[0];
      const unread = db.messages.filter(m => m.conversationId === c.id && m.senderId !== req.user.id && !m.read).length;
      return { ...c, other, lastMessage: lastMsg, unreadCount: unread };
    })
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  res.json(convs);
});

router.get('/conversations/:id/messages', auth, (req, res) => {
  const msgs = db.messages
    .filter(m => m.conversationId === req.params.id)
    .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  // Mark as read
  msgs.forEach(m => { if (m.senderId !== req.user.id) m.read = true; });
  res.json(msgs);
});

router.post('/conversations', auth, (req, res) => {
  const { recipientId } = req.body;
  let conv = db.conversations.find(c =>
    c.participants.includes(req.user.id) && c.participants.includes(recipientId)
  );
  if (!conv) {
    conv = {
      id: uuidv4(),
      participants: [req.user.id, recipientId],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    db.conversations.push(conv);
  }
  res.json(conv);
});

router.post('/conversations/:id/messages', auth, (req, res) => {
  const { content, type = 'text' } = req.body;
  const msg = {
    id: uuidv4(),
    conversationId: req.params.id,
    senderId: req.user.id,
    content, type,
    read: false,
    createdAt: new Date().toISOString()
  };
  db.messages.push(msg);

  const conv = db.conversations.find(c => c.id === req.params.id);
  if (conv) conv.updatedAt = new Date().toISOString();

  const io = req.app.get('io');
  if (io) io.to(req.params.id).emit('new_message', msg);

  res.status(201).json(msg);
});

module.exports = router;
