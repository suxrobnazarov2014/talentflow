import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Home, Search, MessageSquare, FileText, CreditCard, Bell, User, Settings, LogOut, Shield, BarChart3, Zap, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { Avatar } from './UI';

const NAV = [
  { to: '/home', icon: <Home size={18} />, label: 'Home' },
  { to: '/search', icon: <Search size={18} />, label: 'Find Talent' },
  { to: '/ai-match', icon: <Zap size={18} />, label: 'AI Matching' },
  { to: '/messages', icon: <MessageSquare size={18} />, label: 'Messages' },
  { to: '/contracts', icon: <FileText size={18} />, label: 'Contracts' },
  { to: '/payments', icon: <CreditCard size={18} />, label: 'Payments' },
  { to: '/notifications', icon: <Bell size={18} />, label: 'Notifications' },
  { to: '/profile', icon: <User size={18} />, label: 'Profile' },
];

export default function Sidebar({ open, onClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      {open && <div className="overlay" style={{ zIndex: 99 }} onClick={onClose} />}
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        {/* Logo */}
        <div style={{ padding: '20px 20px 16px', borderBottom: '1px solid var(--border)' }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div style={{ width: 32, height: 32, background: 'linear-gradient(135deg,#2563EB,#7C3AED)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Zap size={18} color="white" fill="white" />
              </div>
              <span style={{ fontSize: 18, fontWeight: 800, background: 'linear-gradient(135deg,#2563EB,#7C3AED)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>TalentFlow</span>
            </div>
            <button className="btn btn-ghost btn-icon" onClick={onClose} style={{ display: 'none' }} id="sidebar-close"><X size={18} /></button>
          </div>
        </div>

        {/* User */}
        {user && (
          <div style={{ padding: '16px 16px 12px', borderBottom: '1px solid var(--border)' }}>
            <div className="flex items-center gap-3">
              <Avatar name={user.name} initials={user.avatarInitials} color={user.avatarColor} size="sm" />
              <div style={{ flex: 1, minWidth: 0 }}>
                <p className="font-semibold text-sm truncate">{user.name}</p>
                <p className="text-xs text-muted truncate">{user.role}</p>
              </div>
            </div>
          </div>
        )}

        {/* Nav */}
        <nav style={{ flex: 1, padding: '8px 8px', overflowY: 'auto' }}>
          {NAV.map(item => (
            <NavLink key={item.to} to={item.to} onClick={onClose}
              style={({ isActive }) => ({
                display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px',
                borderRadius: 10, marginBottom: 2, textDecoration: 'none', fontSize: 14, fontWeight: 500,
                transition: 'all 0.2s',
                background: isActive ? 'var(--primary-light)' : 'transparent',
                color: isActive ? 'var(--primary)' : 'var(--text-secondary)',
              })}>
              {item.icon}
              {item.label}
            </NavLink>
          ))}

          {user?.isAdmin && (
            <>
              <div style={{ height: 1, background: 'var(--border)', margin: '8px 4px' }} />
              <NavLink to="/admin"
                style={({ isActive }) => ({
                  display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px',
                  borderRadius: 10, marginBottom: 2, textDecoration: 'none', fontSize: 14, fontWeight: 500,
                  background: isActive ? '#FEF3C7' : 'transparent',
                  color: isActive ? '#D97706' : 'var(--text-secondary)',
                })}>
                <Shield size={18} />
                Admin Panel
              </NavLink>
            </>
          )}
        </nav>

        {/* Bottom */}
        <div style={{ padding: '8px 8px 16px', borderTop: '1px solid var(--border)' }}>
          <NavLink to="/settings"
            style={({ isActive }) => ({
              display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px',
              borderRadius: 10, marginBottom: 2, textDecoration: 'none', fontSize: 14, fontWeight: 500,
              background: isActive ? 'var(--primary-light)' : 'transparent',
              color: isActive ? 'var(--primary)' : 'var(--text-secondary)',
            })}>
            <Settings size={18} />
            Settings
          </NavLink>
          <button onClick={handleLogout} className="btn btn-ghost w-full" style={{ justifyContent: 'flex-start', gap: 10, padding: '10px 12px', borderRadius: 10, color: 'var(--error)' }}>
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}
