import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Zap, TrendingUp, Star, ArrowRight, Sparkles } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { professionalsAPI } from '../services/api';
import ProfessionalCard from '../components/ProfessionalCard';
import { SkeletonCard, Avatar } from '../components/UI';
import toast from 'react-hot-toast';

const QUICK_SEARCHES = ['React Developer', 'UI Designer', 'Contract Lawyer', 'Data Scientist', 'Marketing Consultant', 'iOS Developer'];

export default function HomePage() {
  const { user } = useAuth();
  const nav = useNavigate();
  const [search, setSearch] = useState('');
  const [trending, setTrending] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      professionalsAPI.trending(),
      professionalsAPI.featured()
    ]).then(([t, f]) => {
      setTrending(t.data);
      setFeatured(f.data);
    }).catch(() => toast.error('Failed to load professionals'))
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) nav(`/search?q=${encodeURIComponent(search.trim())}`);
  };

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="animate-fade">
      {/* Welcome Hero */}
      <div style={{ background: 'linear-gradient(135deg,#EFF6FF 0%,#FAF5FF 100%)', padding: '32px 24px 40px', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div className="flex items-center gap-3 mb-6">
            <Avatar name={user?.name} initials={user?.avatarInitials} color={user?.avatarColor} size="md" />
            <div>
              <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>{greeting},</p>
              <h1 style={{ fontSize: 22, fontWeight: 800 }}>{user?.name?.split(' ')[0]} 👋</h1>
            </div>
          </div>

          {/* Search Bar */}
          <form onSubmit={handleSearch}>
            <div style={{ position: 'relative', maxWidth: 680 }}>
              <Search size={18} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input
                className="input input-lg w-full"
                style={{ paddingLeft: 48, paddingRight: 120, borderRadius: 16, fontSize: 15, boxShadow: 'var(--shadow-md)' }}
                placeholder="Search any profession worldwide..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              <button type="submit" className="btn btn-primary"
                style={{ position: 'absolute', right: 6, top: '50%', transform: 'translateY(-50%)', borderRadius: 10, padding: '8px 18px' }}>
                <Search size={14} /> Search
              </button>
            </div>
          </form>

          {/* Quick searches */}
          <div className="flex gap-2 flex-wrap mt-4">
            <span style={{ fontSize: 13, color: 'var(--text-muted)', alignSelf: 'center' }}>Trending:</span>
            {QUICK_SEARCHES.map(q => (
              <button key={q} className="chip" onClick={() => nav(`/search?q=${encodeURIComponent(q)}`)}>
                {q}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="page-body">
        <div className="container">
          {/* AI Match CTA */}
          <div className="card mb-6" style={{ background: 'linear-gradient(135deg,#2563EB,#7C3AED)', border: 'none', padding: '24px 28px' }}>
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles size={18} color="rgba(255,255,255,0.9)" />
                  <span style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.8)' }}>AI Matching</span>
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 800, color: 'white', marginBottom: 4 }}>Let AI find your perfect match</h3>
                <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 14 }}>Describe your project and get ranked recommendations in seconds.</p>
              </div>
              <button className="btn btn-lg" style={{ background: 'white', color: 'var(--primary)', fontWeight: 700, flexShrink: 0 }}
                onClick={() => nav('/ai-match')}>
                Try AI Matching <ArrowRight size={16} />
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid-4 mb-8">
            {[
              { label: 'Professionals', value: '50,000+', icon: '👥', color: '#3B82F6' },
              { label: 'Countries', value: '150+', icon: '🌍', color: '#10B981' },
              { label: 'Avg Rating', value: '4.8★', icon: '⭐', color: '#F59E0B' },
              { label: 'Satisfaction', value: '98%', icon: '✅', color: '#8B5CF6' },
            ].map(s => (
              <div key={s.label} className="card p-4" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 28, marginBottom: 4 }}>{s.icon}</div>
                <div style={{ fontSize: 22, fontWeight: 800, color: s.color }}>{s.value}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Featured */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 2 }}>⭐ Featured Experts</h2>
                <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Top-rated verified professionals</p>
              </div>
              <button className="btn btn-secondary btn-sm" onClick={() => nav('/search?verified=true&sort=rating')}>View all <ArrowRight size={14} /></button>
            </div>
            {loading ? (
              <div className="grid-4">{[1,2,3,4].map(i => <SkeletonCard key={i} />)}</div>
            ) : (
              <div className="grid-4">
                {featured.slice(0,4).map(p => <ProfessionalCard key={p.id} professional={p} />)}
              </div>
            )}
          </div>

          {/* Trending */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 2 }}>🔥 Trending Professionals</h2>
                <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Most hired this week</p>
              </div>
              <button className="btn btn-secondary btn-sm" onClick={() => nav('/search')}>View all <ArrowRight size={14} /></button>
            </div>
            {loading ? (
              <div className="grid-3">{[1,2,3].map(i => <SkeletonCard key={i} />)}</div>
            ) : (
              <div className="grid-3">
                {trending.slice(0,6).map(p => <ProfessionalCard key={p.id} professional={p} />)}
              </div>
            )}
          </div>

          {/* Browse by role */}
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 800, marginBottom: 4 }}>Browse by Profession</h2>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 16 }}>Find experts in any field</p>
            <div className="grid-4">
              {[
                { role: 'Developer', icon: '💻', color: '#3B82F6', count: '12,400+' },
                { role: 'Designer', icon: '🎨', color: '#EC4899', count: '8,200+' },
                { role: 'Lawyer', icon: '⚖️', color: '#8B5CF6', count: '3,100+' },
                { role: 'Doctor', icon: '🏥', color: '#10B981', count: '2,900+' },
                { role: 'Consultant', icon: '📊', color: '#F59E0B', count: '6,500+' },
                { role: 'HR', icon: '👥', color: '#06B6D4', count: '4,300+' },
                { role: 'Freelancer', icon: '💼', color: '#EF4444', count: '9,800+' },
                { role: 'Other', icon: '✨', color: '#6366F1', count: '5,000+' },
              ].map(cat => (
                <button key={cat.role} onClick={() => nav(`/search?role=${cat.role}`)}
                  className="card card-hover"
                  style={{ padding: '20px 16px', textAlign: 'center', cursor: 'pointer', border: 'none', background: 'var(--bg-card)', fontFamily: 'inherit', width: '100%' }}>
                  <div style={{ fontSize: 28, marginBottom: 8 }}>{cat.icon}</div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--text-primary)', marginBottom: 2 }}>{cat.role}</div>
                  <div style={{ fontSize: 12, color: cat.color, fontWeight: 600 }}>{cat.count}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
