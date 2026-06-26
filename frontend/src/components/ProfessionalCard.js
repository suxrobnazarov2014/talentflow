import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Star, CheckCircle, Clock, Briefcase } from 'lucide-react';
import { Avatar, Stars, VerifiedBadge, MatchScore, CountryFlag } from './UI';

export default function ProfessionalCard({ professional, showMatch = false }) {
  const nav = useNavigate();
  const p = professional;

  return (
    <div className="card card-hover" style={{ cursor: 'pointer', overflow: 'hidden' }}
      onClick={() => nav(`/professional/${p.id}`)}>
      {/* Header */}
      <div style={{ padding: '20px 20px 16px', position: 'relative' }}>
        <div className="flex gap-3">
          <div style={{ position: 'relative', flexShrink: 0 }}>
            <Avatar name={p.name} initials={p.avatarInitials} color={p.avatarColor} size="lg" />
            {p.available && (
              <div style={{
                position: 'absolute', bottom: 2, right: 2, width: 12, height: 12,
                background: '#10B981', borderRadius: '50%', border: '2px solid var(--bg-card)'
              }} />
            )}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="flex items-center gap-1 mb-0.5">
              <h3 className="font-semibold truncate" style={{ fontSize: 15 }}>{p.name}</h3>
              {p.verified && <VerifiedBadge size={14} />}
            </div>
            <p className="text-sm text-secondary truncate">{p.title || p.role}</p>
            <div className="flex items-center gap-1 mt-1">
              <CountryFlag country={p.country} />
              <span className="text-xs text-muted">{p.country}</span>
            </div>
          </div>
          {showMatch && p.matchScore && <MatchScore score={p.matchScore} />}
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '0 20px 16px' }}>
        <p className="text-sm text-secondary line-clamp-2 mb-3" style={{ lineHeight: 1.5 }}>
          {p.bio || p.aiSummary}
        </p>

        {/* Skills */}
        <div className="flex gap-1 flex-wrap mb-3">
          {(p.skills || []).slice(0, 3).map(s => (
            <span key={s} className="tag" style={{ fontSize: 11 }}>{s}</span>
          ))}
          {(p.skills || []).length > 3 && (
            <span className="tag" style={{ fontSize: 11, background: 'var(--bg-secondary)', color: 'var(--text-muted)' }}>+{p.skills.length - 3}</span>
          )}
        </div>

        {/* Stats row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Stars rating={p.rating} size={12} />
            <span className="font-semibold text-sm">{p.rating}</span>
            <span className="text-xs text-muted">({p.reviewCount})</span>
          </div>
          <div className="flex items-center gap-3 text-xs text-muted">
            <span className="flex items-center gap-1">
              <Briefcase size={11} />
              {p.completedProjects} jobs
            </span>
            <span style={{ fontWeight: 700, fontSize: 15, color: 'var(--text-primary)' }}>
              ${p.hourlyRate}<span style={{ fontWeight: 400, fontSize: 11, color: 'var(--text-muted)' }}>/hr</span>
            </span>
          </div>
        </div>

        {showMatch && p.matchReason && (
          <div style={{ marginTop: 12, padding: '8px 12px', background: 'var(--primary-light)', borderRadius: 8 }}>
            <p style={{ fontSize: 12, color: 'var(--primary)', fontWeight: 500 }}>✨ {p.matchReason}</p>
          </div>
        )}
      </div>
    </div>
  );
}
