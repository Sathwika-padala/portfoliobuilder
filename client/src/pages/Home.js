import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Footer from '../components/shared/Footer';

const FEATURES = [
  { icon: '🎨', title: 'Premium Templates', desc: 'Choose from Neon, Slate, Rose and more professionally designed portfolio layouts.' },
  { icon: '⚡', title: 'Live Preview', desc: 'See every change instantly in a real-time preview of your portfolio as you build.' },
  { icon: '📦', title: 'Download as ZIP', desc: 'Export your portfolio as a static HTML/CSS file ready to deploy anywhere.' },
  { icon: '🔐', title: 'Secure Auth', desc: 'JWT-based authentication keeps your portfolio data private and secure.' },
  { icon: '🌐', title: 'Public Link', desc: 'Publish your portfolio with a unique sharable URL to share with recruiters.' },
  { icon: '📱', title: 'Fully Responsive', desc: 'Every template looks great on desktop, tablet, and mobile screens.' },
  { icon: '🛠️', title: 'Full Builder', desc: 'Add skills, projects, experience, education, and contact info effortlessly.' },
  { icon: '🎭', title: 'Theme Customizer', desc: 'Change accent colors, fonts, and toggle section visibility live.' },
];

const TEMPLATES = [
  { id: 'neon',  name: 'NEON',  accent: '#c7ff00', bg: 'linear-gradient(135deg,#050816,#0d1526)', desc: 'Futuristic dark with lime glow' },
  { id: 'slate', name: 'SLATE', accent: '#60a5fa', bg: 'linear-gradient(135deg,#0a0f1e,#0f172a)', desc: 'Cool blue minimal dark' },
  { id: 'rose',  name: 'ROSE',  accent: '#fb7185', bg: 'linear-gradient(135deg,#0d0505,#1a0a0a)', desc: 'Warm rose on deep dark' },
];

const Home = () => {
  const { user } = useAuth();
  return (
    <>
      {/* ── HERO ── */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-inner">
            {/* Left */}
            <div>
              <div className="hero-eyebrow fu">
                <span className="eyebrow-dot" />
                #1 Developer Portfolio Builder
              </div>
              <h1 className="hero-h1 fu fu1">
                BUILD YOUR<br /><span className="hl">PORTFOLIO</span><br />IN MINUTES
              </h1>
              <p className="hero-sub fu fu2">
                Create a stunning professional developer portfolio with premium dark templates,
                live preview, and one-click export. No coding required.
              </p>
              <div className="hero-actions fu fu3">
                <Link to={user ? '/builder' : '/register'} className="btn btn-lime btn-lg">
                  🚀 {user ? 'Open Builder' : 'Start Building Free'}
                </Link>
                <Link to="/templates" className="btn btn-ghost btn-lg">View Templates</Link>
              </div>
              <div className="hero-stats fu fu4">
                {[['500+','Portfolios Built'],['3','Premium Templates'],['100%','Free to Use']].map(([n,l]) => (
                  <div key={l}><div className="hstat-n">{n}</div><div className="hstat-l">{l}</div></div>
                ))}
              </div>
            </div>
            {/* Right — stacked preview cards */}
            <div className="hero-preview">
              <div className="preview-stack">
                {[1,2,3].map(i => (
                  <div key={i} className={`preview-card pc${i}`}>
                    <div className="pc-header">PORTFOLIO</div>
                    <div className="pc-bar w80" /><div className="pc-bar w60" /><div className="pc-bar w40" />
                    <div className="pc-tags">
                      {['React','Node','MongoDB'].map(t => <span key={t} className="pc-tag">{t}</span>)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="features-section">
        <div className="container">
          <p className="section-tag">Why PortForge</p>
          <h2 className="section-h">Everything You <span className="hl">Need</span></h2>
          <p className="section-sub">A complete toolkit to build, customize and publish your developer portfolio fast.</p>
          <div className="feat-grid">
            {FEATURES.map(f => (
              <div className="feat-card" key={f.title}>
                <div className="feat-icon">{f.icon}</div>
                <div className="feat-title">{f.title}</div>
                <div className="feat-desc">{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEMPLATES ── */}
      <section className="templates-section">
        <div className="container">
          <p className="section-tag">Templates</p>
          <h2 className="section-h">Choose Your <span className="hl">Style</span></h2>
          <p className="section-sub">Three premium dark-themed templates, each customizable with your own accent color.</p>
          <div className="tmpl-grid">
            {TEMPLATES.map(t => (
              <div className="tmpl-card" key={t.id}>
                <div className="tmpl-thumb" style={{ background: t.bg }}>
                  <span style={{ fontFamily: "'Bebas Neue'", fontSize: '2rem', letterSpacing: 3, color: t.accent }}>{t.name}</span>
                  <span className="tmpl-label badge-lime" style={{ background: `rgba(${t.id==='neon'?'199,255,0':'96,165,250'?t.id==='slate':'251,113,133'},.1)`, color: t.accent, border: `1px solid ${t.accent}40`, padding: '3px 10px', borderRadius: 99, fontSize: '.7rem', fontWeight: 700 }}>FREE</span>
                </div>
                <div className="tmpl-body">
                  <div className="tmpl-name">{t.name}</div>
                  <div className="tmpl-desc">{t.desc}</div>
                  <Link to={user ? '/builder' : '/register'}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 14, padding: '8px 18px', background: t.accent, color: '#000', borderRadius: 8, fontSize: '.82rem', fontWeight: 700, textDecoration: 'none' }}>
                    Use Template →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: '100px 0', background: '#0f172a', textAlign: 'center' }}>
        <div className="container">
          <h2 className="section-h" style={{ textAlign: 'center' }}>Ready to <span className="hl">Launch</span>?</h2>
          <p style={{ color: '#94a3b8', marginBottom: 36, fontSize: '1rem' }}>
            Join developers building standout portfolios with PortForge.
          </p>
          <Link to={user ? '/builder' : '/register'} className="btn btn-lime btn-lg">
            ⚡ {user ? 'Open My Builder' : 'Create Portfolio Free'}
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Home;
