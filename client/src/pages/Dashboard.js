import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { portAPI } from '../services/api';

const BASE = process.env.REACT_APP_BASE_URL || 'http://localhost:5000';

const StatCard = ({ icon, val, lbl }) => (
  <div className="dash-stat-card">
    <div className="dsc-icon">{icon}</div>
    <div className="dsc-val">{val}</div>
    <div className="dsc-lbl">{lbl}</div>
  </div>
);

const Dashboard = () => {
  const { user } = useAuth();
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [publishing, setPublishing] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    portAPI.get().then(r => setPortfolio(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const handlePublish = async () => {
    setPublishing(true);
    try {
      const { data } = await portAPI.publish();
      setPortfolio(p => ({ ...p, published: data.published, slug: data.slug }));
      setMsg(data.published ? '✅ Portfolio published!' : '🔒 Portfolio unpublished.');
      setTimeout(() => setMsg(''), 3000);
    } catch { setMsg('❌ Failed to toggle.'); }
    finally { setPublishing(false); }
  };

  const handleDownload = async () => {
    try {
      const res = await portAPI.downloadZip();
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const a = document.createElement('a');
      a.href = url; a.download = `portfolio-${portfolio?.slug || 'download'}.zip`; a.click();
      window.URL.revokeObjectURL(url);
    } catch { setMsg('❌ Download failed.'); }
  };

  if (loading) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <span className="spinner" style={{ width: 40, height: 40, borderWidth: 3 }} />
    </div>
  );

  const p = portfolio;
  const initials = user?.name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'U';

  return (
    <div style={{ paddingTop: 72, minHeight: '100vh' }}>
      <div className="dash-layout">
        {/* ── Sidebar ── */}
        <aside className="dash-sidebar">
          <div className="dash-sidebar-logo">Port<span>Forge</span></div>
          {[
            { icon: '🏠', label: 'Overview',   to: '/dashboard' },
            { icon: '🛠️', label: 'Builder',    to: '/builder' },
            { icon: '👁️', label: 'Preview',    to: `/preview/${p?.slug || ''}` },
            { icon: '🎨', label: 'Templates',  to: '/templates' },
          ].map(item => (
            <Link key={item.to} to={item.to} className="dash-nav-item">
              <span className="dash-nav-icon">{item.icon}</span>
              {item.label}
            </Link>
          ))}
          <div className="dash-nav-divider" />
          <div className="dash-nav-item" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div className="nav-avatar" style={{ width: 36, height: 36, fontSize: '1rem' }}>
                {user?.avatar
                  ? <img src={`${BASE}${user.avatar}`} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  : initials}
              </div>
              <div>
                <div style={{ fontSize: '.84rem', fontWeight: 600, color: '#fff' }}>{user?.name}</div>
                <div style={{ fontSize: '.72rem', color: '#475569' }}>{user?.email}</div>
              </div>
            </div>
          </div>
        </aside>

        {/* ── Main ── */}
        <main className="dash-main">
          <div className="dash-header">
            <div>
              <h1 className="dash-title">Welcome, {user?.name?.split(' ')[0]} 👋</h1>
              <p className="dash-sub">Manage your portfolio from here.</p>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button className="btn btn-dark" onClick={handleDownload}>📦 Download ZIP</button>
              <Link to="/builder" className="btn btn-lime">✏️ Edit Portfolio</Link>
            </div>
          </div>

          {msg && <div className={`alert ${msg.startsWith('✅') ? 'alert-ok' : 'alert-err'}`}>{msg}</div>}

          {/* Stats */}
          <div className="dash-grid-3">
            <StatCard icon="🛠️" val={p?.skills?.length || 0}     lbl="Skills Added" />
            <StatCard icon="🚀" val={p?.projects?.length || 0}   lbl="Projects" />
            <StatCard icon="🎓" val={p?.education?.length || 0}  lbl="Education" />
            <StatCard icon="💼" val={p?.experience?.length || 0} lbl="Experience" />
            <StatCard icon="🎨" val={p?.template?.toUpperCase() || 'NEON'} lbl="Template" />
            <StatCard icon="📡" val={p?.published ? 'LIVE' : 'DRAFT'} lbl="Status" />
          </div>

          {/* Publish Bar */}
          <div className="publish-bar">
            <div className="pub-status">
              <div className={`pub-dot ${p?.published ? 'live' : 'offline'}`} />
              <div>
                <div className="pub-label">{p?.published ? 'Portfolio is Live' : 'Not Published'}</div>
                {p?.published && p?.slug && (
                  <div className="pub-link">
                    <a href={`/portfolio/${p.slug}`} target="_blank" rel="noopener noreferrer">
                      portforge.app/portfolio/{p.slug}
                    </a>
                  </div>
                )}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              {p?.published && p?.slug && (
                <Link to={`/portfolio/${p.slug}`} target="_blank" className="btn btn-dark btn-sm">👁️ View Live</Link>
              )}
              <button className="btn btn-lime btn-sm" onClick={handlePublish} disabled={publishing}>
                {publishing ? <span className="spinner" /> : p?.published ? '🔒 Unpublish' : '🚀 Publish Now'}
              </button>
            </div>
          </div>

          {/* Quick Actions */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <div className="card card-hover">
              <h3 style={{ fontFamily: "'Bebas Neue'", fontSize: '1.1rem', letterSpacing: 1, marginBottom: 8 }}>🛠️ Portfolio Builder</h3>
              <p style={{ color: '#94a3b8', fontSize: '.845rem', marginBottom: 16 }}>
                Add skills, projects, experience, education, contact info, and upload your resume.
              </p>
              <Link to="/builder" className="btn btn-lime btn-sm">Open Builder →</Link>
            </div>
            <div className="card card-hover">
              <h3 style={{ fontFamily: "'Bebas Neue'", fontSize: '1.1rem', letterSpacing: 1, marginBottom: 8 }}>🎨 Change Template</h3>
              <p style={{ color: '#94a3b8', fontSize: '.845rem', marginBottom: 16 }}>
                Switch between Neon, Slate, and Rose themes. Change accent color and font pairs.
              </p>
              <Link to="/builder?tab=theme" className="btn btn-ghost btn-sm">Customize →</Link>
            </div>
            <div className="card card-hover">
              <h3 style={{ fontFamily: "'Bebas Neue'", fontSize: '1.1rem', letterSpacing: 1, marginBottom: 8 }}>👁️ Preview Portfolio</h3>
              <p style={{ color: '#94a3b8', fontSize: '.845rem', marginBottom: 16 }}>
                See exactly how your portfolio looks to visitors before publishing.
              </p>
              <Link to={`/preview/${p?.slug || ''}`} className="btn btn-dark btn-sm">Preview →</Link>
            </div>
            <div className="card card-hover">
              <h3 style={{ fontFamily: "'Bebas Neue'", fontSize: '1.1rem', letterSpacing: 1, marginBottom: 8 }}>📦 Download Portfolio</h3>
              <p style={{ color: '#94a3b8', fontSize: '.845rem', marginBottom: 16 }}>
                Export your portfolio as a static HTML file, ready to host on any platform.
              </p>
              <button className="btn btn-dark btn-sm" onClick={handleDownload}>Download ZIP →</button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
