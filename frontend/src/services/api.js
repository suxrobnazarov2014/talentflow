import axios from 'axios';

const BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({ baseURL: BASE });

api.interceptors.request.use(cfg => {
  const token = localStorage.getItem('tf_token');
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});

api.interceptors.response.use(r => r, err => {
  if (err.response?.status === 401) {
    localStorage.removeItem('tf_token');
    localStorage.removeItem('tf_user');
    window.location.href = '/login';
  }
  return Promise.reject(err);
});

export const authAPI = {
  login: (data) => api.post('/auth/login', data),
  signup: (data) => api.post('/auth/signup', data),
  google: (data) => api.post('/auth/google', data),
  apple: (data) => api.post('/auth/apple', data),
};

export const professionalsAPI = {
  list: (params) => api.get('/professionals', { params }),
  get: (id) => api.get(`/professionals/${id}`),
  trending: () => api.get('/professionals/trending'),
  featured: () => api.get('/professionals/featured'),
  create: (data) => api.post('/professionals', data),
  update: (id, data) => api.put(`/professionals/${id}`, data),
};

export const usersAPI = {
  me: () => api.get('/users/me'),
  update: (data) => api.put('/users/me', data),
  get: (id) => api.get(`/users/${id}`),
  save: (id) => api.post(`/users/saved/${id}`),
  saved: () => api.get('/users/saved/list'),
};

export const aiAPI = {
  match: (data) => api.post('/ai/match', data),
  chat: (data) => api.post('/ai/chat', data),
  translate: (data) => api.post('/ai/translate', data),
  generateSummary: (data) => api.post('/ai/generate-summary', data),
  suggestReplies: (data) => api.post('/ai/suggest-replies', data),
};

export const messagesAPI = {
  conversations: () => api.get('/messages/conversations'),
  messages: (id) => api.get(`/messages/conversations/${id}/messages`),
  createConversation: (data) => api.post('/messages/conversations', data),
  send: (convId, data) => api.post(`/messages/conversations/${convId}/messages`, data),
};

export const paymentsAPI = {
  list: () => api.get('/payments'),
  create: (data) => api.post('/payments', data),
  release: (id) => api.post(`/payments/${id}/release`),
};

export const contractsAPI = {
  list: () => api.get('/contracts'),
  create: (data) => api.post('/contracts', data),
  updateStatus: (id, status) => api.put(`/contracts/${id}/status`, { status }),
};

export const reviewsAPI = {
  list: (professionalId) => api.get(`/reviews/professional/${professionalId}`),
  create: (data) => api.post('/reviews', data),
};

export const notificationsAPI = {
  list: () => api.get('/notifications'),
  readAll: () => api.put('/notifications/read-all'),
  read: (id) => api.put(`/notifications/${id}/read`),
};

export const adminAPI = {
  stats: () => api.get('/admin/stats'),
  users: (params) => api.get('/admin/users', { params }),
  banUser: (id) => api.put(`/admin/users/${id}/ban`),
  verifications: () => api.get('/admin/verifications'),
  reviewVerification: (id, status) => api.put(`/admin/verifications/${id}`, { status }),
  payments: () => api.get('/admin/payments'),
};

export const verificationAPI = {
  submit: (data) => api.post('/verification/submit', data),
  status: () => api.get('/verification/status'),
};

export default api;
