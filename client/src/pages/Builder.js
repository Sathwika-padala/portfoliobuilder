import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { portAPI } from '../services/api';
import TemplateRenderer from '../components/templates/TemplateRenderer';

const BASE = process.env.REACT_APP_BASE_URL || 'http://localhost:5000';

const TABS = ['info','skills','projects','education','experience','theme','upload'];

/* ── Reusable array item row ── */
const ArrItem = ({ title, sub, tags, onDelete }) => (
  <div className="arr-item">
    <div className="arr-item-info">
      <h4>{title}</h4>
      {sub && <p>{sub}</p>}
      {tags?.length > 0 && <div className="arr-tags">{tags.map((t,i)=><span key={i} className="arr-tag">{t}</span>)}</div>}
    </div>
    <button className="btn btn-danger btn-sm" onClick={onDelete}>✕</button>
  </div>
);

const Builder = () => {
  const { user } = useAuth();
  const [portfolio, setPortfolio] = useState(null);
  const [tab, setTab] = useState('info');
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  // Form states
  const [info, setInfo] = useState({ tagline:'',bio:'',location:'',email:'',phone:'',website:'',github:'',linkedin:'',twitter:'',instagram:'' });
  const [skill, setSkill] = useState({ name:'',level:'Intermediate',category:'' });
  const [project, setProject] = useState({ title:'',description:'',techStack:'',githubUrl:'',liveUrl:'' });
  const [edu, setEdu] = useState({ institution:'',degree:'',field:'',startYear:'',endYear:'',grade:'' });
  const [exp, setExp] = useState({ company:'',role:'',startDate:'',endDate:'',current:false,description:'' });
  const [theme, setTheme] = useState({ template:'neon', accentColor:'#c7ff00', fontPair:'bebas-outfit' });
  const [sections, setSections] = useState({ about:true, skills:true, projects:true, education:true, experience:true, contact:true });

  useEffect(() => {
    portAPI.get().then(({ data }) => {
      setPortfolio(data);
      setInfo({ tagline:data.tagline||'', bio:data.bio||'', location:data.location||'', email:data.email||'', phone:data.phone||'', website:data.website||'', github:data.github||'', linkedin:data.linkedin||'', twitter:data.twitter||'', instagram:data.instagram||'' });
      setTheme({ template:data.template||'neon', accentColor:data.accentColor||'#c7ff00', fontPair:data.fontPair||'bebas-outfit' });
      if (data.sections) setSections(data.sections);
    }).catch(()=>{});
  }, []);

  const flash = (m) => { setMsg(m); setTimeout(()=>setMsg(''),3000); };

  const saveInfo = async () => {
    setSaving(true);
    try { const {data}=await portAPI.update({...info}); setPortfolio(p=>({...p,...data})); flash('✅ Info saved!'); }
    catch { flash('❌ Save failed'); } finally { setSaving(false); }
  };

  const saveTheme = async () => {
    setSaving(true);
    try { const {data}=await portAPI.update({...theme,sections}); setPortfolio(p=>({...p,...data})); flash('✅ Theme saved!'); }
    catch { flash('❌ Save failed'); } finally { setSaving(false); }
  };

  const addSkill = async e => {
    e.preventDefault(); if(!skill.name) return;
    try { const {data}=await portAPI.addSkill(skill); setPortfolio(p=>({...p,skills:data})); setSkill({name:'',level:'Intermediate',category:''}); }
    catch { flash('❌ Failed'); }
  };

  const addProject = async e => {
    e.preventDefault(); if(!project.title) return;
    try { const {data}=await portAPI.addProject(project); setPortfolio(p=>({...p,projects:data})); setProject({title:'',description:'',techStack:'',githubUrl:'',liveUrl:''}); }
    catch { flash('❌ Failed'); }
  };

  const addEdu = async e => {
    e.preventDefault(); if(!edu.institution) return;
    try { const {data}=await portAPI.addEducation(edu); setPortfolio(p=>({...p,education:data})); setEdu({institution:'',degree:'',field:'',startYear:'',endYear:'',grade:''}); }
    catch { flash('❌ Failed'); }
  };

  const addExp = async e => {
    e.preventDefault(); if(!exp.company) return;
    try { const {data}=await portAPI.addExperience(exp); setPortfolio(p=>({...p,experience:data})); setExp({company:'',role:'',startDate:'',endDate:'',current:false,description:''}); }
    catch { flash('❌ Failed'); }
  };

  const handleImageUpload = async e => {
    const file = e.target.files[0]; if(!file) return;
    const fd = new FormData(); fd.append('image',file);
    try { const {data}=await portAPI.uploadImage(fd); setPortfolio(p=>({...p,profileImage:data.profileImage})); flash('✅ Image uploaded!'); }
    catch { flash('❌ Upload failed'); }
  };

  const handleResumeUpload = async e => {
    const file = e.target.files[0]; if(!file) return;
    const fd = new FormData(); fd.append('resume',file);
    try { const {data}=await portAPI.uploadResume(fd); setPortfolio(p=>({...p,resumeUrl:data.resumeUrl})); flash('✅ Resume uploaded!'); }
    catch { flash('❌ Upload failed'); }
  };

  const handlePortfolioUpload = async e => {
    const file = e.target.files[0]; if(!file) return;
    const fd = new FormData(); fd.append('portfolio',file);
    try { const {data}=await portAPI.uploadPortfolio(fd); setPortfolio(p=>({...p,portfolioUrl:data.portfolioUrl})); flash('✅ Portfolio PDF uploaded!'); }
    catch { flash('❌ Upload failed'); }
  };

  const TEMPLATES = [
    { id:'neon',  name:'NEON',  bg:'linear-gradient(135deg,#050816,#0d1526)', color:'#c7ff00' },
    { id:'slate', name:'SLATE', bg:'linear-gradient(135deg,#0a0f1e,#0f172a)', color:'#60a5fa' },
    { id:'rose',  name:'ROSE',  bg:'linear-gradient(135deg,#0d0505,#1a0a0a)', color:'#fb7185' },
  ];

  return (
    <div style={{ paddingTop: 72 }}>
      <div className="builder-layout">
        {/* ── FORM PANEL ── */}
        <div className="builder-form">
          <h2 style={{ fontFamily:"'Bebas Neue'", fontSize:'1.6rem', letterSpacing:2, marginBottom:6 }}>Portfolio Builder</h2>
          <p style={{ color:'#94a3b8', fontSize:'.82rem', marginBottom:18 }}>Edit your content below. Preview updates live on the right.</p>

          {msg && <div className={`alert ${msg.startsWith('✅')?'alert-ok':'alert-err'}`}>{msg}</div>}

          {/* Tabs */}
          <div className="builder-tabs">
            {TABS.map(t => (
              <button key={t} className={`btab${tab===t?' active':''}`} onClick={()=>setTab(t)}>
                {t.charAt(0).toUpperCase()+t.slice(1)}
              </button>
            ))}
          </div>

          {/* ── INFO TAB ── */}
          {tab==='info' && (
            <div>
              <div className="form-section-title">Personal Info</div>
              <div className="form-group"><label className="form-label">Tagline</label>
                <input className="form-input" placeholder="Full Stack Developer · MERN" value={info.tagline} onChange={e=>setInfo({...info,tagline:e.target.value})} /></div>
              <div className="form-group"><label className="form-label">Bio</label>
                <textarea className="form-textarea" placeholder="Tell the world about yourself..." value={info.bio} onChange={e=>setInfo({...info,bio:e.target.value})} /></div>
              <div className="form-row">
                <div className="form-group"><label className="form-label">Location</label>
                  <input className="form-input" placeholder="Hyderabad, India" value={info.location} onChange={e=>setInfo({...info,location:e.target.value})} /></div>
                <div className="form-group"><label className="form-label">Email</label>
                  <input className="form-input" type="email" placeholder="you@email.com" value={info.email} onChange={e=>setInfo({...info,email:e.target.value})} /></div>
              </div>
              <div className="form-row">
                <div className="form-group"><label className="form-label">Phone</label>
                  <input className="form-input" placeholder="+91 XXXXX XXXXX" value={info.phone} onChange={e=>setInfo({...info,phone:e.target.value})} /></div>
                <div className="form-group"><label className="form-label">Website</label>
                  <input className="form-input" placeholder="https://yoursite.com" value={info.website} onChange={e=>setInfo({...info,website:e.target.value})} /></div>
              </div>
              <div className="form-section-title">Social Links</div>
              <div className="form-group"><label className="form-label">GitHub</label>
                <input className="form-input" placeholder="https://github.com/username" value={info.github} onChange={e=>setInfo({...info,github:e.target.value})} /></div>
              <div className="form-group"><label className="form-label">LinkedIn</label>
                <input className="form-input" placeholder="https://linkedin.com/in/username" value={info.linkedin} onChange={e=>setInfo({...info,linkedin:e.target.value})} /></div>
              <div className="form-group"><label className="form-label">Twitter / X</label>
                <input className="form-input" placeholder="https://twitter.com/username" value={info.twitter} onChange={e=>setInfo({...info,twitter:e.target.value})} /></div>
              <div className="form-group"><label className="form-label">Instagram</label>
                <input className="form-input" placeholder="https://instagram.com/username" value={info.instagram} onChange={e=>setInfo({...info,instagram:e.target.value})} /></div>
              <button className="btn btn-lime" onClick={saveInfo} disabled={saving} style={{marginTop:4}}>
                {saving?<span className="spinner"/>:'💾 Save Info'}
              </button>
            </div>
          )}

          {/* ── SKILLS TAB ── */}
          {tab==='skills' && (
            <div>
              <div className="form-section-title">Add Skill</div>
              <form onSubmit={addSkill}>
                <div className="form-row">
                  <div className="form-group"><label className="form-label">Skill Name</label>
                    <input className="form-input" placeholder="React.js" value={skill.name} onChange={e=>setSkill({...skill,name:e.target.value})} /></div>
                  <div className="form-group"><label className="form-label">Category</label>
                    <input className="form-input" placeholder="Frontend" value={skill.category} onChange={e=>setSkill({...skill,category:e.target.value})} /></div>
                </div>
                <div className="form-group"><label className="form-label">Level</label>
                  <select className="form-select" value={skill.level} onChange={e=>setSkill({...skill,level:e.target.value})}>
                    {['Beginner','Intermediate','Advanced','Expert'].map(l=><option key={l}>{l}</option>)}
                  </select></div>
                <button className="btn btn-lime btn-sm">+ Add Skill</button>
              </form>
              <div className="form-section-title" style={{marginTop:24}}>Your Skills ({portfolio?.skills?.length||0})</div>
              {portfolio?.skills?.map(s=>(
                <ArrItem key={s._id} title={s.name} sub={`${s.category||''} · ${s.level}`}
                  onDelete={async()=>{const{data}=await portAPI.delSkill(s._id);setPortfolio(p=>({...p,skills:data}));}} />
              ))}
            </div>
          )}

          {/* ── PROJECTS TAB ── */}
          {tab==='projects' && (
            <div>
              <div className="form-section-title">Add Project</div>
              <form onSubmit={addProject}>
                <div className="form-group"><label className="form-label">Project Title</label>
                  <input className="form-input" placeholder="My Awesome App" value={project.title} onChange={e=>setProject({...project,title:e.target.value})} /></div>
                <div className="form-group"><label className="form-label">Description</label>
                  <textarea className="form-textarea" style={{minHeight:80}} placeholder="What does this project do?" value={project.description} onChange={e=>setProject({...project,description:e.target.value})} /></div>
                <div className="form-group"><label className="form-label">Tech Stack (comma-separated)</label>
                  <input className="form-input" placeholder="React, Node.js, MongoDB" value={project.techStack} onChange={e=>setProject({...project,techStack:e.target.value})} /></div>
                <div className="form-row">
                  <div className="form-group"><label className="form-label">GitHub URL</label>
                    <input className="form-input" placeholder="https://github.com/..." value={project.githubUrl} onChange={e=>setProject({...project,githubUrl:e.target.value})} /></div>
                  <div className="form-group"><label className="form-label">Live Demo URL</label>
                    <input className="form-input" placeholder="https://..." value={project.liveUrl} onChange={e=>setProject({...project,liveUrl:e.target.value})} /></div>
                </div>
                <button className="btn btn-lime btn-sm">+ Add Project</button>
              </form>
              <div className="form-section-title" style={{marginTop:24}}>Projects ({portfolio?.projects?.length||0})</div>
              {portfolio?.projects?.map(pr=>(
                <ArrItem key={pr._id} title={pr.title} sub={pr.description?.slice(0,60)+'...'} tags={pr.techStack?.slice(0,4)}
                  onDelete={async()=>{const{data}=await portAPI.delProject(pr._id);setPortfolio(p=>({...p,projects:data}));}} />
              ))}
            </div>
          )}

          {/* ── EDUCATION TAB ── */}
          {tab==='education' && (
            <div>
              <div className="form-section-title">Add Education</div>
              <form onSubmit={addEdu}>
                <div className="form-row">
                  <div className="form-group"><label className="form-label">Institution</label>
                    <input className="form-input" placeholder="JNTU Hyderabad" value={edu.institution} onChange={e=>setEdu({...edu,institution:e.target.value})} /></div>
                  <div className="form-group"><label className="form-label">Degree</label>
                    <input className="form-input" placeholder="B.Tech / M.Tech" value={edu.degree} onChange={e=>setEdu({...edu,degree:e.target.value})} /></div>
                </div>
                <div className="form-row">
                  <div className="form-group"><label className="form-label">Field of Study</label>
                    <input className="form-input" placeholder="Computer Science" value={edu.field} onChange={e=>setEdu({...edu,field:e.target.value})} /></div>
                  <div className="form-group"><label className="form-label">Grade / CGPA</label>
                    <input className="form-input" placeholder="9.2 CGPA" value={edu.grade} onChange={e=>setEdu({...edu,grade:e.target.value})} /></div>
                </div>
                <div className="form-row">
                  <div className="form-group"><label className="form-label">Start Year</label>
                    <input className="form-input" type="number" placeholder="2020" value={edu.startYear} onChange={e=>setEdu({...edu,startYear:e.target.value})} /></div>
                  <div className="form-group"><label className="form-label">End Year</label>
                    <input className="form-input" type="number" placeholder="2024" value={edu.endYear} onChange={e=>setEdu({...edu,endYear:e.target.value})} /></div>
                </div>
                <button className="btn btn-lime btn-sm">+ Add Education</button>
              </form>
              <div className="form-section-title" style={{marginTop:24}}>Education ({portfolio?.education?.length||0})</div>
              {portfolio?.education?.map(e=>(
                <ArrItem key={e._id} title={e.institution} sub={`${e.degree}${e.field?' · '+e.field:''} (${e.startYear||''}–${e.endYear||''})`}
                  onDelete={async()=>{const{data}=await portAPI.delEducation(e._id);setPortfolio(p=>({...p,education:data}));}} />
              ))}
            </div>
          )}

          {/* ── EXPERIENCE TAB ── */}
          {tab==='experience' && (
            <div>
              <div className="form-section-title">Add Experience</div>
              <form onSubmit={addExp}>
                <div className="form-row">
                  <div className="form-group"><label className="form-label">Company</label>
                    <input className="form-input" placeholder="Google" value={exp.company} onChange={e=>setExp({...exp,company:e.target.value})} /></div>
                  <div className="form-group"><label className="form-label">Role</label>
                    <input className="form-input" placeholder="Software Engineer" value={exp.role} onChange={e=>setExp({...exp,role:e.target.value})} /></div>
                </div>
                <div className="form-row">
                  <div className="form-group"><label className="form-label">Start Date</label>
                    <input className="form-input" placeholder="Jan 2023" value={exp.startDate} onChange={e=>setExp({...exp,startDate:e.target.value})} /></div>
                  <div className="form-group"><label className="form-label">End Date</label>
                    <input className="form-input" placeholder="Dec 2023" value={exp.endDate} onChange={e=>setExp({...exp,endDate:e.target.value})} disabled={exp.current} /></div>
                </div>
                <div className="form-group" style={{flexDirection:'row',alignItems:'center',gap:10}}>
                  <input type="checkbox" id="curr" checked={exp.current} onChange={e=>setExp({...exp,current:e.target.checked})} style={{width:'auto'}} />
                  <label htmlFor="curr" className="form-label" style={{marginBottom:0}}>Currently working here</label>
                </div>
                <div className="form-group"><label className="form-label">Description</label>
                  <textarea className="form-textarea" style={{minHeight:80}} placeholder="What did you do here?" value={exp.description} onChange={e=>setExp({...exp,description:e.target.value})} /></div>
                <button className="btn btn-lime btn-sm">+ Add Experience</button>
              </form>
              <div className="form-section-title" style={{marginTop:24}}>Experience ({portfolio?.experience?.length||0})</div>
              {portfolio?.experience?.map(e=>(
                <ArrItem key={e._id} title={e.role} sub={`${e.company} · ${e.startDate} – ${e.current?'Present':e.endDate}`}
                  onDelete={async()=>{const{data}=await portAPI.delExperience(e._id);setPortfolio(p=>({...p,experience:data}));}} />
              ))}
            </div>
          )}

          {/* ── THEME TAB ── */}
          {tab==='theme' && (
            <div>
              <div className="form-section-title">Choose Template</div>
              <div className="tmpl-selector">
                {TEMPLATES.map(t=>(
                  <button key={t.id} className={`tmpl-opt${theme.template===t.id?' selected':''}`}
                    onClick={()=>setTheme({...theme,template:t.id,accentColor:t.color})}>
                    <div className="tmpl-opt-swatch" style={{background:t.bg,color:t.color}}>{t.name}</div>
                    <div className="tmpl-opt-name">{t.name}</div>
                  </button>
                ))}
              </div>
              <div className="form-group">
                <label className="form-label">Accent Color</label>
                <div style={{display:'flex',alignItems:'center',gap:10}}>
                  <input type="color" value={theme.accentColor} onChange={e=>setTheme({...theme,accentColor:e.target.value})}
                    style={{width:44,height:44,border:'1px solid rgba(255,255,255,.1)',borderRadius:8,background:'none',padding:2,cursor:'pointer'}} />
                  <input className="form-input" value={theme.accentColor} onChange={e=>setTheme({...theme,accentColor:e.target.value})} style={{flex:1}} />
                </div>
              </div>
              <div className="form-section-title">Section Visibility</div>
              {Object.keys(sections).map(key=>(
                <div key={key} style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'10px 14px',background:'rgba(255,255,255,.03)',border:'1px solid rgba(255,255,255,.07)',borderRadius:8,marginBottom:8}}>
                  <span style={{fontSize:'.88rem',fontWeight:500,textTransform:'capitalize'}}>{key}</span>
                  <button onClick={()=>setSections(s=>({...s,[key]:!s[key]}))}
                    style={{padding:'5px 14px',borderRadius:6,fontSize:'.78rem',fontWeight:700,border:'none',
                      background:sections[key]?'rgba(199,255,0,.12)':'rgba(255,255,255,.06)',
                      color:sections[key]?'#c7ff00':'#475569',cursor:'pointer'}}>
                    {sections[key]?'✅ Visible':'❌ Hidden'}
                  </button>
                </div>
              ))}
              <button className="btn btn-lime" onClick={saveTheme} disabled={saving} style={{marginTop:16}}>
                {saving?<span className="spinner"/>:'💾 Save Theme'}
              </button>
            </div>
          )}

          {/* ── UPLOAD TAB ── */}
          {tab==='upload' && (
            <div>
              <div className="form-section-title">Profile Image</div>
              {portfolio?.profileImage && (
                <img src={`${BASE}${portfolio.profileImage}`} alt="profile"
                  style={{width:80,height:80,borderRadius:'50%',objectFit:'cover',border:'2px solid #c7ff00',marginBottom:14}} />
              )}
              <p style={{color:'#94a3b8',fontSize:'.845rem',marginBottom:12}}>Upload a professional headshot (JPG/PNG, max 5MB).</p>
              <label className="btn btn-ghost" style={{cursor:'pointer'}}>
                📷 Upload Profile Photo
                <input type="file" accept="image/*" style={{display:'none'}} onChange={handleImageUpload} />
              </label>

              <div className="form-section-title" style={{marginTop:32}}>Resume / CV</div>
              {portfolio?.resumeUrl && (
                <p style={{color:'#4ade80',fontSize:'.82rem',marginBottom:10}}>
                  ✅ Resume uploaded · <a href={`${BASE}${portfolio.resumeUrl}`} target="_blank" rel="noopener noreferrer" style={{color:'#c7ff00'}}>View</a>
                </p>
              )}
              <p style={{color:'#94a3b8',fontSize:'.845rem',marginBottom:12}}>Upload your resume as a PDF (max 10MB).</p>
              <label className="btn btn-ghost" style={{cursor:'pointer'}}>
                📄 Upload Resume PDF
                <input type="file" accept=".pdf" style={{display:'none'}} onChange={handleResumeUpload} />
              </label>

              <div className="form-section-title" style={{marginTop:32}}>Portfolio PDF</div>
              {portfolio?.portfolioUrl && (
                <p style={{color:'#4ade80',fontSize:'.82rem',marginBottom:10}}>
                  ✅ Portfolio PDF uploaded · <a href={`${BASE}${portfolio.portfolioUrl}`} target="_blank" rel="noopener noreferrer" style={{color:'#c7ff00'}}>View</a>
                </p>
              )}
              <p style={{color:'#94a3b8',fontSize:'.845rem',marginBottom:12}}>Upload a PDF version of your portfolio (max 20MB). Visitors can download it directly from your portfolio page.</p>
              <label className="btn btn-ghost" style={{cursor:'pointer'}}>
                📋 Upload Portfolio PDF
                <input type="file" accept=".pdf" style={{display:'none'}} onChange={handlePortfolioUpload} />
              </label>
            </div>
          )}
        </div>

        {/* ── LIVE PREVIEW PANEL ── */}
        <div className="builder-preview">
          <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:16}}>
            <div>
              <span style={{fontFamily:"'Bebas Neue'",fontSize:'1.1rem',letterSpacing:2}}>LIVE PREVIEW</span>
              <span style={{marginLeft:10,fontSize:'.72rem',color:'#475569',fontFamily:'monospace'}}>template: {theme.template}</span>
            </div>
            <span className="badge-lime" style={{fontSize:'.7rem'}}>● Live</span>
          </div>
          <div style={{background:'#050816',borderRadius:12,border:'1px solid rgba(199,255,0,.15)',overflow:'hidden',boxShadow:'0 0 40px rgba(199,255,0,.06)'}}>
            <TemplateRenderer portfolio={portfolio ? {...portfolio,...info,template:theme.template,accentColor:theme.accentColor,sections} : null} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Builder;
