# 🎓 EduAI — AI-Powered Educational Content Platform

An AI-driven EdTech platform for Indian schools (CBSE, ICSE, State Boards), Classes 1–12, with multilingual support, gamification, and quiz generation — built with React, Node.js, MongoDB, and OpenAI GPT-4.

---

## ✨ Features

- **AI Lesson Generation** — GPT-4 generates curriculum-aligned explanations, key points, examples, practice questions, and summaries
- **AI Quiz Engine** — Auto-generates MCQ quizzes with answer explanations; real-time scoring
- **8 Indian Languages** — Hindi, Tamil, Telugu, Kannada, Marathi, Bengali, Gujarati, English
- **Gamification** — XP points, levels, daily streaks, achievements/badges, weekly leaderboard
- **Multi-Board Support** — CBSE, ICSE, State Boards, IB, IGCSE (Classes 1–12)
- **Role-Based Access** — Student, Teacher, Admin
- **Dark/Light Mode** — Glassmorphism UI with Tailwind CSS
- **Progress Analytics** — Subject-wise charts, activity feed, weekly reports
- **Export to PDF** — Download any lesson as a PDF

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, TailwindCSS, Framer Motion, Recharts |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| AI | OpenAI GPT-4 Turbo (JSON mode) |
| Auth | JWT (access + refresh tokens), bcryptjs |
| Hosting | Vercel (frontend) + Render (backend) + MongoDB Atlas |

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- OpenAI API key

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/eduai.git
cd eduai
```

### 2. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your values (see Environment Variables below)
npm run dev
```

### 3. Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
# Edit .env — set VITE_API_URL=http://localhost:5000/api
npm run dev
```

Open http://localhost:5173 in your browser.

---

## 🔧 Environment Variables

### Backend (`backend/.env`)

```env
PORT=5000
NODE_ENV=development

# MongoDB
MONGODB_URI=mongodb://localhost:27017/eduai
# or MongoDB Atlas:
# MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/eduai

# JWT
JWT_SECRET=your-super-secret-jwt-key-min-32-chars
JWT_EXPIRES_IN=7d
JWT_REFRESH_SECRET=your-refresh-token-secret
JWT_REFRESH_EXPIRES_IN=30d

# OpenAI
OPENAI_API_KEY=sk-...your-openai-key...

# CORS
CLIENT_URL=http://localhost:5173
```

### Frontend (`frontend/.env`)

```env
VITE_API_URL=http://localhost:5000/api
```

---

## 📁 Project Structure

```
eduai/
├── backend/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js     # Register, login, refresh token
│   │   ├── contentController.js  # AI lesson generation
│   │   ├── quizController.js     # AI quiz generation + scoring
│   │   ├── userController.js     # Profile, dashboard, leaderboard
│   │   └── adminController.js    # Admin analytics, seed data
│   ├── middleware/
│   │   ├── auth.js               # JWT verification
│   │   ├── roleCheck.js          # Role-based access control
│   │   ├── rateLimiter.js        # Rate limiting (auth, AI, global)
│   │   ├── errorHandler.js       # Global error handler
│   │   └── validate.js           # Request validation helpers
│   ├── models/
│   │   ├── User.js               # User + gamification schema
│   │   ├── Lesson.js             # AI-generated lesson schema
│   │   ├── Quiz.js               # Quiz + questions schema
│   │   ├── Progress.js           # Per-user progress tracking
│   │   └── Achievement.js        # Badge/achievement definitions
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── contentRoutes.js
│   │   ├── quizRoutes.js
│   │   ├── userRoutes.js
│   │   └── adminRoutes.js
│   ├── services/
│   │   ├── aiService.js          # OpenAI API wrapper
│   │   └── gamificationService.js # XP, achievements, streaks
│   ├── utils/
│   │   ├── promptTemplates.js    # AI prompt engineering
│   │   └── logger.js             # Winston logger
│   ├── server.js                 # Express app entry point
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── common/           # Navbar, Sidebar, Layout, Spinners
    │   │   ├── dashboard/        # StatsCard, StreakCounter, Charts
    │   │   ├── generator/        # GeneratorForm, ContentDisplay
    │   │   ├── quiz/             # QuizCard, QuizTimer, QuizResults
    │   │   ├── gamification/     # XPBar, Leaderboard, Achievements
    │   │   └── landing/          # Hero, Features, AIDemo, Testimonials
    │   ├── context/
    │   │   ├── AuthContext.jsx   # Global auth state
    │   │   └── ThemeContext.jsx  # Dark/light mode
    │   ├── pages/                # All route-level page components
    │   ├── services/             # Axios API service layer
    │   └── utils/                # Constants, helpers
    ├── tailwind.config.js
    ├── vite.config.js
    └── package.json
