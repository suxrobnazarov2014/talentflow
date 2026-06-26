import React, { useState } from 'react';
import { Zap, Send, Sparkles, ArrowRight } from 'lucide-react';
import { aiAPI } from '../services/api';
import ProfessionalCard from '../components/ProfessionalCard';
import { Spinner } from '../components/UI';
import toast from 'react-hot-toast';

const EXAMPLES = [
  'I need a senior React developer with 5+ years experience for a 3-month fintech project. Budget $5000.',
  'Looking for a corporate lawyer specializing in M&A for a startup acquisition deal.',
  'Need a UI/UX designer to redesign our mobile app with Figma. 2 week timeline.',
  'Seeking a cardiologist for telemedicine consultations, must speak Arabic and English.',
];

export default function AIMatchPage() {
  const [description, setDescription] = useState('');
  const [budget, setBudget] = useState('');
  const [timeline, setTimeline] = useState('');
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleMatch = async () => {
    if (!description.trim()) { toast.error('Please describe what you need'); return; }
    setLoading(true);
    setSearched(true);
    try {
      const { data } = await aiAPI.match({ description, budget, timeline });
      setMatches(data.matches || []);
      if (data.matches?.length === 0) toast('No matches found. Try a broader description.', { icon: '🤔' });
    } catch (err) {
      toast.error('AI matching failed. Please try again.');
      // Use fallback mock data
      setMatches([]);
    } finally { setLoading(false); }
  };

  return (
    <div className="animate-fade">
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg,#1D4ED8,#7C3AED)', padding: '40px 24px' }}>
        <div className="container-narrow" style={{ margin: '0 auto', textAlign: 'center' }}>
          <div style={{ width: 56, height: 56, background: 'rgba(255,255,255,0.2)', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
            <Zap size={28} color="white" fill="white" />
          </div>
          <h1 style={{ fontSize: 32, fontWeight: 900, color: 'white', marginBottom: 12 }}>AI Talent Matching</h1>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 16, lineHeight: 1.6 }}>
            Describe your project or need in plain language. Our AI will find the best professionals globally and rank them by compatibility.
          </p>
        </div>
      </div>

      <div className="page-body">
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          {/* Input card */}
          <div className="card p-6 mb-6">
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 4 }}>Describe What You Need</h2>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 16 }}>The more detail you provide, the better the matches.</p>

            <textarea
              className="input"
              style={{ minHeight: 120, resize: 'vertical', lineHeight: 1.6, marginBottom: 16 }}
              placeholder="e.g. I need a senior React developer for a 3-month fintech project. Looking for someone with TypeScript, Node.js, and AWS experience. Budget around $5,000..."
              value={description}
              onChange={e => setDescription(e.target.value)}
            />

            <div className="grid-2 mb-16px" style={{ gap: 12, marginBottom: 16 }}>
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, display: 'block', marginBottom: 6, color: 'var(--text-secondary)' }}>Budget (optional)</label>
                <input className="input" placeholder="e.g. $5,000 or $100/hr" value={budget} onChange={e => setBudget(e.target.value)} />
              </div>
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, display: 'block', marginBottom: 6, color: 'var(--text-secondary)' }}>Timeline (optional)</label>
                <input className="input" placeholder="e.g. 2 weeks, 3 months" value={timeline} onChange={e => setTimeline(e.target.value)} />
              </div>
            </div>

            <button className="btn btn-primary btn-lg w-full" onClick={handleMatch} disabled={loading || !description.trim()}>
              {loading ? <><Spinner /> Finding Best Matches...</> : <><Sparkles size={18} /> Find My Perfect Match</>}
            </button>

            {/* Example prompts */}
            <div style={{ marginTop: 20 }}>
              <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 10, fontWeight: 600 }}>EXAMPLE PROMPTS</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {EXAMPLES.map((ex, i) => (
                  <button key={i} onClick={() => setDescription(ex)}
                    style={{ textAlign: 'left', padding: '10px 14px', background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: 8, cursor: 'pointer', fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.4, fontFamily: 'inherit', transition: 'all 0.15s' }}
                    onMouseOver={e => { e.currentTarget.style.borderColor = 'var(--primary)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
                    onMouseOut={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}>
                    "{ex}"
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results */}
          {loading && (
            <div className="card p-8" style={{ textAlign: 'center' }}>
              <div style={{ width: 64, height: 64, background: 'var(--primary-light)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                <Zap size={28} color="var(--primary)" className="animate-pulse" />
              </div>
              <h3 style={{ fontWeight: 700, fontSize: 18, marginBottom: 8 }}>AI is analyzing your request...</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>Scanning 50,000+ professionals worldwide</p>
              <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 300, margin: '24px auto 0' }}>
                {['Analyzing requirements...', 'Matching skills & experience...', 'Calculating compatibility scores...', 'Ranking top candidates...'].map((step, i) => (
                  <div key={i} className="flex items-center gap-2" style={{ fontSize: 13, color: 'var(--text-muted)', animation: `fadeIn 0.4s ease ${i * 0.3}s both` }}>
                    <Spinner size={12} />
                    {step}
                  </div>
                ))}
              </div>
            </div>
          )}

          {!loading && searched && matches.length > 0 && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
                <Sparkles size={18} color="var(--primary)" />
                <h2 style={{ fontSize: 18, fontWeight: 800 }}>AI Found {matches.length} Top Matches</h2>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {matches.map((p, i) => (
                  <div key={p.id} style={{ position: 'relative' }}>
                    {i === 0 && (
                      <div style={{ position: 'absolute', top: -10, left: 16, background: 'var(--primary)', color: 'white', padding: '2px 12px', borderRadius: 99, fontSize: 11, fontWeight: 700, zIndex: 1 }}>
                        🏆 BEST MATCH
                      </div>
                    )}
                    <ProfessionalCard professional={p} showMatch={true} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {!loading && searched && matches.length === 0 && (
            <div className="card p-8" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>🤖</div>
              <h3 style={{ fontWeight: 700, fontSize: 18, marginBottom: 8 }}>No perfect matches found</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>Try broadening your description or adjusting requirements.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
