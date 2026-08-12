import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Footer from '../components/shared/Footer';

const TEMPLATES = [
  { id: 'neon',  name: 'NEON',  accent: '#c7ff00', bg: 'linear-gradient(135deg,#050816,#0d1526)', desc: 'Futuristic dark UI with neon lime-green glows. Perfect for modern full-stack developers.', tags: ['Dark','Futuristic','Neon','Professional'] },
  { id: 'slate', name: 'SLATE', accent: '#60a5fa', bg: 'linear-gradient(135deg,#0a0f1e,#0f172a)', desc: 'Cool blue-tinted minimal dark theme. Clean, professional, and highly readable.', tags: ['Dark','Minimal','Blue','Clean'] },
  { id: 'rose',  name: 'ROSE',  accent: '#fb7185', bg: 'linear-gradient(135deg,#0d0505,#1a0a0a)', desc: 'Warm rose-red accents on deep dark background. Bold and distinctive for designers.', tags: ['Dark','Warm','Rose','Bold'] },
];

const Templates = () => {
  const { user } = useAuth();
  return (
    <>
      <div style={{ paddingTop: 120, minHeight: '100vh' }}>
        <div className="container">
          <p className="section-tag">Templates</p>
          <h1 className="section-h">Choose Your <span className="hl">Template</span></h1>
          <p className="section-sub">All templates are dark-themed, fully responsive, and customizable with your own accent color.</p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(340px,1fr))', gap: 28 }}>
            {TEMPLATES.map(t => (
              <div key={t.id} className="card card-hover" style={{ overflow: 'hidden', padding: 0 }}>
                {/* Thumb */}
                <div style={{ height: 220, background: t.bg, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, position: 'relative' }}>
                  <div style={{ fontFamily: "'Bebas Neue'", fontSize: '2.8rem', letterSpacing: 4, color: t.accent, textShadow: `0 0 30px ${t.accent}60` }}>{t.name}</div>
                  <div style={{ display: 'flex', gap: 6 }}>
                    {['██████','████','████████'].map((bar,i) => (
                      <div key={i} style={{ height: 6, width: [80,50,100][i], background: `${t.accent}30`, borderRadius: 3 }} />
                    ))}
                  </div>
                  <span style={{ position: 'absolute', top: 14, right: 14, padding: '4px 12px', background: `${t.accent}20`, border: `1px solid ${t.accent}40`, borderRadius: 99, fontSize: '.7rem', fontWeight: 700, color: t.accent }}>FREE</span>
                </div>

                {/* Body */}
                <div style={{ padding: 24 }}>
                  <h3 style={{ fontFamily: "'Bebas Neue'", fontSize: '1.4rem', letterSpacing: 2, marginBottom: 8 }}>{t.name}</h3>
                  <p style={{ color: '#94a3b8', fontSize: '.845rem', lineHeight: 1.7, marginBottom: 14 }}>{t.desc}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 18 }}>
                    {t.tags.map(tag => (
                      <span key={tag} style={{ padding: '2px 9px', background: `${t.accent}15`, border: `1px solid ${t.accent}30`, borderRadius: 5, fontSize: '.7rem', color: t.accent, fontWeight: 600 }}>{tag}</span>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: 10 }}>
                    <Link to={user ? `/builder?template=${t.id}` : '/register'}
                      style={{ padding: '9px 20px', background: t.accent, color: '#000', borderRadius: 8, fontSize: '.84rem', fontWeight: 700, textDecoration: 'none', flex: 1, textAlign: 'center' }}>
                      Use Template
                    </Link>
                    <Link to={user ? '/preview' : '/register'}
                      style={{ padding: '9px 20px', background: 'rgba(255,255,255,.06)', color: '#94a3b8', borderRadius: 8, fontSize: '.84rem', fontWeight: 600, textDecoration: 'none', border: '1px solid rgba(255,255,255,.08)' }}>
                      Preview
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div style={{ textAlign: 'center', padding: '80px 0 40px' }}>
            <h2 className="section-h" style={{ textAlign: 'center' }}>All Templates are <span className="hl">Free</span></h2>
            <p style={{ color: '#94a3b8', marginBottom: 32 }}>Sign up and start building your portfolio in under 5 minutes.</p>
            <Link to={user ? '/builder' : '/register'} className="btn btn-lime btn-lg">
              ⚡ {user ? 'Open My Builder' : 'Get Started Free'}
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Templates;
