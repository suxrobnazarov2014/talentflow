# TalentFlow — Global AI-Powered Talent Marketplace

A full-stack platform built with React (frontend) and Node.js/Express (backend).

## 🚀 Quick Start

### Backend
```bash
cd backend
npm install
npm start
# Runs on http://localhost:5000
```

### Frontend
```bash
cd frontend
npm install
npm start
# Runs on http://localhost:3000
```

---

## 🏗️ Architecture

### Frontend (React)
- `src/pages/` — All page components
- `src/components/` — Reusable UI components
- `src/contexts/AuthContext.js` — Auth state management
- `src/services/api.js` — Axios API layer

### Backend (Node.js + Express)
- `src/routes/` — REST API endpoints
- `src/models/db.js` — In-memory database with seed data
- `src/middleware/auth.js` — JWT authentication
- `src/socket/socketHandler.js` — WebSocket (Socket.io)

---

## ✨ Features

| Feature | Status |
|---|---|
| Landing Page | ✅ |
| Sign Up / Login (Email, Google, Apple) | ✅ |
| Role Selection (10 roles) | ✅ |
| Home Dashboard | ✅ |
| Global Search with Filters | ✅ |
| Professional Profiles | ✅ |
| AI Talent Matching (Claude API) | ✅ |
| Real-time Messaging (Socket.io) | ✅ |
| AI Translation | ✅ |
| AI Suggested Replies | ✅ |
| Verification System | ✅ |
| Ratings & Reviews | ✅ |
| Payments & Escrow | ✅ |
| Digital Contracts | ✅ |
| Notifications | ✅ |
| User Profile | ✅ |
| Dark Mode | ✅ |
| Admin Dashboard | ✅ |
| Analytics Charts | ✅ |
| Mobile Responsive | ✅ |

---

## 🎨 Design System

- **Font**: Inter (Google Fonts)
- **Primary**: #2563EB (Blue)
- **Secondary**: #7C3AED (Purple)
- **Success**: #10B981 (Green)
- **Border Radius**: 8px / 12px / 16px / 24px
- **Shadows**: 3-level shadow system

---

## 🔐 Auth

JWT tokens stored in localStorage. Protected routes redirect to /login.

**Demo login**: Any email + any password (server accepts all for demo)

**Admin access**: Sign up with `admin@talentflow.com`

---

## 🤖 AI Features (Anthropic Claude)

Set your API key in backend `.env`:
```
ANTHROPIC_API_KEY=sk-ant-...
JWT_SECRET=your-secret
PORT=5000
```

AI endpoints:
- `POST /api/ai/match` — AI talent matching
- `POST /api/ai/chat` — AI assistant
- `POST /api/ai/translate` — Real-time translation
- `POST /api/ai/suggest-replies` — Chat reply suggestions
- `POST /api/ai/generate-summary` — Profile summaries

---

## 📦 Tech Stack

**Frontend**: React 18, React Router v6, Axios, Socket.io-client, Recharts, React Hot Toast, Lucide React

**Backend**: Node.js, Express, Socket.io, JWT, bcryptjs, UUID

**AI**: Anthropic Claude API (claude-sonnet-4-6)

---

## 📱 Responsive

- Desktop: Full sidebar layout
- Tablet: Collapsible sidebar
- Mobile: Hamburger menu, responsive grids

---

## 🚀 Production Deployment

**Frontend**: Deploy to Vercel/Netlify
Set `REACT_APP_API_URL=https://your-api.com/api`

**Backend**: Deploy to Railway/Render/Heroku
Set env vars: `JWT_SECRET`, `ANTHROPIC_API_KEY`, `PORT`

For production: Replace in-memory DB (`src/models/db.js`) with PostgreSQL or MongoDB.
