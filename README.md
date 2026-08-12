# PortForge ⚡

> A professional portfolio builder — modern UI, live preview, social links, file downloads, and one-click publish.

---

## Features

- **Live Portfolio Builder** — real-time preview as you type
- **Modern Hero Section** — prominent circular profile image with glow & float animation
- **Social Links** — GitHub, LinkedIn, Twitter, Instagram open in new tabs with tooltips
- **Resume & Portfolio Downloads** — dedicated download buttons with direct PDF delivery
- **Project Cards** — image, description, tech stack, GitHub + Live Demo links
- **Timeline Experience** — animated dot-and-line timeline layout
- **Section Navigation** — floating dot nav highlights active section while scrolling
- **Smooth Scrolling** — all anchor links scroll smoothly
- **Mobile Hamburger Menu** — fully responsive navbar for all screen sizes
- **3 Premium Templates** — Neon (lime), Slate (blue), Rose (pink) with custom accent colors
- **Static HTML Export** — download your portfolio as a self-contained ZIP
- **Email Click-to-Compose** — `mailto:` links pre-fill subject & body

---

## Project Structure

```
portforge/
├── client/                  # React 18 frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── shared/
│   │   │   │   ├── Navbar.js        # Responsive navbar + mobile menu
│   │   │   │   ├── Footer.js
│   │   │   │   └── Cursor.js
│   │   │   └── templates/
│   │   │       └── TemplateRenderer.js  # All portfolio templates
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Builder.js           # Portfolio builder (all tabs)
│   │   │   ├── Dashboard.js
│   │   │   ├── PublicPortfolio.js   # Live portfolio view + scroll nav
│   │   │   ├── Preview.js
│   │   │   ├── Templates.js
│   │   │   ├── Login.js
│   │   │   └── Register.js
│   │   ├── services/
│   │   │   └── api.js               # Axios API client
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   └── styles/
│   │       └── global.css           # Complete design system + template CSS
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── .env                         # Copy from .env.example
│   └── package.json
│
├── server/                  # Express + MongoDB backend
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── portfolioController.js   # All CRUD + uploads + ZIP export
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Portfolio.js             # Full schema incl. instagram, portfolioUrl
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── portfolioRoutes.js       # All REST endpoints
│   ├── utils/
│   │   └── generateToken.js
│   ├── uploads/                     # Stored images, PDFs (gitignored)
│   │   └── .gitkeep
│   ├── Dockerfile
│   ├── .env                         # Copy from .env.example
│   ├── server.js
│   └── package.json
│
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md
```

---

## Quick Start — Local Development

### Prerequisites
- Node.js ≥ 18
- MongoDB running locally (`mongod`) **or** MongoDB Atlas URI
- npm ≥ 9

### 1. Clone & install

```bash
git clone https://github.com/yourname/portforge.git
cd portforge

# Install server deps
cd server && npm install

# Install client deps
cd ../client && npm install
```

### 2. Configure environment

```bash
# Server
cp server/.env.example server/.env
# Edit server/.env and set MONGO_URI and JWT_SECRET

# Client
cp client/.env.example client/.env
# Edit client/.env if your API runs on a different port
```

### 3. Run

```bash
# Terminal 1 — backend
cd server && npm run dev

# Terminal 2 — frontend
cd client && npm start
```

Open http://localhost:3000

---

## Quick Start — Docker (recommended for production)

```bash
# Build and start all services (MongoDB + API + React)
docker compose up --build -d

# View logs
docker compose logs -f

# Stop
docker compose down
```

| Service  | URL                       |
|----------|---------------------------|
| Frontend | http://localhost:3000      |
| API      | http://localhost:5000      |
| MongoDB  | mongodb://localhost:27017  |

---

## API Reference

### Auth
| Method | Endpoint              | Body                        | Auth |
|--------|-----------------------|-----------------------------|------|
| POST   | /api/auth/register    | `{name, email, password}`   | —    |
| POST   | /api/auth/login       | `{email, password}`         | —    |
| GET    | /api/auth/me          | —                           | ✅   |

### Portfolio
| Method | Endpoint                        | Description               | Auth |
|--------|---------------------------------|---------------------------|------|
| GET    | /api/portfolio/me               | Get own portfolio         | ✅   |
| GET    | /api/portfolio/slug/:slug        | Get public portfolio      | —    |
| PUT    | /api/portfolio/update            | Update info / theme       | ✅   |
| PUT    | /api/portfolio/publish           | Toggle publish            | ✅   |
| POST   | /api/portfolio/skills            | Add skill                 | ✅   |
| DELETE | /api/portfolio/skills/:id        | Delete skill              | ✅   |
| POST   | /api/portfolio/projects          | Add project               | ✅   |
| DELETE | /api/portfolio/projects/:id      | Delete project            | ✅   |
| POST   | /api/portfolio/education         | Add education             | ✅   |
| DELETE | /api/portfolio/education/:id     | Delete education          | ✅   |
| POST   | /api/portfolio/experience        | Add experience            | ✅   |
| DELETE | /api/portfolio/experience/:id    | Delete experience         | ✅   |
| POST   | /api/portfolio/upload-image      | Upload profile photo      | ✅   |
| POST   | /api/portfolio/upload-resume     | Upload resume PDF         | ✅   |
| POST   | /api/portfolio/upload-portfolio  | Upload portfolio PDF      | ✅   |
| GET    | /api/portfolio/download-zip      | Export portfolio as ZIP   | ✅   |

---

## Environment Variables

### Server (`server/.env`)
| Variable    | Default                         | Description              |
|-------------|----------------------------------|--------------------------|
| PORT        | 5000                             | Express port             |
| MONGO_URI   | mongodb://localhost:27017/portforgedb | MongoDB connection   |
| JWT_SECRET  | *(required)*                     | JWT signing secret       |
| NODE_ENV    | development                      | Environment              |

### Client (`client/.env`)
| Variable             | Default                        | Description         |
|----------------------|-------------------------------|---------------------|
| REACT_APP_API_URL    | http://localhost:5000/api     | Backend API base    |
| REACT_APP_BASE_URL   | http://localhost:5000         | For static file URLs|

---

## UI Features Detail

### Hero Section
- Profile image: 240 × 240 px circular, prominent right-side placement
- Glow halo: accent-colored radial gradient behind image
- Rotating dashed ring + floating animation (pauses on hover)
- Dot grid decoration overlay

### Social Icons
- SVG icons for GitHub, LinkedIn, Twitter, Instagram
- Tooltip labels on hover
- Open in new tab with `target="_blank" rel="noopener noreferrer"`

### Download Buttons
- **Download Resume** — serves uploaded resume PDF directly
- **Download Portfolio** — serves uploaded portfolio PDF directly
- Both use the HTML `download` attribute for direct download

### Contact Section
- `mailto:email?subject=Portfolio%20Inquiry` — opens mail client pre-filled
- `tel:` links for phone numbers
- GitHub and LinkedIn open in new tab

### Scroll Navigation (Public Portfolio)
- Floating dot-nav on the right side appears after 400 px scroll
- Active dot highlights with accent glow as user scrolls through sections
- Clicking a dot smooth-scrolls to that section

---

## License

MIT — free to use and modify.
