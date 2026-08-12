import React, { useEffect, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { portAPI } from '../services/api';
import TemplateRenderer from '../components/templates/TemplateRenderer';

const SECTIONS = ['about','skills','experience','projects','education','contact'];

const PublicPortfolio = () => {
  const { slug } = useParams();
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [navVisible, setNavVisible] = useState(false);
  const scrollTimer = useRef(null);

  useEffect(() => {
    portAPI.getBySlug(slug)
      .then(r => setPortfolio(r.data))
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [slug]);

  // Show floating nav after scroll past hero
  useEffect(() => {
    const handleScroll = () => {
      setNavVisible(window.scrollY > 400);

      // Determine active section
      clearTimeout(scrollTimer.current);
      scrollTimer.current = setTimeout(() => {
        const scrollY = window.scrollY + 120;
        let current = '';
        SECTIONS.forEach(id => {
          const el = document.getElementById(`section-${id}`);
          if (el && el.offsetTop <= scrollY) current = id;
        });
        setActiveSection(current);
      }, 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(`section-${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (loading) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <span className="spinner" style={{ width: 40, height: 40, borderWidth: 3 }} />
    </div>
  );

  if (notFound) return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
      <div style={{ fontFamily: "'Bebas Neue'", fontSize: '5rem', color: '#c7ff00' }}>404</div>
      <p style={{ color: '#94a3b8' }}>Portfolio not found or not published yet.</p>
      <Link to="/" className="btn btn-lime">← Back to Home</Link>
    </div>
  );

  const visibleSections = SECTIONS.filter(s => portfolio?.sections?.[s] !== false);
  const accent = portfolio?.accentColor || '#c7ff00';

  return (
    <div style={{ minHeight: '100vh' }}>
      <TemplateRenderer portfolio={portfolio} />

      {/* Floating Section Nav */}
      {navVisible && visibleSections.length > 1 && (
        <nav style={{
          position: 'fixed', right: 20, top: '50%', transform: 'translateY(-50%)',
          zIndex: 400, display: 'flex', flexDirection: 'column', gap: 8,
          background: 'rgba(5,8,22,.85)', backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255,255,255,.1)', borderRadius: 14, padding: '12px 8px',
          boxShadow: '0 8px 32px rgba(0,0,0,.4)',
        }}>
          {visibleSections.map(s => (
            <button key={s} onClick={() => scrollToSection(s)}
              title={s.charAt(0).toUpperCase() + s.slice(1)}
              style={{
                width: 10, height: 10, borderRadius: '50%', border: 'none', cursor: 'pointer',
                background: activeSection === s ? accent : 'rgba(255,255,255,.2)',
                boxShadow: activeSection === s ? `0 0 10px ${accent}` : 'none',
                transition: 'all .22s', padding: 0,
              }}
            />
          ))}
        </nav>
      )}

      {/* Powered by badge */}
      <div style={{ textAlign: 'center', padding: '20px 0', borderTop: '1px solid rgba(255,255,255,.05)' }}>
        <a href="/" style={{ fontSize: '.75rem', color: '#475569', fontFamily: 'monospace', textDecoration: 'none' }}>
          Built with <span style={{ color: '#c7ff00' }}>PortForge</span> ⚡
        </a>
      </div>
    </div>
  );
};

export default PublicPortfolio;
