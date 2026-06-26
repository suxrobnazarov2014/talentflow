import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap, Globe, Shield, Star, ChevronDown, ArrowRight, CheckCircle, Users, Briefcase, TrendingUp, MessageSquare } from 'lucide-react';
import { Stars } from '../components/UI';

const FEATURES = [
  { icon: <Zap size={24} />, title: 'AI-Powered Matching', desc: 'Describe your project and our AI instantly finds the best professionals worldwide with compatibility scores.' },
  { icon: <Globe size={24} />, title: 'Global Talent Network', desc: 'Access professionals from 150+ countries across every industry — from tech to law to medicine.' },
  { icon: <Shield size={24} />, title: 'Verified Professionals', desc: 'Every professional is identity and skill verified. Work with confidence.' },
  { icon: <MessageSquare size={24} />, title: 'Real-Time Translation', desc: 'Chat in any language. Our AI translates messages instantly so language is never a barrier.' },
  { icon: <CheckCircle size={24} />, title: 'Secure Escrow Payments', desc: 'Funds held in escrow until milestones are met. You only pay for work you approve.' },
  { icon: <TrendingUp size={24} />, title: 'Smart Analytics', desc: 'Track project performance, spending, and team productivity in real time.' },
];

const TESTIMONIALS = [
  { name: 'Rachel Kim', role: 'Startup Founder', text: 'TalentFlow connected me with an IP lawyer in Singapore in under 5 minutes. The AI match was uncanny — exactly what I needed.', rating: 5, avatar: 'RK', color: '#EC4899' },
  { name: 'Marcus Chen', role: 'Product Manager', text: 'We built our entire remote dev team through TalentFlow. The verification system gave us total confidence in every hire.', rating: 5, avatar: 'MC', color: '#7C3AED' },
  { name: 'Aisha Al-Rashid', role: 'Healthcare Director', text: 'Found a specialist cardiologist for telemedicine consultations globally. The platform is seamless and professional.', rating: 5, avatar: 'AA', color: '#10B981' },
];

const PRICING = [
  { name: 'Starter', price: 0, desc: 'Perfect for freelancers getting started', features: ['5 AI matches/month', 'Basic profile', 'Standard support', 'Escrow payments'], cta: 'Get Started Free' },
  { name: 'Pro', price: 49, desc: 'For growing businesses and active freelancers', features: ['Unlimited AI matches', 'Priority listings', 'AI translation', 'Priority support', 'Advanced analytics', 'Custom contracts'], cta: 'Start Pro Trial', popular: true },
  { name: 'Enterprise', price: 299, desc: 'For large teams and agencies', features: ['Everything in Pro', 'Dedicated account manager', 'Custom integrations', 'Team management', 'SLA guarantee', 'White-label options'], cta: 'Contact Sales' },
];

const FAQS = [
  { q: 'How does AI matching work?', a: 'You describe your project or job requirements in plain language. Our AI analyzes your needs and searches our global database of 50,000+ verified professionals, ranking them by compatibility score.' },
  { q: 'Is my payment protected?', a: 'Yes. All payments are held in escrow until you approve completed work. You only release funds when you are satisfied with the results.' },
  { q: 'How are professionals verified?', a: 'We verify identity documents, professional certifications, and conduct skill assessments. Verified professionals receive a blue checkmark on their profile.' },
  { q: 'What languages are supported?', a: 'Our platform supports 50+ languages. Our AI translation feature works in real-time for all chat messages, removing language barriers completely.' },
];