```

---

## 🎮 Gamification System

| Action | XP Reward |
|--------|-----------|
| Complete a lesson | +50 XP |
| Complete a quiz | +30 XP |
| Perfect quiz score (100%) | +100 XP |
| Daily login streak | +20 XP |
| Weekly streak (7 days) | +150 XP |
| First lesson | Achievement unlocked |

**Levels**: Every 500 XP = 1 level up  
**Streaks**: Reset if you miss a day

---

## 🌐 API Endpoints

### Auth
```
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/me
POST   /api/auth/refresh
POST   /api/auth/logout
```

### Content (AI)
```
POST   /api/content/generate         # Generate lesson
GET    /api/content/lessons          # List lessons (with filters)
GET    /api/content/lessons/:id      # Get lesson by ID
GET    /api/content/my-lessons       # My generated lessons
POST   /api/content/study-notes      # Generate study notes
GET    /api/content/recommendations  # AI recommendations
POST   /api/content/lesson-plan      # Generate lesson plan
POST   /api/content/chat             # Chat tutor
POST   /api/content/bookmark/:id     # Bookmark a lesson
```

### Quizzes
```
POST   /api/quizzes/generate         # Generate quiz
GET    /api/quizzes                  # List quizzes
GET    /api/quizzes/:id              # Get quiz by ID
POST   /api/quizzes/:id/submit       # Submit quiz answers
GET    /api/quizzes/history          # Quiz history
```

### Users
```
GET    /api/users/profile
PUT    /api/users/profile
GET    /api/users/dashboard
GET    /api/users/leaderboard
GET    /api/users/achievements
```

### Admin
```
GET    /api/admin/analytics
GET    /api/admin/users
GET    /api/admin/content-stats
POST   /api/admin/seed-achievements
```

---

## 🚢 Deployment

### Frontend → Vercel
1. Push code to GitHub
2. Import project in Vercel
3. Set `VITE_API_URL` environment variable to your backend URL
4. Deploy

### Backend → Render
1. Create new Web Service on Render
2. Connect GitHub repo, set root to `backend/`
3. Build command: `npm install`
4. Start command: `node server.js`
5. Add all environment variables from `backend/.env`

### Database → MongoDB Atlas
1. Create free cluster at mongodb.com/atlas
2. Create database user and get connection string
3. Set `MONGODB_URI` in your backend environment variables
4. Whitelist all IPs: `0.0.0.0/0`

---

## 🔒 Security Features

- JWT auth with refresh token rotation
- bcrypt password hashing (salt rounds: 12)
- Rate limiting: 100 req/15min global, 5 req/15min auth, 10 req/hr AI
- Helmet.js security headers
- CORS whitelist
- Input validation and sanitization
- Role-based access control (student/teacher/admin)

---

## 📦 Running in Production

```bash
# Backend
cd backend
NODE_ENV=production node server.js

# Frontend
cd frontend
npm run build
# Serve the dist/ folder via Vercel, Netlify, or nginx
```

---

## 📄 License

MIT License — Free to use for educational purposes.

---

**Made with ❤️ for Indian students · CBSE · ICSE · State Boards · Classes 1–12**
#   E d u - a i  
 