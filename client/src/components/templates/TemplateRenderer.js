import React from 'react';

const BASE = process.env.REACT_APP_BASE_URL || 'http://localhost:5000';

/* ── Social icon SVGs ── */
const GithubIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);

const LinkedinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const TwitterIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const InstagramIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
  </svg>
);

const EmailIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
);

const PhoneIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);

const LocationIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
  </svg>
);

const DownloadIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
);

const ExternalLinkIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
);

const TemplateRenderer = ({ portfolio, template }) => {
  const tpl = template || portfolio?.template || 'neon';
  const cls = `tpl-${tpl}`;
  const p = portfolio || {};
  const name = p.user?.name || 'Your Name';
  const accent = p.accentColor || (tpl === 'slate' ? '#60a5fa' : tpl === 'rose' ? '#fb7185' : '#c7ff00');
  const accentRGB = tpl === 'slate' ? '96,165,250' : tpl === 'rose' ? '251,113,133' : '199,255,0';

  const sectionVisible = (key) => p.sections?.[key] !== false;

  /* Social icons map */
  const socials = [
    { key: 'github',    icon: <GithubIcon />,    label: 'GitHub',    href: p.github,    color: '#94a3b8' },
    { key: 'linkedin',  icon: <LinkedinIcon />,  label: 'LinkedIn',  href: p.linkedin,  color: '#60a5fa' },
    { key: 'twitter',   icon: <TwitterIcon />,   label: 'Twitter',   href: p.twitter,   color: '#1d9bf0' },
    { key: 'instagram', icon: <InstagramIcon />, label: 'Instagram', href: p.instagram, color: '#e1306c' },
  ].filter(s => s.href);

  return (
    <div className={cls} style={{ '--accent': accent, '--accent-rgb': accentRGB, minHeight: '100%' }}>

      {/* ── HERO ── */}
      <div className="tpl-hero tpl-hero-modern">
        {/* Left: Text content */}
        <div className="tpl-hero-content">
          <div className="tpl-hero-badge">👋 Available for opportunities</div>
          <div className="tpl-name">{name}</div>
          {p.tagline && <div className="tpl-tagline">{p.tagline}</div>}
          {p.bio && <div className="tpl-bio">{p.bio}</div>}

          {/* Social links */}
          {socials.length > 0 && (
            <div className="tpl-socials">
              {socials.map(s => (
                <a key={s.key} href={s.href} target="_blank" rel="noopener noreferrer"
                  className="tpl-social-btn" title={s.label} aria-label={s.label}>
                  {s.icon}
                  <span className="tpl-social-tooltip">{s.label}</span>
                </a>
              ))}
            </div>
          )}

          {/* Download Buttons */}
          <div className="tpl-hero-actions">
            {p.resumeUrl && (
              <a href={`${BASE}${p.resumeUrl}`} download
                className="tpl-btn-download tpl-btn-primary">
                <DownloadIcon /> Download Resume
              </a>
            )}
            {p.portfolioUrl && (
              <a href={`${BASE}${p.portfolioUrl}`} download
                className="tpl-btn-download tpl-btn-secondary">
                <DownloadIcon /> Download Portfolio
              </a>
            )}
            {!p.resumeUrl && !p.portfolioUrl && p.resumeUrl !== undefined && (
              <div className="tpl-btn-placeholder">Upload resume/portfolio to see download buttons</div>
            )}
          </div>
        </div>

        {/* Right: Profile Image */}
        <div className="tpl-hero-image-wrap">
          <div className="tpl-hero-image-glow" />
          <div className="tpl-hero-image-ring" />
          {p.profileImage ? (
            <img src={`${BASE}${p.profileImage}`} alt={name} className="tpl-hero-img" />
          ) : (
            <div className="tpl-hero-img-placeholder">
              <span>{name?.charAt(0)?.toUpperCase()}</span>
            </div>
          )}
          <div className="tpl-hero-image-dots" />
        </div>
      </div>

      {/* ── ABOUT ── */}
      {sectionVisible('about') && p.bio && (
        <div id="section-about" className="tpl-section tpl-about-section">
          <div className="tpl-section-inner">
            <div className="tpl-sh"><span className="tpl-sh-num">01</span> About Me</div>
            <div className="tpl-about-grid">
              <div className="tpl-about-text">{p.bio}</div>
              <div className="tpl-about-stats">
                {p.experience?.length > 0 && <div className="tpl-stat"><span className="tpl-stat-num">{p.experience.length}</span><span className="tpl-stat-lbl">Roles</span></div>}
                {p.projects?.length > 0 && <div className="tpl-stat"><span className="tpl-stat-num">{p.projects.length}</span><span className="tpl-stat-lbl">Projects</span></div>}
                {p.skills?.length > 0 && <div className="tpl-stat"><span className="tpl-stat-num">{p.skills.length}</span><span className="tpl-stat-lbl">Skills</span></div>}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── SKILLS ── */}
      {sectionVisible('skills') && p.skills?.length > 0 && (
        <div id="section-skills" className="tpl-section">
          <div className="tpl-section-inner">
            <div className="tpl-sh"><span className="tpl-sh-num">02</span> Skills</div>
            <div className="tpl-skills-grid">
              {p.skills.map(s => (
                <div key={s._id} className="tpl-skill-card">
                  <span className="tpl-skill-name">{s.name}</span>
                  {s.level && <span className="tpl-skill-level">{s.level}</span>}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── EXPERIENCE ── */}
      {sectionVisible('experience') && p.experience?.length > 0 && (
        <div id="section-experience" className="tpl-section">
          <div className="tpl-section-inner">
            <div className="tpl-sh"><span className="tpl-sh-num">03</span> Experience</div>
            <div className="tpl-timeline">
              {p.experience.map((e, i) => (
                <div key={e._id} className="tpl-timeline-item">
                  <div className="tpl-timeline-dot" />
                  {i < p.experience.length - 1 && <div className="tpl-timeline-line" />}
                  <div className="tpl-exp-card">
                    <div className="tpl-exp-header">
                      <div>
                        <div className="tpl-exp-role">{e.role}</div>
                        <div className="tpl-exp-company">{e.company}</div>
                      </div>
                      <div className="tpl-exp-badge">{e.startDate} — {e.current ? 'Present' : e.endDate}</div>
                    </div>
                    {e.description && <div className="tpl-exp-desc">{e.description}</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── PROJECTS ── */}
      {sectionVisible('projects') && p.projects?.length > 0 && (
        <div id="section-projects" className="tpl-section">
          <div className="tpl-section-inner">
            <div className="tpl-sh"><span className="tpl-sh-num">04</span> Projects</div>
            <div className="tpl-projects-grid">
              {p.projects.map(pr => (
                <div key={pr._id} className="tpl-proj-card-modern">
                  {pr.imageUrl ? (
                    <div className="tpl-proj-img-wrap">
                      <img src={`${BASE}${pr.imageUrl}`} alt={pr.title} className="tpl-proj-img" />
                    </div>
                  ) : (
                    <div className="tpl-proj-img-placeholder">
                      <span className="tpl-proj-placeholder-icon">⚡</span>
                    </div>
                  )}
                  <div className="tpl-proj-body">
                    <div className="tpl-proj-title">{pr.title}</div>
                    {pr.description && <div className="tpl-proj-desc">{pr.description}</div>}
                    {pr.techStack?.length > 0 && (
                      <div className="tpl-proj-tags">
                        {pr.techStack.map((t, i) => <span key={i} className="tpl-proj-tag">{t}</span>)}
                      </div>
                    )}
                    <div className="tpl-proj-links">
                      {pr.githubUrl && (
                        <a href={pr.githubUrl} target="_blank" rel="noopener noreferrer" className="tpl-link-gh">
                          <GithubIcon /> GitHub
                        </a>
                      )}
                      {pr.liveUrl && (
                        <a href={pr.liveUrl} target="_blank" rel="noopener noreferrer" className="tpl-link-live">
                          <ExternalLinkIcon /> Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── EDUCATION ── */}
      {sectionVisible('education') && p.education?.length > 0 && (
        <div id="section-education" className="tpl-section">
          <div className="tpl-section-inner">
            <div className="tpl-sh"><span className="tpl-sh-num">05</span> Education</div>
            <div className="tpl-edu-grid">
              {p.education.map(e => (
                <div key={e._id} className="tpl-edu-card-modern">
                  <div className="tpl-edu-icon">🎓</div>
                  <div className="tpl-edu-body">
                    <div className="tpl-edu-inst">{e.institution}</div>
                    <div className="tpl-edu-deg">{e.degree}{e.field ? ` · ${e.field}` : ''}</div>
                    <div className="tpl-edu-meta">
                      {e.grade && <span>Grade: {e.grade}</span>}
                      <span>{e.startYear}{e.endYear ? ` – ${e.endYear}` : ''}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── CONTACT ── */}
      {sectionVisible('contact') && (
        <div id="section-contact" className="tpl-section tpl-contact-section">
          <div className="tpl-section-inner">
            <div className="tpl-sh"><span className="tpl-sh-num">06</span> Contact</div>
            <div className="tpl-contact-grid">
              {[
                { icon: <EmailIcon />,    label: 'Email',    val: p.email,    href: `mailto:${p.email}?subject=Portfolio%20Inquiry` },
                { icon: <PhoneIcon />,    label: 'Phone',    val: p.phone,    href: `tel:${p.phone}` },
                { icon: <LocationIcon />, label: 'Location', val: p.location, href: null },
                { icon: <GithubIcon />,   label: 'GitHub',   val: p.github,   href: p.github },
                { icon: <LinkedinIcon />, label: 'LinkedIn', val: p.linkedin, href: p.linkedin },
              ].filter(r => r.val).map(({ icon, label, val, href }) => (
                <div key={label} className="tpl-contact-card">
                  <div className="tpl-contact-icon-wrap">{icon}</div>
                  <div className="tpl-contact-info">
                    <div className="tpl-contact-lbl">{label}</div>
                    {href
                      ? <a href={href} target={href.startsWith('mailto') || href.startsWith('tel') ? '_self' : '_blank'}
                          rel="noopener noreferrer" className="tpl-contact-val tpl-contact-link">{val}</a>
                      : <div className="tpl-contact-val">{val}</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TemplateRenderer;
