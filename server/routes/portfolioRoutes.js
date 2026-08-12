const router = require('express').Router();
const ctrl   = require('../controllers/portfolioController');
const { protect } = require('../middleware/authMiddleware');
const multer = require('multer');
const path   = require('path');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename:    (req, file, cb) =>
    cb(null, `${req.user._id}_${Date.now()}${path.extname(file.originalname)}`),
});
const upload = multer({
  storage,
  limits: { fileSize: 20 * 1024 * 1024 },   // 20 MB max
  fileFilter: (req, file, cb) => {
    const allowed = /jpeg|jpg|png|webp|gif|pdf/;
    const ext = allowed.test(path.extname(file.originalname).toLowerCase());
    const mime = allowed.test(file.mimetype);
    cb(null, ext && mime);
  },
});

// Portfolio CRUD
router.get('/me',          protect, ctrl.getMyPortfolio);
router.get('/slug/:slug',           ctrl.getBySlug);
router.put('/update',      protect, ctrl.updateInfo);
router.put('/publish',     protect, ctrl.togglePublish);

// Skills
router.post('/skills',        protect, ctrl.addSkill);
router.delete('/skills/:id',  protect, ctrl.deleteSkill);

// Projects
router.post('/projects',       protect, ctrl.addProject);
router.delete('/projects/:id', protect, ctrl.deleteProject);

// Education
router.post('/education',       protect, ctrl.addEducation);
router.delete('/education/:id', protect, ctrl.deleteEducation);

// Experience
router.post('/experience',       protect, ctrl.addExperience);
router.delete('/experience/:id', protect, ctrl.deleteExperience);

// File uploads
router.post('/upload-image',     protect, upload.single('image'),     ctrl.uploadImage);
router.post('/upload-resume',    protect, upload.single('resume'),    ctrl.uploadResume);
router.post('/upload-portfolio', protect, upload.single('portfolio'), ctrl.uploadPortfolioPdf);

// Static export
router.get('/download-zip', protect, ctrl.downloadZip);

module.exports = router;
