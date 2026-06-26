const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'talentflow-secret-2024';

module.exports = (io) => {
  io.use((socket, next) => {
    const token = socket.handshake.auth?.token;
    if (token) {
      try {
        socket.user = jwt.verify(token, JWT_SECRET);
      } catch {}
    }
    next();
  });

  io.on('connection', (socket) => {
    if (socket.user) socket.join(`user:${socket.user.id}`);

    socket.on('join_conversation', (conversationId) => {
      socket.join(conversationId);
    });

    socket.on('leave_conversation', (conversationId) => {
      socket.leave(conversationId);
    });

    socket.on('typing', ({ conversationId, isTyping }) => {
      socket.to(conversationId).emit('user_typing', {
        userId: socket.user?.id, isTyping
      });
    });

    socket.on('disconnect', () => {});
  });
};
