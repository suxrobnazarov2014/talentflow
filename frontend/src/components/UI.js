import React from 'react';
import { CheckCircle, Star } from 'lucide-react';

export const Avatar = ({ name, initials, color, size = 'md', src }) => {
  const sizes = { sm: 'avatar-sm', md: 'avatar-md', lg: 'avatar-lg', xl: 'avatar-xl', '2xl': 'avatar-2xl' };
  return (
    <div className={`avatar ${sizes[size]}`} style={{ background: src ? 'transparent' : (color || '#3B82F6') }}>
      {src ? <img src={src} alt={name} /> : (initials || (name ? name.slice(0, 2).toUpperCase() : '?'))}
    </div>
  );
};

export const Stars = ({ rating, size = 14 }) => (
  <div className="stars">
    {[1, 2, 3, 4, 5].map(i => (
      <Star key={i} size={size} className={`star ${i <= Math.round(rating) ? 'filled' : ''}`}
        fill={i <= Math.round(rating) ? '#F59E0B' : 'none'} />
    ))}
  </div>
);

export const VerifiedBadge = ({ size = 14 }) => (
  <CheckCircle size={size} className="verified-badge" fill="#2563EB" color="white" />
);

export const Spinner = ({ size = 20 }) => (
  <div className="spinner" style={{ width: size, height: size }} />
);

export const SkeletonCard = () => (
  <div className="card p-4">
    <div className="flex gap-3 mb-3">
      <div className="skeleton" style={{ width: 60, height: 60, borderRadius: '50%' }} />
      <div style={{ flex: 1 }}>
        <div className="skeleton mb-2" style={{ height: 16, width: '60%' }} />
        <div className="skeleton" style={{ height: 13, width: '40%' }} />
      </div>
    </div>
    <div className="skeleton mb-2" style={{ height: 13, width: '100%' }} />
    <div className="skeleton mb-4" style={{ height: 13, width: '80%' }} />
    <div className="flex gap-2">
      <div className="skeleton" style={{ height: 26, width: 60, borderRadius: 99 }} />
      <div className="skeleton" style={{ height: 26, width: 80, borderRadius: 99 }} />
    </div>
  </div>
);

export const Badge = ({ children, variant = 'blue' }) => (
  <span className={`badge badge-${variant}`}>{children}</span>
);

export const MatchScore = ({ score }) => {
  const color = score >= 90 ? '#10B981' : score >= 75 ? '#3B82F6' : '#F59E0B';
  return (
    <div style={{
      width: 52, height: 52, borderRadius: '50%', position: 'relative', display: 'flex',
      alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      background: `conic-gradient(${color} ${score * 3.6}deg, #E2E8F0 0)`
    }}>
      <div style={{ position: 'absolute', inset: 6, borderRadius: '50%', background: 'var(--bg-card)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ fontSize: 11, fontWeight: 800, color }}>{score}%</span>
      </div>
    </div>
  );
};

export const TrustScore = ({ score }) => (
  <div>
    <div className="flex justify-between text-sm mb-1">
      <span className="text-secondary">Trust Score</span>
      <span className="font-semibold">{score}%</span>
    </div>
    <div className="progress">
      <div className="progress-fill" style={{ width: `${score}%`, background: score >= 80 ? 'var(--success)' : 'var(--primary)' }} />
    </div>
  </div>
);

export const Modal = ({ open, onClose, children, title }) => {
  if (!open) return null;
  return (
    <>
      <div className="overlay" onClick={onClose} />
      <div className="modal">
        {title && (
          <div className="flex justify-between items-center mb-6">
            <h2 style={{ fontSize: 20, fontWeight: 700 }}>{title}</h2>
            <button className="btn btn-ghost btn-icon" onClick={onClose}>✕</button>
          </div>
        )}
        {children}
      </div>
    </>
  );
};

export const StatCard = ({ label, value, icon, color = 'var(--primary)', trend }) => (
  <div className="card p-6">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-secondary text-sm mb-1">{label}</p>
        <p style={{ fontSize: 28, fontWeight: 800, color: 'var(--text-primary)' }}>{value}</p>
        {trend && <p className="text-xs mt-1" style={{ color: trend > 0 ? 'var(--success)' : 'var(--error)' }}>
          {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}% vs last month
        </p>}
      </div>
      <div style={{ width: 48, height: 48, borderRadius: 12, background: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color }}>
        {icon}
      </div>
    </div>
  </div>
);

export const EmptyState = ({ icon, title, message, action }) => (
  <div style={{ textAlign: 'center', padding: '60px 24px' }}>
    <div style={{ fontSize: 48, marginBottom: 16 }}>{icon || '📭'}</div>
    <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>{title}</h3>
    <p className="text-secondary" style={{ marginBottom: 24 }}>{message}</p>
    {action}
  </div>
);

export const CountryFlag = ({ country }) => {
  const flags = { USA: '🇺🇸', UK: '🇬🇧', Canada: '🇨🇦', Germany: '🇩🇪', Australia: '🇦🇺', Japan: '🇯🇵', France: '🇫🇷', Singapore: '🇸🇬', UAE: '🇦🇪', Netherlands: '🇳🇱' };
  return <span>{flags[country] || '🌍'}</span>;
};
