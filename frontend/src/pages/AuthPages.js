import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Zap, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { Spinner } from '../components/UI';
import toast from 'react-hot-toast';

const ROLES = ['Employer', 'Freelancer', 'HR', 'Developer', 'Designer', 'Lawyer', 'Doctor', 'Consultant', 'Other'];

export function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login, loginWithGoogle, loginWithApple } = useAuth();
  const nav = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form.email, form.password);
      nav('/home');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Login failed');
    } finally { setLoading(false); }
  };

  const handleGoogle = async () => {
    try {
      await loginWithGoogle({ email: 'demo@gmail.com', name: 'Demo User', googleId: 'google-demo' });
      nav('/home');
    } catch { toast.error('Google sign in failed'); }
  };

  const handleApple = async () => {
    try {
      await loginWithApple({ email: 'demo@icloud.com', name: 'Demo User', appleId: 'apple-demo' });
      nav('/home');
    } catch { toast.error('Apple sign in failed'); }
  };

  return (
    <AuthLayout>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>Welcome back</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Sign in to your TalentFlow account</p>
      </div>

      <div className="flex flex-col gap-3 mb-6">
        <button className="btn btn-secondary w-full" onClick={handleGoogle} style={{ gap: 10, height: 48 }}>
          <GoogleIcon /> Continue with Google
        </button>
        <button className="btn btn-secondary w-full" onClick={handleApple} style={{ gap: 10, height: 48 }}>
          <AppleIcon /> Continue with Apple
        </button>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
        <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
        <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>or email</span>
        <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Email</label>
          <input className="input" type="email" placeholder="you@example.com" value={form.email}
            onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required />
        </div>
        <div style={{ marginBottom: 24, position: 'relative' }}>
          <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Password</label>
          <input className="input" type={showPw ? 'text' : 'password'} placeholder="••••••••" value={form.password}
            onChange={e => setForm(f => ({ ...f, password: e.target.value }))} required style={{ paddingRight: 44 }} />
          <button type="button" onClick={() => setShowPw(!showPw)} style={{ position: 'absolute', right: 12, top: 34, background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
            {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
        <button className="btn btn-primary w-full btn-lg" type="submit" disabled={loading}>
          {loading ? <Spinner /> : <>Sign In <ArrowRight size={16} /></>}
        </button>
      </form>

      <p style={{ textAlign: 'center', marginTop: 24, fontSize: 14, color: 'var(--text-secondary)' }}>
        No account? <Link to="/signup" style={{ color: 'var(--primary)', fontWeight: 600, textDecoration: 'none' }}>Sign up free</Link>
      </p>

      <div style={{ marginTop: 16, padding: 12, background: 'var(--bg-secondary)', borderRadius: 8, fontSize: 12, color: 'var(--text-muted)' }}>
        <strong>Demo:</strong> Sign in with any email + password to explore, or use Google/Apple buttons
      </div>
    </AuthLayout>
  );
}

export function SignupPage() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ email: '', password: '', name: '', role: '' });
  const [loading, setLoading] = useState(false);
  const { signup, loginWithGoogle, loginWithApple } = useAuth();
  const nav = useNavigate();

  const handleGoogle = async () => {
    try {
      await loginWithGoogle({ email: 'demo@gmail.com', name: 'Demo User', googleId: 'google-demo' });
      nav('/home');
    } catch { toast.error('Failed'); }
  };

  const handleApple = async () => {
    try {
      await loginWithApple({ email: 'demo@icloud.com', name: 'Demo User', appleId: 'apple-demo' });
      nav('/home');
    } catch { toast.error('Failed'); }
  };

  const handleSubmit = async () => {
    if (!form.role) { toast.error('Please select your role'); return; }
    setLoading(true);
    try {
      await signup(form);
      nav('/home');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Signup failed');
    } finally { setLoading(false); }
  };

  return (
    <AuthLayout>
      {step === 1 && (
        <>
          <div style={{ marginBottom: 32 }}>
            <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>Create your account</h1>
            <p style={{ color: 'var(--text-secondary)' }}>Join 50,000+ professionals on TalentFlow</p>
          </div>

          <div className="flex flex-col gap-3 mb-6">
            <button className="btn btn-secondary w-full" onClick={handleGoogle} style={{ gap: 10, height: 48 }}>
              <GoogleIcon /> Continue with Google
            </button>
            <button className="btn btn-secondary w-full" onClick={handleApple} style={{ gap: 10, height: 48 }}>
              <AppleIcon /> Continue with Apple
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
            <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
            <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>or email</span>
            <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
          </div>

          <div style={{ marginBottom: 14 }}>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Full Name</label>
            <input className="input" placeholder="John Smith" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
          </div>
          <div style={{ marginBottom: 14 }}>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Email</label>
            <input className="input" type="email" placeholder="you@example.com" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
          </div>
          <div style={{ marginBottom: 24 }}>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Password</label>
            <input className="input" type="password" placeholder="Min. 8 characters" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} />
          </div>
          <button className="btn btn-primary w-full btn-lg" disabled={!form.name || !form.email || !form.password}
            onClick={() => { if (form.name && form.email && form.password) setStep(2); }}>
            Continue <ArrowRight size={16} />
          </button>
          <p style={{ textAlign: 'center', marginTop: 24, fontSize: 14, color: 'var(--text-secondary)' }}>
            Have an account? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 600, textDecoration: 'none' }}>Sign in</Link>
          </p>
        </>
      )}

      {step === 2 && (
        <>
          <div style={{ marginBottom: 32 }}>
            <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 8 }}>What best describes you?</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: 14 }}>This helps us personalize your experience.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 32 }}>
            {ROLES.map(role => (
              <button key={role} onClick={() => setForm(f => ({ ...f, role }))}
                style={{
                  padding: '14px 8px', borderRadius: 12, border: `2px solid ${form.role === role ? 'var(--primary)' : 'var(--border)'}`,
                  background: form.role === role ? 'var(--primary-light)' : 'var(--bg-card)', cursor: 'pointer',
                  fontSize: 13, fontWeight: 600, color: form.role === role ? 'var(--primary)' : 'var(--text-secondary)',
                  transition: 'all 0.15s', fontFamily: 'inherit'
                }}>
                {ROLE_ICONS[role]} <br />{role}
              </button>
            ))}
          </div>
          <button className="btn btn-primary w-full btn-lg" onClick={handleSubmit} disabled={loading || !form.role}>
            {loading ? <Spinner /> : <>Create Account <ArrowRight size={16} /></>}
          </button>
          <button className="btn btn-ghost w-full mt-2" onClick={() => setStep(1)}>Back</button>
        </>
      )}
    </AuthLayout>
  );
}

