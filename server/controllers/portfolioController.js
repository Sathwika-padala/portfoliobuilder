const Portfolio = require('../models/Portfolio');
const User = require('../models/User');
const path = require('path');
const fs = require('fs');
const archiver = require('archiver');

// ── GET my portfolio ──────────────────────────────────────────────────────────
exports.getMyPortfolio = async (req, res) => {
  try {
    let p = await Portfolio.findOne({ user: req.user._id }).populate('user', 'name email avatar');
    if (!p) {
      // Auto-create on first login
      const user = req.user;
      const slug = `${user.name.toLowerCase().replace(/\s+/g, '-')}-${Date.now().toString(36)}`;
      p = await Portfolio.create({ user: user._id, slug, email: user.email });
      p = await Portfolio.findById(p._id).populate('user', 'name email avatar');
    }
    res.json(p);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

// ── GET by slug (public) ──────────────────────────────────────────────────────
exports.getBySlug = async (req, res) => {
  try {
    const p = await Portfolio
      .findOne({ slug: req.params.slug, published: true })
      .populate('user', 'name email avatar');
    if (!p) return res.status(404).json({ message: 'Portfolio not found' });
    res.json(p);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

// ── UPDATE info ───────────────────────────────────────────────────────────────
exports.updateInfo = async (req, res) => {
  try {
    const allowed = [
      'tagline','bio','location','email','phone','website',
      'github','linkedin','twitter','instagram',
      'template','accentColor','fontPair','title','sections',
    ];
    const update = {};
    allowed.forEach(k => { if (req.body[k] !== undefined) update[k] = req.body[k]; });
    const p = await Portfolio.findOneAndUpdate(
      { user: req.user._id }, update, { new: true, upsert: true }
    ).populate('user', 'name email avatar');
    res.json(p);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

// ── Toggle publish ────────────────────────────────────────────────────────────
exports.togglePublish = async (req, res) => {
  try {
    const p = await Portfolio.findOne({ user: req.user._id });
    if (!p) return res.status(404).json({ message: 'Portfolio not found' });
    p.published = !p.published;
    await p.save();
    res.json({ published: p.published, slug: p.slug });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

// ── Skills CRUD ───────────────────────────────────────────────────────────────
exports.addSkill = async (req, res) => {
  try {
    const p = await Portfolio.findOne({ user: req.user._id });
    p.skills.push(req.body); await p.save();
    res.status(201).json(p.skills);
  } catch (e) { res.status(500).json({ message: e.message }); }
};
exports.deleteSkill = async (req, res) => {
  try {
    const p = await Portfolio.findOne({ user: req.user._id });
    p.skills = p.skills.filter(s => s._id.toString() !== req.params.id);
    await p.save(); res.json(p.skills);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

// ── Projects CRUD ─────────────────────────────────────────────────────────────
exports.addProject = async (req, res) => {
  try {
    const p = await Portfolio.findOne({ user: req.user._id });
    const data = {
      ...req.body,
      techStack: req.body.techStack?.split(',').map(t => t.trim()).filter(Boolean) || [],
    };
    p.projects.push(data); await p.save();
    res.status(201).json(p.projects);
  } catch (e) { res.status(500).json({ message: e.message }); }
};
exports.deleteProject = async (req, res) => {
  try {
    const p = await Portfolio.findOne({ user: req.user._id });
    p.projects = p.projects.filter(x => x._id.toString() !== req.params.id);
    await p.save(); res.json(p.projects);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

// ── Education CRUD ────────────────────────────────────────────────────────────
exports.addEducation = async (req, res) => {
  try {
    const p = await Portfolio.findOne({ user: req.user._id });
    p.education.push(req.body); await p.save();
    res.status(201).json(p.education);
  } catch (e) { res.status(500).json({ message: e.message }); }
};
exports.deleteEducation = async (req, res) => {
  try {
    const p = await Portfolio.findOne({ user: req.user._id });
    p.education = p.education.filter(x => x._id.toString() !== req.params.id);
    await p.save(); res.json(p.education);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

// ── Experience CRUD ───────────────────────────────────────────────────────────
exports.addExperience = async (req, res) => {
  try {
    const p = await Portfolio.findOne({ user: req.user._id });
    p.experience.push(req.body); await p.save();
    res.status(201).json(p.experience);
  } catch (e) { res.status(500).json({ message: e.message }); }
};
exports.deleteExperience = async (req, res) => {
  try {
    const p = await Portfolio.findOne({ user: req.user._id });
    p.experience = p.experience.filter(x => x._id.toString() !== req.params.id);
    await p.save(); res.json(p.experience);
  } catch (e) { res.status(500).json({ message: e.message }); }
};

// ── Upload profile image ──────────────────────────────────────────────────────
exports.uploadImage = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
    const url = `/uploads/${req.file.filename}`;
    await Portfolio.findOneAndUpdate({ user: req.user._id }, { profileImage: url });
    await User.findByIdAndUpdate(req.user._id, { avatar: url });
    res.json({ profileImage: url });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

// ── Upload resume (PDF) ───────────────────────────────────────────────────────
exports.uploadResume = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
    const url = `/uploads/${req.file.filename}`;
    await Portfolio.findOneAndUpdate({ user: req.user._id }, { resumeUrl: url });
    res.json({ resumeUrl: url });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

// ── Upload portfolio PDF ──────────────────────────────────────────────────────
exports.uploadPortfolioPdf = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
    const url = `/uploads/${req.file.filename}`;
    await Portfolio.findOneAndUpdate({ user: req.user._id }, { portfolioUrl: url });
    res.json({ portfolioUrl: url });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

// ── Download static HTML as ZIP ───────────────────────────────────────────────
exports.downloadZip = async (req, res) => {
  try {
    const p = await Portfolio.findOne({ user: req.user._id }).populate('user', 'name email');
    if (!p) return res.status(404).json({ message: 'Portfolio not found' });

    const htmlContent = generateStaticHTML(p);
    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', `attachment; filename="portfolio-${p.slug || 'download'}.zip"`);

    const archive = archiver('zip', { zlib: { level: 9 } });
    archive.pipe(res);
    archive.append(htmlContent, { name: 'index.html' });
    archive.finalize();
  } catch (e) { res.status(500).json({ message: e.message }); }
};

// ── Static HTML generator ─────────────────────────────────────────────────────
function generateStaticHTML(p) {
  const accent = p.accentColor || '#c7ff00';
  const name   = p.user?.name || 'Developer';

  const skills   = p.skills.map(s => `<span class="skill-tag">${s.name}</span>`).join('');
  const projects = p.projects.map(pr => `
    <div class="proj-card">
      <h3>${pr.title}</h3>
      <p>${pr.description || ''}</p>
      <div class="tags">${(pr.techStack || []).map(t => `<span>${t}</span>`).join('')}</div>
      <div class="proj-links">
        ${pr.githubUrl ? `<a href="${pr.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-gh">GitHub ↗</a>` : ''}
        ${pr.liveUrl   ? `<a href="${pr.liveUrl}"   target="_blank" rel="noopener noreferrer" class="btn-live">Live Demo ↗</a>` : ''}
      </div>
    </div>`).join('');

  const experience = p.experience.map(e => `
    <div class="exp-card">
      <div class="exp-role">${e.role}</div>
      <div class="exp-company">${e.company}</div>
      <div class="exp-date">${e.startDate} — ${e.current ? 'Present' : e.endDate}</div>
      ${e.description ? `<p>${e.description}</p>` : ''}
    </div>`).join('');

  const education = p.education.map(e => `
    <div class="edu-card">
      <div class="edu-inst">${e.institution}</div>
      <div class="edu-deg">${e.degree}${e.field ? ` · ${e.field}` : ''}</div>
      <div class="edu-yr">${e.startYear}${e.endYear ? ` – ${e.endYear}` : ''}</div>
    </div>`).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${name} — Portfolio</title>
<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@300;400;600;700&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
<style>
  :root{--accent:${accent}}
  *{box-sizing:border-box;margin:0;padding:0}
  html{scroll-behavior:smooth}
  body{background:#050816;color:#fff;font-family:'Outfit',sans-serif;line-height:1.6}
  a{color:var(--accent);text-decoration:none}
  .container{max-width:1100px;margin:0 auto;padding:0 28px}
  header{padding:80px 0 60px;border-bottom:1px solid rgba(255,255,255,.08);display:flex;gap:48px;align-items:center;flex-wrap:wrap}
  .header-text{flex:1}
  h1{font-family:'Bebas Neue';font-size:clamp(3rem,7vw,5rem);letter-spacing:2px;color:var(--accent)}
  .tagline{color:#94a3b8;font-size:1.05rem;margin:8px 0 16px}
  .bio{color:#94a3b8;max-width:560px;line-height:1.8;font-size:.9rem}
  .socials{display:flex;gap:12px;margin-top:20px;flex-wrap:wrap}
  .social-btn{padding:8px 18px;border-radius:8px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);color:rgba(255,255,255,.7);font-size:.83rem;font-weight:600;transition:all .2s}
  .social-btn:hover{background:rgba(255,255,255,.12);color:#fff}
  .download-btns{display:flex;gap:12px;margin-top:20px;flex-wrap:wrap}
  .btn-primary{padding:10px 22px;background:var(--accent);color:#000;border-radius:9px;font-weight:700;font-size:.85rem}
  .btn-secondary{padding:10px 22px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);color:rgba(255,255,255,.8);border-radius:9px;font-size:.85rem;font-weight:600}
  section{padding:60px 0;border-top:1px solid rgba(255,255,255,.07)}
  h2{font-family:'Bebas Neue';font-size:2.2rem;letter-spacing:2px;margin-bottom:28px;color:var(--accent)}
  .skill-tag{display:inline-block;padding:5px 13px;background:rgba(199,255,0,.08);border:1px solid rgba(199,255,0,.2);border-radius:7px;font-size:.78rem;margin:4px;color:var(--accent);font-family:'JetBrains Mono',monospace}
  .projects-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:20px}
  .proj-card{background:#0d1526;border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:24px;transition:border-color .2s}
  .proj-card:hover{border-color:rgba(199,255,0,.3)}
  .proj-card h3{font-family:'Bebas Neue';font-size:1.4rem;letter-spacing:1px;margin-bottom:10px}
  .proj-card p{color:#94a3b8;margin-bottom:12px;font-size:.85rem;line-height:1.65}
  .tags{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:14px}
  .tags span{padding:2px 8px;background:rgba(255,255,255,.06);border-radius:4px;font-size:.72rem;color:#94a3b8;font-family:'JetBrains Mono',monospace}
  .proj-links{display:flex;gap:8px}
  .btn-gh{padding:7px 14px;border-radius:7px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);color:rgba(255,255,255,.65);font-size:.78rem;font-weight:600}
  .btn-live{padding:7px 14px;border-radius:7px;background:var(--accent);color:#000;font-size:.78rem;font-weight:700}
  .exp-card{background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.07);border-radius:10px;padding:18px 20px;margin-bottom:14px}
  .exp-role{font-weight:700;font-size:.95rem;margin-bottom:4px}
  .exp-company{color:var(--accent);font-size:.84rem;margin-bottom:4px}
  .exp-date{font-size:.75rem;color:#475569;font-family:'JetBrains Mono',monospace;margin-bottom:8px}
  .exp-card p{color:#94a3b8;font-size:.84rem;line-height:1.65}
  .edu-card{border-left:3px solid var(--accent);padding-left:16px;margin-bottom:18px}
  .edu-inst{font-weight:700;font-size:.92rem}
  .edu-deg{color:#94a3b8;font-size:.83rem;margin:3px 0}
  .edu-yr{font-size:.74rem;color:#475569;font-family:'JetBrains Mono',monospace}
  .contact-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:14px}
  .contact-card{background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.07);border-radius:10px;padding:16px 18px}
  .contact-lbl{font-size:.68rem;color:#475569;font-family:'JetBrains Mono',monospace;text-transform:uppercase;letter-spacing:.8px;margin-bottom:4px}
  .contact-val{font-size:.88rem}
  .contact-val a{color:var(--accent)}
  footer{text-align:center;padding:32px 0;border-top:1px solid rgba(255,255,255,.06);color:#475569;font-size:.78rem}
  @media(max-width:600px){header{flex-direction:column;text-align:center}.socials,.download-btns{justify-content:center}.projects-grid{grid-template-columns:1fr}}
</style>
</head>
<body>
<div class="container">
  <header>
    <div class="header-text">
      <h1>${name}</h1>
      ${p.tagline ? `<p class="tagline">${p.tagline}</p>` : ''}
      ${p.bio     ? `<p class="bio">${p.bio}</p>` : ''}
      <div class="socials">
        ${p.github    ? `<a href="${p.github}"    target="_blank" rel="noopener noreferrer" class="social-btn">GitHub ↗</a>` : ''}
        ${p.linkedin  ? `<a href="${p.linkedin}"  target="_blank" rel="noopener noreferrer" class="social-btn">LinkedIn ↗</a>` : ''}
        ${p.twitter   ? `<a href="${p.twitter}"   target="_blank" rel="noopener noreferrer" class="social-btn">Twitter ↗</a>` : ''}
        ${p.instagram ? `<a href="${p.instagram}" target="_blank" rel="noopener noreferrer" class="social-btn">Instagram ↗</a>` : ''}
      </div>
      <div class="download-btns">
        ${p.resumeUrl    ? `<a href="${p.resumeUrl}"    download class="btn-primary">⬇ Download Resume</a>` : ''}
        ${p.portfolioUrl ? `<a href="${p.portfolioUrl}" download class="btn-secondary">⬇ Download Portfolio</a>` : ''}
      </div>
    </div>
  </header>

  ${skills    ? `<section><h2>Skills</h2><div>${skills}</div></section>` : ''}
  ${experience ? `<section><h2>Experience</h2>${experience}</section>` : ''}
  ${projects   ? `<section><h2>Projects</h2><div class="projects-grid">${projects}</div></section>` : ''}
  ${education  ? `<section><h2>Education</h2>${education}</section>` : ''}

  <section>
    <h2>Contact</h2>
    <div class="contact-grid">
      ${p.email    ? `<div class="contact-card"><div class="contact-lbl">Email</div><div class="contact-val"><a href="mailto:${p.email}?subject=Portfolio%20Inquiry">${p.email}</a></div></div>` : ''}
      ${p.phone    ? `<div class="contact-card"><div class="contact-lbl">Phone</div><div class="contact-val"><a href="tel:${p.phone}">${p.phone}</a></div></div>` : ''}
      ${p.location ? `<div class="contact-card"><div class="contact-lbl">Location</div><div class="contact-val">${p.location}</div></div>` : ''}
      ${p.github   ? `<div class="contact-card"><div class="contact-lbl">GitHub</div><div class="contact-val"><a href="${p.github}" target="_blank" rel="noopener noreferrer">${p.github}</a></div></div>` : ''}
      ${p.linkedin ? `<div class="contact-card"><div class="contact-lbl">LinkedIn</div><div class="contact-val"><a href="${p.linkedin}" target="_blank" rel="noopener noreferrer">${p.linkedin}</a></div></div>` : ''}
    </div>
  </section>
  <footer>Built with PortForge ⚡</footer>
</div>
</body></html>`;
}
