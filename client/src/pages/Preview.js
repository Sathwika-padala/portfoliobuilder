import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { portAPI } from '../services/api';
import TemplateRenderer from '../components/templates/TemplateRenderer';

const Preview = () => {
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);
  const nav = useNavigate();

  useEffect(() => {
    portAPI.get()
      .then(r => setPortfolio(r.data))
      .catch(() => nav('/dashboard'))
      .finally(() => setLoading(false));
  }, [nav]);

  const handleDownload = async () => {
    try {
      const res = await portAPI.downloadZip();
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const a = document.createElement('a');
      a.href = url; a.download = `portfolio-${portfolio?.slug || 'download'}.zip`; a.click();
      window.URL.revokeObjectURL(url);
    } catch (e) { alert('Download failed'); }
  };

  if (loading) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <span className="spinner" style={{ width: 40, height: 40, borderWidth: 3 }} />
    </div>
  );

  return (
    <div style={{ paddingTop: 72 }}>
      {/* Toolbar */}
      <div style={{
        position: 'sticky', top: 72, zIndex: 100,
        background: 'rgba(13,21,38,.95)', backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(255,255,255,.07)',
        padding: '12px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Link to="/builder" className="btn btn-dark btn-sm">← Back to Builder</Link>
          <span style={{ fontSize: '.8rem', color: '#475569', fontFamily: 'monospace' }}>
            Preview Mode · Template: <span style={{ color: '#c7ff00' }}>{portfolio?.template?.toUpperCase()}</span>
          </span>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn btn-dark btn-sm" onClick={handleDownload}>📦 Download ZIP</button>
          <Link to="/dashboard" className="btn btn-lime btn-sm">🚀 Publish</Link>
        </div>
      </div>

      {/* Portfolio */}
      <div style={{ maxWidth: 900, margin: '32px auto', borderRadius: 16, overflow: 'hidden', border: '1px solid rgba(199,255,0,.15)', boxShadow: '0 0 60px rgba(199,255,0,.06)' }}>
        <TemplateRenderer portfolio={portfolio} />
      </div>
    </div>
  );
};

export default Preview;