export default function LandingPage() {
  const nav = useNavigate();
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div style={{ background: 'var(--bg)' }}>
      {/* Nav */}
      <nav style={{ position: 'sticky', top: 0, background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(20px)', borderBottom: '1px solid var(--border)', zIndex: 100 }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', height: 64 }}>
          <div className="flex items-center gap-2">
            <div style={{ width: 32, height: 32, background: 'linear-gradient(135deg,#2563EB,#7C3AED)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Zap size={18} color="white" fill="white" />
            </div>
            <span style={{ fontSize: 20, fontWeight: 800, background: 'linear-gradient(135deg,#2563EB,#7C3AED)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>TalentFlow</span>
          </div>
          <div className="flex gap-2">
            <button className="btn btn-ghost" onClick={() => nav('/login')}>Sign In</button>
            <button className="btn btn-primary" onClick={() => nav('/signup')}>Get Started</button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ padding: '100px 24px 80px', textAlign: 'center', background: 'linear-gradient(160deg,#EFF6FF 0%,#FAF5FF 50%,#F0FEFF 100%)' }}>
        <div className="container-narrow" style={{ margin: '0 auto' }}>
          <div className="flex items-center justify-center gap-2 mb-6">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 14px', background: 'var(--primary-light)', borderRadius: 99, fontSize: 13, fontWeight: 600, color: 'var(--primary)', border: '1px solid rgba(37,99,235,0.2)' }}>
              <Zap size={12} fill="currentColor" /> AI-Powered Global Talent Marketplace
            </span>
          </div>
          <h1 style={{ fontSize: 'clamp(36px,5vw,64px)', fontWeight: 900, lineHeight: 1.1, letterSpacing: '-0.03em', marginBottom: 24, color: 'var(--text-primary)' }}>
            Find the Right Professional<br />
            <span style={{ background: 'linear-gradient(135deg,#2563EB,#7C3AED)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Anywhere in the World.</span>
          </h1>
          <p style={{ fontSize: 20, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 40, maxWidth: 560, margin: '0 auto 40px' }}>
            TalentFlow uses advanced AI to match you with verified professionals — developers, designers, lawyers, doctors, and more — across 150+ countries.
          </p>
          <div className="flex gap-3 justify-center flex-wrap">
            <button className="btn btn-primary btn-lg" onClick={() => nav('/signup')} style={{ gap: 8 }}>
              Get Started Free <ArrowRight size={16} />
            </button>
            <button className="btn btn-secondary btn-lg" onClick={() => nav('/search')}>
              Browse Talent
            </button>
          </div>

          {/* Social proof */}
          <div className="flex items-center justify-center gap-6 mt-10 flex-wrap">
            {[
              { val: '50,000+', label: 'Professionals' },
              { val: '150+', label: 'Countries' },
              { val: '98%', label: 'Satisfaction' },
              { val: '$2.4B+', label: 'Paid Out' },
            ].map(s => (
              <div key={s.label} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--primary)' }}>{s.val}</div>
                <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section" id="features">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 style={{ fontSize: 36, fontWeight: 800, marginBottom: 16 }}>Everything You Need to<br /><span style={{ color: 'var(--primary)' }}>Hire & Work Globally</span></h2>
            <p style={{ fontSize: 18, color: 'var(--text-secondary)' }}>Powerful tools built for the modern global workforce.</p>
          </div>
          <div className="grid-3">
            {FEATURES.map((f, i) => (
              <div key={i} className="card card-hover p-6">
                <div style={{ width: 48, height: 48, borderRadius: 12, background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)', marginBottom: 16 }}>
                  {f.icon}
                </div>
                <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 8 }}>{f.title}</h3>
                <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 style={{ fontSize: 36, fontWeight: 800, marginBottom: 16 }}>How TalentFlow Works</h2>
          </div>
          <div className="grid-3">
            {[
              { n: '01', title: 'Describe Your Need', desc: 'Tell our AI what you\'re looking for — in plain language. No forms, no filters.' },
              { n: '02', title: 'Get Matched Instantly', desc: 'Our AI scans 50,000+ profiles and ranks the best matches with compatibility scores.' },
              { n: '03', title: 'Hire with Confidence', desc: 'Review verified profiles, chat directly, sign contracts, and pay securely through escrow.' },
            ].map(step => (
              <div key={step.n} style={{ textAlign: 'center', padding: '0 16px' }}>
                <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, fontWeight: 800, margin: '0 auto 20px' }}>{step.n}</div>
                <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>{step.title}</h3>
                <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section" id="testimonials">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 style={{ fontSize: 36, fontWeight: 800, marginBottom: 16 }}>Loved by Teams Worldwide</h2>
          </div>
          <div className="grid-3">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="card p-6">
                <div className="flex items-center gap-1 mb-4">
                  <Stars rating={t.rating} />
                </div>
                <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--text-secondary)', marginBottom: 20, fontStyle: 'italic' }}>"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div style={{ width: 40, height: 40, borderRadius: '50%', background: t.color, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: 14 }}>{t.avatar}</div>
                  <div>
                    <p style={{ fontWeight: 600, fontSize: 14 }}>{t.name}</p>
                    <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="section" id="pricing" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 style={{ fontSize: 36, fontWeight: 800, marginBottom: 16 }}>Simple, Transparent Pricing</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 18 }}>No hidden fees. Cancel anytime.</p>
          </div>
          <div className="grid-3" style={{ maxWidth: 900, margin: '0 auto' }}>
            {PRICING.map(plan => (
              <div key={plan.name} className="card p-6" style={{ position: 'relative', border: plan.popular ? '2px solid var(--primary)' : undefined }}>
                {plan.popular && (
                  <div style={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', background: 'var(--primary)', color: 'white', padding: '4px 16px', borderRadius: 99, fontSize: 12, fontWeight: 700 }}>MOST POPULAR</div>
                )}
                <h3 style={{ fontWeight: 700, fontSize: 18, marginBottom: 4 }}>{plan.name}</h3>
                <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 16 }}>{plan.desc}</p>
                <div style={{ fontSize: 36, fontWeight: 900, color: 'var(--text-primary)', marginBottom: 20 }}>
                  ${plan.price}<span style={{ fontSize: 14, fontWeight: 400, color: 'var(--text-muted)' }}>/mo</span>
                </div>
                <ul style={{ listStyle: 'none', marginBottom: 24 }}>
                  {plan.features.map(f => (
                    <li key={f} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: 'var(--text-secondary)', marginBottom: 8 }}>
                      <CheckCircle size={14} color="var(--success)" /> {f}
                    </li>
                  ))}
                </ul>
                <button className={`btn ${plan.popular ? 'btn-primary' : 'btn-secondary'} w-full`} onClick={() => nav('/signup')}>{plan.cta}</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" id="faq">
        <div className="container-narrow" style={{ margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 style={{ fontSize: 36, fontWeight: 800, marginBottom: 16 }}>Frequently Asked Questions</h2>
          </div>
          {FAQS.map((faq, i) => (
            <div key={i} className="card mb-3" style={{ overflow: 'hidden' }}>
              <button style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 24px', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit', fontWeight: 600, fontSize: 15, color: 'var(--text-primary)' }}
                onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                {faq.q}
                <ChevronDown size={18} style={{ transform: openFaq === i ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s', color: 'var(--text-muted)', flexShrink: 0 }} />
              </button>
              {openFaq === i && (
                <div style={{ padding: '0 24px 18px', fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.7 }}>{faq.a}</div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 24px', background: 'linear-gradient(135deg,#2563EB,#7C3AED)', textAlign: 'center' }}>
        <div className="container-narrow" style={{ margin: '0 auto' }}>
          <h2 style={{ fontSize: 40, fontWeight: 900, color: 'white', marginBottom: 16 }}>Ready to Find World-Class Talent?</h2>
          <p style={{ fontSize: 18, color: 'rgba(255,255,255,0.8)', marginBottom: 32 }}>Join 50,000+ professionals and companies on TalentFlow.</p>
          <button className="btn btn-lg" style={{ background: 'white', color: 'var(--primary)', gap: 8, fontWeight: 700 }} onClick={() => nav('/signup')}>
            Get Started — It's Free <ArrowRight size={18} />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: 'var(--text-primary)', color: 'rgba(255,255,255,0.6)', padding: '40px 24px', textAlign: 'center', fontSize: 14 }}>
        <div className="container">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div style={{ width: 24, height: 24, background: 'white', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Zap size={14} color="#2563EB" fill="#2563EB" />
            </div>
            <span style={{ color: 'white', fontWeight: 700, fontSize: 16 }}>TalentFlow</span>
          </div>
          <p>© 2025 TalentFlow. The global AI-powered talent marketplace.</p>
        </div>
      </footer>
    </div>
  );
}
