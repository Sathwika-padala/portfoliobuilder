import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  const loc = useLocation();
  const [stuck, setStuck] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const h = () => setStuck(window.scrollY > 40);
    window.addEventListener('scroll', h);
    return () => window.removeEventListener('scroll', h);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setMenuOpen(false); }, [loc.pathname]);

  const BASE = process.env.REACT_APP_BASE_URL || 'http://localhost:5000';
  const initials = user?.name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'U';

  const isActive = (path) => loc.pathname === path;

  return (
    <>
      <nav className={`navbar${stuck ? ' stuck' : ''}`}>
        <div className="container nav-inner">
          <Link to="/" className="nav-logo">Port<span>Forge</span></Link>

          <ul className="nav-links">
            {!user && (
              <>
                <li><Link to="/" className={isActive('/') ? 'active' : ''}>Home</Link></li>
                <li><Link to="/templates" className={isActive('/templates') ? 'active' : ''}>Templates</Link></li>
              </>
            )}
            {user && (
              <>
                <li><Link to="/dashboard" className={isActive('/dashboard') ? 'active' : ''}>Dashboard</Link></li>
                <li><Link to="/builder" className={isActive('/builder') ? 'active' : ''}>Builder</Link></li>
              </>
            )}
          </ul>

          <div className="nav-user">
            {user ? (
              <>
                <Link to="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
                  <div className="nav-avatar">
                    {user.avatar
                      ? <img src={`${BASE}${user.avatar}`} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      : initials}
                  </div>
                  <span style={{ fontSize: '.84rem', color: '#fff', fontWeight: 600 }}>{user.name?.split(' ')[0]}</span>
                </Link>
                <button className="nav-logout-btn" onClick={() => { logout(); nav('/'); }}>Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" style={{ padding: '7px 14px', color: '#94a3b8', fontSize: '.845rem', fontWeight: 500, borderRadius: 8 }}>Login</Link>
                <Link to="/register" style={{
                  padding: '9px 22px', background: '#c7ff00', color: '#000', fontWeight: 700,
                  borderRadius: 8, fontSize: '.845rem', boxShadow: '0 0 20px rgba(199,255,0,.28)',
                  textDecoration: 'none', transition: 'all .2s'
                }}>Get Started</Link>
              </>
            )}
          </div>

          {/* Mobile Hamburger */}
          <button
            className="nav-hamburger"
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle menu"
            style={{
              display: 'none', background: 'none', border: 'none', padding: '8px',
              color: '#fff', cursor: 'pointer', flexDirection: 'column', gap: 5
            }}
          >
            <span style={{ display: 'block', width: 22, height: 2, background: menuOpen ? '#c7ff00' : '#94a3b8', transition: 'all .2s', transform: menuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none' }} />
            <span style={{ display: 'block', width: 22, height: 2, background: menuOpen ? 'transparent' : '#94a3b8', transition: 'all .2s' }} />
            <span style={{ display: 'block', width: 22, height: 2, background: menuOpen ? '#c7ff00' : '#94a3b8', transition: 'all .2s', transform: menuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none' }} />
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div style={{
          position: 'fixed', top: 60, left: 0, right: 0, zIndex: 499,
          background: 'rgba(5,8,22,.97)', backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(199,255,0,.12)', padding: '20px 28px',
          display: 'flex', flexDirection: 'column', gap: 8,
        }}>
          {!user && (
            <>
              <Link to="/" style={{ padding: '11px 0', color: isActive('/') ? '#c7ff00' : '#94a3b8', fontWeight: 600, borderBottom: '1px solid rgba(255,255,255,.05)' }}>Home</Link>
              <Link to="/templates" style={{ padding: '11px 0', color: isActive('/templates') ? '#c7ff00' : '#94a3b8', fontWeight: 600, borderBottom: '1px solid rgba(255,255,255,.05)' }}>Templates</Link>
              <Link to="/login" style={{ padding: '11px 0', color: '#94a3b8', fontWeight: 600, borderBottom: '1px solid rgba(255,255,255,.05)' }}>Login</Link>
              <Link to="/register" style={{ padding: '11px 0', color: '#c7ff00', fontWeight: 700 }}>Get Started →</Link>
            </>
          )}
          {user && (
            <>
              <Link to="/dashboard" style={{ padding: '11px 0', color: isActive('/dashboard') ? '#c7ff00' : '#94a3b8', fontWeight: 600, borderBottom: '1px solid rgba(255,255,255,.05)' }}>Dashboard</Link>
              <Link to="/builder" style={{ padding: '11px 0', color: isActive('/builder') ? '#c7ff00' : '#94a3b8', fontWeight: 600, borderBottom: '1px solid rgba(255,255,255,.05)' }}>Builder</Link>
              <button onClick={() => { logout(); nav('/'); setMenuOpen(false); }} style={{ padding: '11px 0', color: '#f87171', fontWeight: 600, background: 'none', border: 'none', textAlign: 'left', cursor: 'pointer' }}>Logout</button>
            </>
          )}
        </div>
      )}

      <style>{`
        @media(max-width:480px){
          .nav-links, .nav-user { display: none !important; }
          .nav-hamburger { display: flex !important; }
        }
      `}</style>
    </>
  );
};

export default Navbar;