const ROLE_ICONS = { Employer: '🏢', Freelancer: '💼', HR: '👥', Developer: '💻', Designer: '🎨', Lawyer: '⚖️', Doctor: '🏥', Consultant: '📊', Other: '✨' };

function AuthLayout({ children }) {
  const nav = useNavigate();
  return (
    <div style={{ minHeight: '100vh', display: 'flex', background: 'var(--bg)' }}>
      {/* Left panel */}
      <div style={{ flex: 1, display: 'none', background: 'linear-gradient(160deg,#1D4ED8,#7C3AED)', padding: 48, flexDirection: 'column', justifyContent: 'space-between', minHeight: '100vh' }} className="auth-left">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => nav('/')}>
          <div style={{ width: 32, height: 32, background: 'rgba(255,255,255,0.2)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Zap size={18} color="white" fill="white" />
          </div>
          <span style={{ fontSize: 20, fontWeight: 800, color: 'white' }}>TalentFlow</span>
        </div>
        <div>
          <h2 style={{ fontSize: 40, fontWeight: 900, color: 'white', lineHeight: 1.2, marginBottom: 16 }}>Hire the Best.<br />Work with Anyone.</h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 16, lineHeight: 1.7 }}>AI-powered matching connects you with verified professionals across 150+ countries.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 12 }}>
          {[{ val: '50K+', label: 'Professionals' }, { val: '150+', label: 'Countries' }, { val: '4.9', label: 'Avg Rating' }, { val: '98%', label: 'Satisfaction' }].map(s => (
            <div key={s.label} style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 12, padding: '16px 20px' }}>
              <div style={{ fontSize: 24, fontWeight: 800, color: 'white' }}>{s.val}</div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Form */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, minHeight: '100vh' }}>
        <div style={{ width: '100%', maxWidth: 420 }}>
          <div className="flex items-center gap-2 mb-8 cursor-pointer" onClick={() => nav('/')}>
            <div style={{ width: 28, height: 28, background: 'linear-gradient(135deg,#2563EB,#7C3AED)', borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Zap size={15} color="white" fill="white" />
            </div>
            <span style={{ fontSize: 16, fontWeight: 800, color: 'var(--primary)' }}>TalentFlow</span>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
  </svg>
);

const AppleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98l-.09.06c-.22.14-2.2 1.29-2.18 3.85.03 3.05 2.67 4.07 2.7 4.08-.03.07-.42 1.44-1.38 2.65M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
  </svg>
);
