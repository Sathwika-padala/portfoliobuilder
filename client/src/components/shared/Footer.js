import React from 'react';
const Footer=()=>(
  <footer className="footer">
    <div className="container footer-inner">
      <div className="footer-logo">Port<span>Forge</span></div>
      <p className="footer-copy">© {new Date().getFullYear()} PortForge — Build your <span>story</span></p>
      <div style={{display:'flex',gap:12}}>
        {['GitHub','LinkedIn','Twitter'].map(l=>(
          <a key={l} href="#" style={{fontSize:'.78rem',color:'#475569',transition:'color .2s'}}
            onMouseEnter={e=>e.target.style.color='#c7ff00'}
            onMouseLeave={e=>e.target.style.color='#475569'}>{l}</a>
        ))}
      </div>
    </div>
  </footer>
);
export default Footer;
