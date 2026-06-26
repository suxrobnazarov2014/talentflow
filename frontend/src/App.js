import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import LandingPage from './pages/LandingPage';
import { LoginPage, SignupPage } from './pages/AuthPages';
import HomePage from './pages/HomePage';
import SearchPage from './pages/SearchPage';
import ProfessionalProfile from './pages/ProfessionalProfile';
import AIMatchPage from './pages/AIMatchPage';
import MessagesPage from './pages/MessagesPage';
import { PaymentsPage, ContractsPage, NotificationsPage, ProfilePage, SettingsPage, AdminDashboard } from './pages/OtherPages';

function ProtectedRoute({ children, adminOnly }) {
  const { user, loading } = useAuth();
  if (loading) return (
    <div style={{ display:'flex',alignItems:'center',justifyContent:'center',height:'100vh' }}>
      <div style={{ textAlign:'center' }}>
        <div style={{ width:48,height:48,background:'linear-gradient(135deg,#2563EB,#7C3AED)',borderRadius:12,display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 16px' }}>
          <span style={{ fontSize:24 }}>⚡</span>
        </div>
        <p style={{ color:'var(--text-muted)',fontSize:14 }}>Loading TalentFlow...</p>
      </div>
    </div>
  );
  if (!user) return <Navigate to="/login" />;
  if (adminOnly && !user.isAdmin) return <Navigate to="/home" />;
  return children;
}

function AppLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <div className="layout">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="main-content">
        <Header onMenuClick={() => setSidebarOpen(true)} />
        {children}
      </div>
    </div>
  );
}

function AppRoutes() {
  const { user } = useAuth();
  return (
    <Routes>
      <Route path="/" element={user ? <Navigate to="/home" /> : <LandingPage />} />
      <Route path="/login" element={user ? <Navigate to="/home" /> : <LoginPage />} />
      <Route path="/signup" element={user ? <Navigate to="/home" /> : <SignupPage />} />
      <Route path="/home" element={<ProtectedRoute><AppLayout><HomePage /></AppLayout></ProtectedRoute>} />
      <Route path="/search" element={<ProtectedRoute><AppLayout><SearchPage /></AppLayout></ProtectedRoute>} />
      <Route path="/professional/:id" element={<ProtectedRoute><AppLayout><ProfessionalProfile /></AppLayout></ProtectedRoute>} />
      <Route path="/ai-match" element={<ProtectedRoute><AppLayout><AIMatchPage /></AppLayout></ProtectedRoute>} />
      <Route path="/messages" element={<ProtectedRoute><AppLayout><MessagesPage /></AppLayout></ProtectedRoute>} />
      <Route path="/payments" element={<ProtectedRoute><AppLayout><PaymentsPage /></AppLayout></ProtectedRoute>} />
      <Route path="/contracts" element={<ProtectedRoute><AppLayout><ContractsPage /></AppLayout></ProtectedRoute>} />
      <Route path="/notifications" element={<ProtectedRoute><AppLayout><NotificationsPage /></AppLayout></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><AppLayout><ProfilePage /></AppLayout></ProtectedRoute>} />
      <Route path="/settings" element={<ProtectedRoute><AppLayout><SettingsPage /></AppLayout></ProtectedRoute>} />
      <Route path="/admin" element={<ProtectedRoute adminOnly><AppLayout><AdminDashboard /></AppLayout></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
        <Toaster position="top-right" toastOptions={{ duration:3000, style:{ background:'var(--bg-card)',color:'var(--text-primary)',border:'1px solid var(--border)',borderRadius:12,fontSize:14,fontFamily:'Inter,sans-serif',boxShadow:'var(--shadow-lg)' }, success:{ iconTheme:{ primary:'#10B981',secondary:'white' } }, error:{ iconTheme:{ primary:'#EF4444',secondary:'white' } } }} />
      </AuthProvider>
    </BrowserRouter>
  );
}
