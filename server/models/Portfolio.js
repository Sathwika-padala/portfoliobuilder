const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: String, description: String,
  techStack: [String], githubUrl: String, liveUrl: String,
  imageUrl: String,   // renamed from image for clarity
});
const skillSchema = new mongoose.Schema({
  name: String,
  level: { type: String, enum: ['Beginner','Intermediate','Advanced','Expert'], default: 'Intermediate' },
  category: String,
});
const educationSchema = new mongoose.Schema({
  institution: String, degree: String, field: String,
  startYear: Number, endYear: Number, grade: String,
});
const experienceSchema = new mongoose.Schema({
  company: String, role: String, startDate: String, endDate: String,
  current: { type: Boolean, default: false }, description: String,
});

const portfolioSchema = new mongoose.Schema({
  user:         { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  // meta
  title:        { type: String, default: '' },
  slug:         { type: String, unique: true, sparse: true },
  template:     { type: String, default: 'neon' },
  accentColor:  { type: String, default: '#c7ff00' },
  fontPair:     { type: String, default: 'bebas-outfit' },
  // content
  tagline:      String,
  bio:          String,
  location:     String,
  email:        String,
  phone:        String,
  website:      String,
  github:       String,
  linkedin:     String,
  twitter:      String,
  instagram:    String,           // ← NEW
  resumeUrl:    String,
  portfolioUrl: String,           // ← NEW  (downloadable PDF)
  profileImage: String,
  // arrays
  skills:       [skillSchema],
  projects:     [projectSchema],
  education:    [educationSchema],
  experience:   [experienceSchema],
  // section visibility
  sections: {
    about:      { type: Boolean, default: true },
    skills:     { type: Boolean, default: true },
    projects:   { type: Boolean, default: true },
    education:  { type: Boolean, default: true },
    experience: { type: Boolean, default: true },
    contact:    { type: Boolean, default: true },
  },
  published: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Portfolio', portfolioSchema);
