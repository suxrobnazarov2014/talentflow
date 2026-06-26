import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MapPin, Star, CheckCircle, MessageSquare, Globe, Briefcase, Award, Clock, TrendingUp, Heart, Share2, Video, Phone } from 'lucide-react';
import { professionalsAPI, messagesAPI, usersAPI } from '../services/api';
import { Avatar, Stars, VerifiedBadge, TrustScore, CountryFlag, Spinner, Modal } from '../components/UI';
import toast from 'react-hot-toast';
import { useAuth } from '../contexts/AuthContext';

export default function ProfessionalProfile() {
  const { id } = useParams();
  const nav = useNavigate();
  const { user } = useAuth();
  const [pro, setPro] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);
  const [tab, setTab] = useState('overview');
  const [showHireModal, setShowHireModal] = useState(false);
  const [contacting, setContacting] = useState(false);

  useEffect(() => {
    professionalsAPI.get(id).then(r => setPro(r.data)).catch(() => toast.error('Profile not found')).finally(() => setLoading(false));
  }, [id]);

  const handleContact = async () => {
    if (!user) { nav('/login'); return; }
    setContacting(true);
    try {
      const { data: conv } = await messagesAPI.createConversation({ recipientId: pro.userId });
      nav(`/messages?conv=${conv.id}`);
    } catch { toast.error('Failed to start conversation'); }
    finally { setContacting(false); }
  };

  const handleSave = async () => {
    if (!user) { nav('/login'); return; }
    await usersAPI.save(pro.id);
    setSaved(!saved);
    toast.success(saved ? 'Removed from saved' : 'Saved to your list');
  };

  if (loading) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh' }}>
      <Spinner size={32} />
    </div>
  );
  if (!pro) return <div className="page-body"><p>Professional not found</p></div>;

  return (
    <div className="animate-fade">
      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg,#EFF6FF,#FAF5FF)', padding: '32px 24px', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div className="flex gap-6 flex-wrap">
            <div style={{ position: 'relative' }}>
              <Avatar name={pro.name} initials={pro.avatarInitials} color={pro.avatarColor} size="2xl" />
              {pro.available && (
                <div style={{ position: 'absolute', bottom: 6, right: 6, width: 18, height: 18, background: '#10B981', borderRadius: '50%', border: '3px solid white' }} />
              )}
            </div>
            <div style={{ flex: 1, minWidth: 200 }}>
              <div className="flex items-center gap-2 mb-1">
                <h1 style={{ fontSize: 28, fontWeight: 900 }}>{pro.name}</h1>
                {pro.verified && <VerifiedBadge size={22} />}
              </div>
              <p style={{ fontSize: 16, color: 'var(--text-secondary)', marginBottom: 8 }}>{pro.title}</p>
              <div className="flex items-center gap-4 flex-wrap mb-4">
                <div className="flex items-center gap-1">
                  <CountryFlag country={pro.country} />
                  <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{pro.country}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Stars rating={pro.rating} />
                  <span style={{ fontWeight: 700 }}>{pro.rating}</span>
                  <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>({pro.reviewCount} reviews)</span>
                </div>
                {pro.available ? (
                  <span className="badge badge-green">● Available Now</span>
                ) : (
                  <span className="badge badge-gray">Unavailable</span>
                )}
              </div>
              <div className="flex gap-2 flex-wrap">
                {(pro.skills || []).map(s => <span key={s} className="tag">{s}</span>)}
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, minWidth: 200 }}>
              <div style={{ textAlign: 'right', marginBottom: 4 }}>
                <span style={{ fontSize: 32, fontWeight: 900, color: 'var(--primary)' }}>${pro.hourlyRate}</span>
                <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>/hour</span>
              </div>
              <button className="btn btn-primary btn-lg" onClick={() => setShowHireModal(true)}>
                <Briefcase size={16} /> Hire Now
              </button>
              <button className="btn btn-secondary" onClick={handleContact} disabled={contacting}>
                {contacting ? <Spinner /> : <><MessageSquare size={16} /> Message</>}
              </button>
              <div className="flex gap-2">
                <button className="btn btn-secondary" style={{ flex: 1 }} onClick={handleSave}>
                  <Heart size={14} fill={saved ? 'currentColor' : 'none'} color={saved ? 'var(--error)' : undefined} />
                  {saved ? 'Saved' : 'Save'}
                </button>
                <button className="btn btn-secondary btn-icon" onClick={() => { navigator.clipboard.writeText(window.location.href); toast.success('Link copied!'); }}>
                  <Share2 size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="page-body">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 24 }} className="profile-grid">
            {/* Main content */}
            <div>
              {/* Stats */}
              <div className="grid-3 mb-6">
                {[
                  { label: 'Completed Projects', value: pro.completedProjects, icon: <Briefcase size={16} /> },
                  { label: 'Success Rate', value: `${pro.successRate || 95}%`, icon: <TrendingUp size={16} /> },
                  { label: 'Response Time', value: pro.responseTime || '< 2 hrs', icon: <Clock size={16} /> },
                ].map(s => (
                  <div key={s.label} className="card p-4" style={{ textAlign: 'center' }}>
                    <div style={{ color: 'var(--primary)', marginBottom: 6 }}>{s.icon}</div>
                    <div style={{ fontSize: 22, fontWeight: 800 }}>{s.value}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Tabs */}
              <div className="tabs mb-6">
                {['overview', 'experience', 'portfolio', 'reviews'].map(t => (
                  <button key={t} className={`tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
                    {t.charAt(0).toUpperCase() + t.slice(1)}
                  </button>
                ))}
              </div>

              {tab === 'overview' && (
                <div>
                  {/* AI Summary */}
                  <div className="card p-5 mb-5" style={{ background: 'var(--primary-light)', border: '1px solid rgba(37,99,235,0.15)' }}>
                    <div className="flex items-center gap-2 mb-3">
                      <span style={{ fontSize: 16 }}>✨</span>
                      <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--primary)' }}>AI-Generated Summary</span>
                    </div>
                    <p style={{ fontSize: 14, lineHeight: 1.7, color: 'var(--text-secondary)' }}>{pro.aiSummary}</p>
                  </div>
                  <div className="card p-5 mb-5">
                    <h3 style={{ fontWeight: 700, fontSize: 16, marginBottom: 12 }}>About</h3>
                    <p style={{ fontSize: 14, lineHeight: 1.7, color: 'var(--text-secondary)' }}>{pro.bio}</p>
                  </div>
                  <div className="card p-5">
                    <h3 style={{ fontWeight: 700, fontSize: 16, marginBottom: 12 }}>Languages</h3>
                    <div className="flex gap-2 flex-wrap">
                      {(pro.languages || []).map(l => <span key={l} className="badge badge-blue"><Globe size={11} />{l}</span>)}
                    </div>
                  </div>
                </div>
              )}

              {tab === 'experience' && (
                <div>
                  {(pro.experience || []).map((exp, i) => (
                    <div key={i} className="card p-5 mb-4" style={{ position: 'relative', paddingLeft: 24 }}>
                      <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 3, background: 'var(--primary)', borderRadius: 4 }} />
                      <h3 style={{ fontWeight: 700, fontSize: 16, marginBottom: 2 }}>{exp.title}</h3>
                      <p style={{ color: 'var(--primary)', fontSize: 13, fontWeight: 600, marginBottom: 2 }}>{exp.company}</p>
                      <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 8 }}>{exp.duration}</p>
                      <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{exp.description}</p>
                    </div>
                  ))}
                  {(pro.certificates || []).length > 0 && (
                    <div>
                      <h3 style={{ fontWeight: 700, fontSize: 16, marginBottom: 12, marginTop: 8 }}>Certifications</h3>
                      {pro.certificates.map((c, i) => (
                        <div key={i} className="card p-4 mb-3 flex items-center gap-3">
                          <Award size={20} color="var(--warning)" />
                          <div>
                            <p style={{ fontWeight: 600, fontSize: 14 }}>{c.name}</p>
                            <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{c.issuer} · {c.year}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {tab === 'portfolio' && (
                <div className="grid-2">
                  {(pro.portfolio || []).map((item, i) => (
                    <div key={i} className="card card-hover p-5">
                      <div style={{ height: 120, background: `linear-gradient(135deg,${pro.avatarColor}20,${pro.avatarColor}40)`, borderRadius: 8, marginBottom: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40 }}>
                        💼
                      </div>
                      <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>{item.title}</h3>
                      <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 8 }}>{item.description}</p>
                      <div className="flex gap-1 flex-wrap">
                        {(item.tags || []).map(t => <span key={t} className="tag" style={{ fontSize: 11 }}>{t}</span>)}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {tab === 'reviews' && (
                <div>
                  {(pro.reviews || []).length === 0 ? (
                    <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>No reviews yet</div>
                  ) : (
                    pro.reviews.map((r, i) => (
                      <div key={i} className="card p-5 mb-4">
                        <div className="flex justify-between items-start mb-3">
                          <div className="flex items-center gap-3">
                            <div style={{ width: 36, height: 36, borderRadius: '50%', background: r.reviewerColor || '#3B82F6', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: 13 }}>
                              {r.reviewerInitials || '??'}
                            </div>
                            <div>
                              <p style={{ fontWeight: 600, fontSize: 14 }}>{r.reviewerName}</p>
                              <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{new Date(r.createdAt).toLocaleDateString()}</p>
                            </div>
                          </div>
                          <Stars rating={r.rating} size={13} />
                        </div>
                        <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{r.comment}</p>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="card p-5">
                <TrustScore score={pro.trustScore || 82} />
                <div className="divider" />
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {[
                    { label: 'Member since', value: new Date(pro.createdAt).getFullYear() },
                    { label: 'Projects completed', value: pro.completedProjects },
                    { label: 'Response time', value: pro.responseTime || '< 2 hrs' },
                    { label: 'Languages', value: (pro.languages || []).join(', ') },
                  ].map(item => (
                    <div key={item.label} className="flex justify-between">
                      <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>{item.label}</span>
                      <span style={{ fontSize: 13, fontWeight: 600 }}>{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {pro.verified && (
                <div className="card p-5">
                  <h3 style={{ fontWeight: 700, fontSize: 14, marginBottom: 12 }}>Verification Status</h3>
                  {['Identity', 'Documents', 'Skills'].map(v => (
                    <div key={v} className="flex items-center gap-2 mb-2">
                      <CheckCircle size={14} color="var(--success)" fill="var(--success)" />
                      <span style={{ fontSize: 13 }}>{v} Verified</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="card p-5">
                <h3 style={{ fontWeight: 700, fontSize: 14, marginBottom: 12 }}>Quick Contact</h3>
                <div className="flex flex-col gap-2">
                  <button className="btn btn-primary w-full" onClick={handleContact}>
                    <MessageSquare size={14} /> Send Message
                  </button>
                  <button className="btn btn-secondary w-full">
                    <Video size={14} /> Schedule Call
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hire Modal */}
      <Modal open={showHireModal} onClose={() => setShowHireModal(false)} title={`Hire ${pro.name}`}>
        <p style={{ color: 'var(--text-secondary)', fontSize: 14, marginBottom: 20 }}>
          Send a contract offer to {pro.name}. You'll be redirected to the contracts page.
        </p>
        <div className="flex gap-3">
          <button className="btn btn-secondary flex-1" onClick={() => setShowHireModal(false)}>Cancel</button>
          <button className="btn btn-primary flex-1" onClick={() => { setShowHireModal(false); nav('/contracts?new=' + pro.userId); }}>
            Create Contract
          </button>
        </div>
      </Modal>

      <style>{`.profile-grid { @media (max-width: 900px) { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}
