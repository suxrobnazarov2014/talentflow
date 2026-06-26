import React, { useState, useEffect } from 'react';
import { CreditCard, FileText, Plus, CheckCircle, Clock, AlertCircle, DollarSign, TrendingUp, BarChart3, Shield, Users, X } from 'lucide-react';
import { paymentsAPI, contractsAPI, notificationsAPI, usersAPI, adminAPI, verificationAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { Avatar, StatCard, EmptyState, Modal, Spinner, Badge } from '../components/UI';
import toast from 'react-hot-toast';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

// ===================== PAYMENTS PAGE =====================
export function PaymentsPage() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('all');

  useEffect(() => {
    paymentsAPI.list().then(r => setPayments(r.data)).finally(() => setLoading(false));
  }, []);

  const filtered = tab === 'all' ? payments : payments.filter(p => p.status === tab);
  const total = payments.filter(p => p.status === 'released').reduce((s, p) => s + p.amount, 0);
  const escrow = payments.filter(p => p.status === 'escrow').reduce((s, p) => s + p.amount, 0);

  const statusBadge = (status) => {
    const map = { escrow: 'yellow', released: 'green', pending: 'blue', failed: 'red' };
    return <span className={`badge badge-${map[status] || 'gray'}`}>{status}</span>;
  };

  return (
    <div className="animate-fade page-body">
      <div className="container">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 800 }}>Payments</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>Manage your transactions and invoices</p>
          </div>
        </div>

        <div className="grid-3 mb-6">
          <StatCard label="Total Earned/Paid" value={`$${total.toLocaleString()}`} icon={<DollarSign size={20} />} />
          <StatCard label="In Escrow" value={`$${escrow.toLocaleString()}`} icon={<Shield size={20} />} color="var(--warning)" />
          <StatCard label="Transactions" value={payments.length} icon={<CreditCard size={20} />} color="var(--success)" />
        </div>

        <div className="tabs mb-4">
          {['all', 'escrow', 'released', 'pending'].map(t => (
            <button key={t} className={`tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {loading ? <div style={{ textAlign: 'center', padding: 40 }}><Spinner size={28} /></div> : filtered.length === 0 ? (
          <EmptyState icon="💳" title="No payments" message="Payments will appear here once you start working" />
        ) : (
          <div className="card">
            {filtered.map((p, i) => (
              <div key={p.id} style={{ padding: '16px 20px', borderBottom: i < filtered.length - 1 ? '1px solid var(--border)' : 'none', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <p style={{ fontWeight: 600, fontSize: 14 }}>{p.description || 'Payment'}</p>
                  <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{new Date(p.createdAt).toLocaleDateString()}</p>
                </div>
                <div className="flex items-center gap-3">
                  {statusBadge(p.status)}
                  <span style={{ fontWeight: 700, fontSize: 16 }}>${p.amount?.toLocaleString()}</span>
                  {p.status === 'escrow' && (
                    <button className="btn btn-success btn-sm" onClick={async () => {
                      await paymentsAPI.release(p.id);
                      setPayments(ps => ps.map(pm => pm.id === p.id ? { ...pm, status: 'released' } : pm));
                      toast.success('Payment released!');
                    }}>Release</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ===================== CONTRACTS PAGE =====================
export function ContractsPage() {
  const [contracts, setContracts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showNew, setShowNew] = useState(false);
  const [newContract, setNewContract] = useState({ freelancerId: '', title: '', description: '', budget: '', deadline: '' });

  useEffect(() => {
    contractsAPI.list().then(r => setContracts(r.data)).finally(() => setLoading(false));
    const params = new URLSearchParams(window.location.search);
    if (params.get('new')) { setNewContract(f => ({ ...f, freelancerId: params.get('new') })); setShowNew(true); }
  }, []);

  const statusBadge = (status) => {
    const map = { draft: 'gray', active: 'green', completed: 'blue', disputed: 'red' };
    return <span className={`badge badge-${map[status] || 'gray'}`}>{status}</span>;
  };

  const createContract = async () => {
    try {
      const { data } = await contractsAPI.create(newContract);
      setContracts(c => [data, ...c]);
      setShowNew(false);
      toast.success('Contract created!');
    } catch { toast.error('Failed'); }
  };

  return (
    <div className="animate-fade page-body">
      <div className="container">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 800 }}>Contracts</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>Manage your digital contracts</p>
          </div>
          <button className="btn btn-primary" onClick={() => setShowNew(true)}><Plus size={16} /> New Contract</button>
        </div>

        {loading ? <div style={{ textAlign: 'center', padding: 40 }}><Spinner size={28} /></div> : contracts.length === 0 ? (
          <EmptyState icon="📄" title="No contracts" message="Create your first contract to get started"
            action={<button className="btn btn-primary" onClick={() => setShowNew(true)}>Create Contract</button>} />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {contracts.map(c => (
              <div key={c.id} className="card p-5 flex items-center justify-between flex-wrap gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <FileText size={16} color="var(--primary)" />
                    <h3 style={{ fontWeight: 700, fontSize: 15 }}>{c.title}</h3>
                    {statusBadge(c.status)}
                  </div>
                  <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 4 }}>{c.description}</p>
                  <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{new Date(c.createdAt).toLocaleDateString()} · ${c.budget?.toLocaleString()}</p>
                </div>
                <div className="flex gap-2">
                  {c.status === 'draft' && (
                    <>
                      <button className="btn btn-success btn-sm" onClick={async () => {
                        await contractsAPI.updateStatus(c.id, 'active');
                        setContracts(cs => cs.map(ct => ct.id === c.id ? { ...ct, status: 'active' } : ct));
                        toast.success('Contract activated!');
                      }}>Activate</button>
                      <button className="btn btn-danger btn-sm" onClick={async () => {
                        await contractsAPI.updateStatus(c.id, 'cancelled');
                        setContracts(cs => cs.filter(ct => ct.id !== c.id));
                      }}>Cancel</button>
                    </>
                  )}
                  {c.status === 'active' && (
                    <button className="btn btn-secondary btn-sm" onClick={async () => {
                      await contractsAPI.updateStatus(c.id, 'completed');
                      setContracts(cs => cs.map(ct => ct.id === c.id ? { ...ct, status: 'completed' } : ct));
                      toast.success('Contract completed!');
                    }}>Mark Complete</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Modal open={showNew} onClose={() => setShowNew(false)} title="New Contract">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div><label style={{ fontSize: 12, fontWeight: 600, display: 'block', marginBottom: 5 }}>Title</label>
            <input className="input" placeholder="Project title" value={newContract.title} onChange={e => setNewContract(f => ({ ...f, title: e.target.value }))} /></div>
          <div><label style={{ fontSize: 12, fontWeight: 600, display: 'block', marginBottom: 5 }}>Description</label>
            <textarea className="input" rows={3} placeholder="Scope of work..." value={newContract.description} onChange={e => setNewContract(f => ({ ...f, description: e.target.value }))} /></div>
          <div><label style={{ fontSize: 12, fontWeight: 600, display: 'block', marginBottom: 5 }}>Budget ($)</label>
            <input className="input" type="number" placeholder="5000" value={newContract.budget} onChange={e => setNewContract(f => ({ ...f, budget: e.target.value }))} /></div>
          <div><label style={{ fontSize: 12, fontWeight: 600, display: 'block', marginBottom: 5 }}>Deadline</label>
            <input className="input" type="date" value={newContract.deadline} onChange={e => setNewContract(f => ({ ...f, deadline: e.target.value }))} /></div>
          <div className="flex gap-3 mt-2">
            <button className="btn btn-secondary flex-1" onClick={() => setShowNew(false)}>Cancel</button>
            <button className="btn btn-primary flex-1" onClick={createContract}>Create Contract</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

// ===================== NOTIFICATIONS PAGE =====================
export function NotificationsPage() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    notificationsAPI.list().then(r => setNotifications(r.data)).finally(() => setLoading(false));
  }, []);

  const markAllRead = async () => {
    await notificationsAPI.readAll();
    setNotifications(ns => ns.map(n => ({ ...n, read: true })));
    toast.success('All marked as read');
  };

  const icons = { system: '🔔', payment: '💳', contract: '📄', message: '💬', verification: '✅', review: '⭐', recommendation: '🤖' };

  return (
    <div className="animate-fade page-body">
      <div className="container" style={{ maxWidth: 680 }}>
        <div className="flex justify-between items-center mb-6">
          <h1 style={{ fontSize: 24, fontWeight: 800 }}>Notifications</h1>
          {notifications.some(n => !n.read) && (
            <button className="btn btn-ghost btn-sm" onClick={markAllRead}>Mark all read</button>
          )}
        </div>
        {loading ? <div style={{ textAlign: 'center', padding: 40 }}><Spinner size={28} /></div> : notifications.length === 0 ? (
          <EmptyState icon="🔔" title="No notifications" message="You're all caught up!" />
        ) : (
          <div className="card">
            {notifications.map((n, i) => (
              <div key={n.id} onClick={() => { notificationsAPI.read(n.id); setNotifications(ns => ns.map(nt => nt.id === n.id ? { ...nt, read: true } : nt)); }}
                style={{ padding: '16px 20px', borderBottom: i < notifications.length - 1 ? '1px solid var(--border)' : 'none', display: 'flex', gap: 12, cursor: 'pointer', background: n.read ? 'transparent' : 'var(--primary-light)', transition: 'background 0.2s' }}>
                <span style={{ fontSize: 22, flexShrink: 0 }}>{icons[n.type] || '🔔'}</span>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: n.read ? 500 : 700, fontSize: 14, marginBottom: 2 }}>{n.title}</p>
                  <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{n.message}</p>
                  <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>{new Date(n.createdAt).toLocaleString()}</p>
                </div>
                {!n.read && <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--primary)', flexShrink: 0, marginTop: 6 }} />}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ===================== PROFILE PAGE =====================
export function ProfilePage() {
  const { user, updateUser, logout } = useAuth();
  const [form, setForm] = useState({ name: user?.name || '', country: user?.country || '', role: user?.role || '' });
  const [saving, setSaving] = useState(false);
  const [tab, setTab] = useState('info');
  const [verifications, setVerifications] = useState([]);

  useEffect(() => {
    verificationAPI.status().then(r => setVerifications(r.data)).catch(() => {});
  }, []);

  const saveProfile = async () => {
    setSaving(true);
    try {
      const { data } = await usersAPI.update(form);
      updateUser(data);
      toast.success('Profile updated!');
    } catch { toast.error('Failed to save'); }
    finally { setSaving(false); }
  };

  const submitVerification = async (type) => {
    try {
      await verificationAPI.submit({ type, documentType: 'passport' });
      const { data } = await verificationAPI.status();
      setVerifications(data);
      toast.success('Verification submitted!');
    } catch (err) { toast.error(err.response?.data?.error || 'Failed'); }
  };

  return (
    <div className="animate-fade page-body">
      <div className="container" style={{ maxWidth: 760 }}>
        {/* Profile header */}
        <div className="card p-6 mb-6">
          <div className="flex items-center gap-5">
            <Avatar name={user?.name} initials={user?.avatarInitials} color={user?.avatarColor} size="xl" />
            <div style={{ flex: 1 }}>
              <h1 style={{ fontSize: 22, fontWeight: 800, marginBottom: 2 }}>{user?.name}</h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>{user?.role} · {user?.country}</p>
              <p style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 4 }}>{user?.email}</p>
            </div>
            {user?.verified && <span className="badge badge-green">✓ Verified</span>}
          </div>
        </div>

        <div className="tabs mb-6">
          {['info', 'verification', 'security'].map(t => (
            <button key={t} className={`tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {tab === 'info' && (
          <div className="card p-6">
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20 }}>Personal Information</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div><label style={{ fontSize: 12, fontWeight: 600, display: 'block', marginBottom: 6 }}>Full Name</label>
                <input className="input" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} /></div>
              <div><label style={{ fontSize: 12, fontWeight: 600, display: 'block', marginBottom: 6 }}>Country</label>
                <input className="input" value={form.country} onChange={e => setForm(f => ({ ...f, country: e.target.value }))} placeholder="Your country" /></div>
              <div><label style={{ fontSize: 12, fontWeight: 600, display: 'block', marginBottom: 6 }}>Role</label>
                <input className="input" value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))} /></div>
              <button className="btn btn-primary" onClick={saveProfile} disabled={saving}>
                {saving ? <Spinner /> : 'Save Changes'}
              </button>
            </div>
          </div>
        )}

        {tab === 'verification' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {['identity', 'documents', 'skills'].map(type => {
              const v = verifications.find(vf => vf.type === type);
              return (
                <div key={type} className="card p-5 flex justify-between items-center">
                  <div>
                    <p style={{ fontWeight: 600, fontSize: 15, textTransform: 'capitalize' }}>{type} Verification</p>
                    <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Verify your {type} to earn the trusted badge</p>
                  </div>
                  {v ? (
                    <span className={`badge badge-${v.status === 'approved' ? 'green' : v.status === 'pending' ? 'yellow' : 'red'}`}>
                      {v.status}
                    </span>
                  ) : (
                    <button className="btn btn-secondary btn-sm" onClick={() => submitVerification(type)}>Submit</button>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {tab === 'security' && (
          <div className="card p-6">
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20 }}>Security Settings</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div><label style={{ fontSize: 12, fontWeight: 600, display: 'block', marginBottom: 6 }}>Current Password</label>
                <input className="input" type="password" placeholder="••••••••" /></div>
              <div><label style={{ fontSize: 12, fontWeight: 600, display: 'block', marginBottom: 6 }}>New Password</label>
                <input className="input" type="password" placeholder="••••••••" /></div>
              <button className="btn btn-primary">Update Password</button>
              <div className="divider" />
              <button className="btn btn-danger" onClick={() => { logout(); window.location.href = '/'; }}>Delete Account</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ===================== SETTINGS PAGE =====================
export function SettingsPage() {
  const { theme, toggleTheme, user } = useAuth();
  const [lang, setLang] = useState('English');
  const [notifs, setNotifs] = useState({ messages: true, payments: true, contracts: true, recommendations: true });

  return (
    <div className="animate-fade page-body">
      <div className="container" style={{ maxWidth: 600 }}>
        <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 24 }}>Settings</h1>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card p-5">
            <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Appearance</h2>
            <div className="flex justify-between items-center">
              <div>
                <p style={{ fontWeight: 500, fontSize: 14 }}>Dark Mode</p>
                <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>Switch between light and dark theme</p>
              </div>
              <button onClick={toggleTheme} style={{
                width: 48, height: 26, borderRadius: 13, border: 'none', cursor: 'pointer', position: 'relative', transition: 'background 0.2s',
                background: theme === 'dark' ? 'var(--primary)' : 'var(--border)'
              }}>
                <div style={{ width: 20, height: 20, borderRadius: '50%', background: 'white', position: 'absolute', top: 3, left: theme === 'dark' ? 25 : 3, transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }} />
              </button>
            </div>
          </div>

          <div className="card p-5">
            <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Language</h2>
            <select className="input" value={lang} onChange={e => setLang(e.target.value)}>
              {['English', 'Spanish', 'French', 'German', 'Japanese', 'Arabic', 'Mandarin', 'Portuguese'].map(l => (
                <option key={l}>{l}</option>
              ))}
            </select>
          </div>

          <div className="card p-5">
            <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Notifications</h2>
            {Object.entries(notifs).map(([key, val]) => (
              <div key={key} className="flex justify-between items-center mb-3">
                <p style={{ fontSize: 14, textTransform: 'capitalize' }}>{key}</p>
                <button onClick={() => setNotifs(n => ({ ...n, [key]: !val }))} style={{
                  width: 44, height: 24, borderRadius: 12, border: 'none', cursor: 'pointer', position: 'relative',
                  background: val ? 'var(--primary)' : 'var(--border)', transition: 'background 0.2s'
                }}>
                  <div style={{ width: 18, height: 18, borderRadius: '50%', background: 'white', position: 'absolute', top: 3, left: val ? 23 : 3, transition: 'left 0.2s' }} />
                </button>
              </div>
            ))}
          </div>

          <div className="card p-5">
            <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>Privacy</h2>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 12 }}>Control who can see your profile</p>
            <select className="input">
              <option>Everyone</option>
              <option>Verified users only</option>
              <option>Private</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}

// ===================== ADMIN DASHBOARD =====================
const CHART_COLORS = ['#2563EB', '#7C3AED', '#10B981', '#F59E0B', '#EF4444'];
const mockChartData = Array.from({ length: 7 }, (_, i) => ({
  day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
  users: Math.floor(20 + Math.random() * 80),
  revenue: Math.floor(1000 + Math.random() * 5000),
}));

export function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [verifications, setVerifications] = useState([]);
  const [tab, setTab] = useState('overview');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([adminAPI.stats(), adminAPI.users({}), adminAPI.verifications()])
      .then(([s, u, v]) => { setStats(s.data); setUsers(u.data.users); setVerifications(v.data); })
      .catch(() => toast.error('Failed to load admin data'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div style={{ display: 'flex', justifyContent: 'center', padding: 60 }}><Spinner size={36} /></div>;

  return (
    <div className="animate-fade page-body">
      <div className="container">
        <div className="flex items-center gap-3 mb-6">
          <div style={{ width: 36, height: 36, borderRadius: 10, background: '#FEF3C7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Shield size={18} color="#D97706" />
          </div>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 800 }}>Admin Dashboard</h1>
            <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Platform management and analytics</p>
          </div>
        </div>

        {/* Stats */}
        {stats && (
          <div className="grid-4 mb-6">
            <StatCard label="Total Users" value={stats.totalUsers} icon={<Users size={20} />} />
            <StatCard label="Professionals" value={stats.totalProfessionals} icon={<BarChart3 size={20} />} color="var(--secondary)" />
            <StatCard label="Total Revenue" value={`$${(stats.totalRevenue || 0).toLocaleString()}`} icon={<DollarSign size={20} />} color="var(--success)" />
            <StatCard label="Active Contracts" value={stats.activeContracts || 0} icon={<FileText size={20} />} color="var(--warning)" />
          </div>
        )}

        <div className="tabs mb-6">
          {['overview', 'users', 'verifications', 'payments'].map(t => (
            <button key={t} className={`tab ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
              {t === 'verifications' && verifications.filter(v => v.status === 'pending').length > 0 && (
                <span style={{ marginLeft: 6, background: 'var(--error)', color: 'white', fontSize: 10, padding: '1px 6px', borderRadius: 99, fontWeight: 700 }}>
                  {verifications.filter(v => v.status === 'pending').length}
                </span>
              )}
            </button>
          ))}
        </div>

        {tab === 'overview' && (
          <div className="grid-2">
            <div className="card p-5">
              <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>New Users (7 days)</h3>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={mockChartData}>
                  <defs><linearGradient id="grad" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#2563EB" stopOpacity={0.3} /><stop offset="95%" stopColor="#2563EB" stopOpacity={0} /></linearGradient></defs>
                  <XAxis dataKey="day" tick={{ fontSize: 12 }} /><YAxis tick={{ fontSize: 12 }} />
                  <Tooltip /><Area type="monotone" dataKey="users" stroke="#2563EB" fill="url(#grad)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="card p-5">
              <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>Revenue (7 days)</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={mockChartData}>
                  <XAxis dataKey="day" tick={{ fontSize: 12 }} /><YAxis tick={{ fontSize: 12 }} />
                  <Tooltip /><Bar dataKey="revenue" fill="#7C3AED" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            {stats && (
              <div className="card p-5" style={{ gridColumn: '1 / -1' }}>
                <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 16 }}>Quick Stats</h3>
                <div className="grid-4">
                  {[
                    { label: 'Pending Verifications', value: stats.pendingVerifications, color: 'var(--warning)' },
                    { label: 'Pending Reports', value: stats.pendingReports, color: 'var(--error)' },
                    { label: 'Verified Users', value: stats.verifiedUsers, color: 'var(--success)' },
                    { label: 'New Today', value: stats.newUsersToday, color: 'var(--primary)' },
                  ].map(s => (
                    <div key={s.label} className="card p-4" style={{ textAlign: 'center', border: `1px solid ${s.color}20` }}>
                      <div style={{ fontSize: 28, fontWeight: 900, color: s.color }}>{s.value}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {tab === 'users' && (
          <div className="card">
            <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', fontWeight: 700, fontSize: 15 }}>All Users ({users.length})</div>
            {users.slice(0, 20).map((u, i) => (
              <div key={u.id} style={{ padding: '12px 20px', borderBottom: i < 19 ? '1px solid var(--border)' : 'none', display: 'flex', alignItems: 'center', gap: 12 }}>
                <Avatar name={u.name} initials={u.avatarInitials} color={u.avatarColor} size="sm" />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontWeight: 600, fontSize: 13 }}>{u.name}</p>
                  <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{u.email}</p>
                </div>
                <span className={`badge badge-${u.verified ? 'green' : 'gray'}`}>{u.verified ? 'Verified' : 'Unverified'}</span>
                <span className="badge badge-blue">{u.role}</span>
                <button className={`btn btn-sm ${u.banned ? 'btn-success' : 'btn-danger'}`}
                  onClick={async () => { await adminAPI.banUser(u.id); setUsers(us => us.map(us2 => us2.id === u.id ? { ...us2, banned: !us2.banned } : us2)); }}>
                  {u.banned ? 'Unban' : 'Ban'}
                </button>
              </div>
            ))}
          </div>
        )}

        {tab === 'verifications' && (
          <div className="card">
            <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', fontWeight: 700, fontSize: 15 }}>Verification Requests</div>
            {verifications.length === 0 ? (
              <div style={{ padding: 40, textAlign: 'center', color: 'var(--text-muted)' }}>No pending verifications</div>
            ) : verifications.map((v, i) => (
              <div key={v.id} style={{ padding: '14px 20px', borderBottom: i < verifications.length - 1 ? '1px solid var(--border)' : 'none', display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 600, fontSize: 14 }}>{v.user?.name || 'Unknown'}</p>
                  <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{v.type} verification · {new Date(v.submittedAt).toLocaleDateString()}</p>
                </div>
                <span className={`badge badge-${v.status === 'approved' ? 'green' : v.status === 'pending' ? 'yellow' : 'red'}`}>{v.status}</span>
                {v.status === 'pending' && (
                  <div className="flex gap-2">
                    <button className="btn btn-success btn-sm" onClick={async () => { await adminAPI.reviewVerification(v.id, 'approved'); setVerifications(vs => vs.map(vt => vt.id === v.id ? { ...vt, status: 'approved' } : vt)); toast.success('Approved!'); }}>Approve</button>
                    <button className="btn btn-danger btn-sm" onClick={async () => { await adminAPI.reviewVerification(v.id, 'rejected'); setVerifications(vs => vs.map(vt => vt.id === v.id ? { ...vt, status: 'rejected' } : vt)); }}>Reject</button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
