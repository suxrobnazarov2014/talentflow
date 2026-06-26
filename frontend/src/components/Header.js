import React, { useState, useEffect } from 'react';
import { Menu, Bell, Moon, Sun, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Avatar } from './UI';
import { notificationsAPI } from '../services/api';

export default function Header({ onMenuClick }) {
  const { user, theme, toggleTheme } = useAuth();
  const nav = useNavigate();
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    notificationsAPI.list().then(r => {
      setUnread(r.data.filter(n => !n.read).length);
    }).catch(() => {});
  }, []);

  return (
    <header className="page-header">
      <button className="btn btn-ghost btn-icon" onClick={onMenuClick} style={{ marginRight: 8 }}>
        <Menu size={20} />
      </button>
      <div style={{ flex: 1 }} />
      <div className="flex items-center gap-2">
        <button className="btn btn-ghost btn-icon" onClick={toggleTheme} title={theme === 'dark' ? 'Light mode' : 'Dark mode'}>
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button className="btn btn-ghost btn-icon" style={{ position: 'relative' }} onClick={() => nav('/notifications')}>
          <Bell size={18} />
          {unread > 0 && (
            <span style={{ position: 'absolute', top: 6, right: 6, width: 8, height: 8, background: 'var(--error)', borderRadius: '50%' }} />
          )}
        </button>
        <button onClick={() => nav('/profile')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
          <Avatar name={user?.name} initials={user?.avatarInitials} color={user?.avatarColor} size="sm" />
        </button>
      </div>
    </header>
  );
}
