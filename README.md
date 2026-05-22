# 🧮 VisualMath — K-10 Interactive Math Learning Platform

> Transform passive video learning into a synchronized, interactive mathematical experience.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js (React), Tailwind CSS v4, Framer Motion |
| **UI Components** | shadcn/ui |
| **State Management** | Zustand |
| **Math Rendering** | MathJax, JSXGraph |
| **Backend** | Node.js, Express, TypeScript |
| **Database** | MongoDB (Mongoose) |
| **AI** | Google Gemini API |

## Getting Started

### Prerequisites

- Node.js 18+
- npm
- MongoDB (optional — app runs with in-memory fallback)

### Frontend

```bash
cd frontend
npm install
npm run dev
# → http://localhost:3000
```

### Backend

```bash
cd backend
npm install
cp .env.example .env  # Edit with your config
npm run dev
# → http://localhost:5000
```

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/health` | Health check |
| `POST` | `/api/ai/hint` | Get AI-powered math hint |
| `POST` | `/api/users` | Create/get user |
| `PATCH` | `/api/users/:username/xp` | Add XP to user |
| `POST` | `/api/users/:username/progress` | Record formula progress |
| `GET` | `/api/leaderboard` | Get top 10 users |

## Project Structure

```
visualmath/
├── frontend/          # Next.js App (port 3000)
│   └── src/
│       ├── app/       # Pages (App Router)
│       ├── components/# Modular UI components
│       ├── hooks/     # Custom React hooks
│       ├── lib/       # Utils, API client, formula data
│       └── store/     # Zustand global state
│
├── backend/           # Express API (port 5000)
│   └── src/
│       ├── config/    # DB connection
│       ├── controllers/
│       ├── middleware/
│       ├── models/    # Mongoose schemas
│       ├── routes/
│       └── services/  # External API wrappers
│
└── README.md
```

## Curriculum (10 Formulas)

| # | Formula | Category | Difficulty |
|---|---------|----------|------------|
| 1 | Quadratic Formula | Algebra | ⭐⭐⭐ |
| 2 | Linear Equations (y=mx+c) | Algebra | ⭐ |
| 3 | Pythagorean Theorem | Geometry | ⭐⭐ |
| 4 | Area of a Circle | Geometry | ⭐ |
| 5 | Surface Area of Cylinder | Geometry | ⭐⭐⭐ |
| 6 | Sine Rule | Trigonometry | ⭐⭐⭐⭐ |
| 7 | Cosine Rule | Trigonometry | ⭐⭐⭐⭐ |
| 8 | SOH CAH TOA | Trigonometry | ⭐⭐ |
| 9 | Mean/Median/Mode | Statistics | ⭐ |
| 10 | Speed-Distance-Time | Physics | ⭐ |

## Development Phases

- [x] **Phase 1**: Scaffolding — Next.js, Tailwind dark/neon theme, Express backend
- [ ] **Phase 2**: UI & Animations — Landing page, formula grid, Framer Motion
- [ ] **Phase 3**: Core Logic — Synced video player, JSXGraph widgets, challenges
- [ ] **Phase 4**: Gamification & AI — XP, leaderboard, Gemini API integration

## License

MIT
