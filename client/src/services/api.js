import axios from 'axios';

const BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({ baseURL: BASE });

api.interceptors.request.use(cfg => {
  const u = JSON.parse(localStorage.getItem('pf_user') || 'null');
  if (u?.token) cfg.headers.Authorization = `Bearer ${u.token}`;
  return cfg;
});

export const authAPI = {
  register: (d)  => api.post('/auth/register', d),
  login:    (d)  => api.post('/auth/login', d),
  me:       ()   => api.get('/auth/me'),
};

export const portAPI = {
  get:              ()    => api.get('/portfolio/me'),
  getBySlug:        (s)   => api.get(`/portfolio/slug/${s}`),
  update:           (d)   => api.put('/portfolio/update', d),
  publish:          ()    => api.put('/portfolio/publish'),

  // Skills
  addSkill:         (d)   => api.post('/portfolio/skills', d),
  delSkill:         (id)  => api.delete(`/portfolio/skills/${id}`),

  // Projects
  addProject:       (d)   => api.post('/portfolio/projects', d),
  delProject:       (id)  => api.delete(`/portfolio/projects/${id}`),

  // Education
  addEducation:     (d)   => api.post('/portfolio/education', d),
  delEducation:     (id)  => api.delete(`/portfolio/education/${id}`),

  // Experience
  addExperience:    (d)   => api.post('/portfolio/experience', d),
  delExperience:    (id)  => api.delete(`/portfolio/experience/${id}`),

  // Uploads
  uploadImage:      (fd)  => api.post('/portfolio/upload-image',     fd, { headers: { 'Content-Type': 'multipart/form-data' } }),
  uploadResume:     (fd)  => api.post('/portfolio/upload-resume',    fd, { headers: { 'Content-Type': 'multipart/form-data' } }),
  uploadPortfolio:  (fd)  => api.post('/portfolio/upload-portfolio', fd, { headers: { 'Content-Type': 'multipart/form-data' } }),

  // Export
  downloadZip:      ()    => api.get('/portfolio/download-zip', { responseType: 'blob' }),
};

export default api;
