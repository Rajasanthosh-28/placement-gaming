# 🎮 Place Gaming RIT - Gamified Placement Platform

A gamified placement training platform built with React + Node.js that turns placement preparation into an engaging gaming experience.

![Platform](https://img.shields.io/badge/Platform-Web-blue) ![React](https://img.shields.io/badge/Frontend-React%2019-61dafb) ![Node.js](https://img.shields.io/badge/Backend-Node.js-339933) ![TailwindCSS](https://img.shields.io/badge/Styling-TailwindCSS%204-38bdf8)

## ✨ Features

### 🎯 Game Modules
- **Quiz Arena** - MCQ battles across Technical, Aptitude & Programming categories
- **Speed Challenge** - Answer 10 rapid-fire questions in 60 seconds
- **Code Lab** - Solve coding challenges (Reverse String, FizzBuzz, Two Sum, etc.)
- **Puzzle Lab** - Logic & pattern recognition puzzles
- **Missions** - Complete tasks to earn XP and rewards

### 💼 Placement Features
- **Job Board** - Browse and apply to jobs from Google, Amazon, Microsoft, Meta, Netflix, OpenAI
- **Applications Tracker** - Track application status (Applied → Shortlisted → Hired)
- **Resume Upload** - PDF/DOC resume management
- **Leaderboard** - Global ranking system

### 🏆 Gamification
- XP & Leveling System (Rookie → Pro → Expert → Legend)
- Coins & Virtual Currency
- Badges & Achievements
- Daily Login Streaks
- Energy System

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/Rajasanthosh-28/placement-gaming.git
cd placement-gaming
```

2. **Setup Backend**
```bash
cd server
cp .env.example .env    # Edit .env with your settings
npm install
npm start
```
> The server runs on `http://localhost:5000` in **in-memory mode** (no MongoDB required!)

3. **Setup Frontend**
```bash
cd client
npm install
npm run dev
```
> The app opens at `http://localhost:5173`

### Demo Credentials
| Email | Password | Role |
|-------|----------|------|
| alex@example.com | password123 | User |
| sarah@example.com | password123 | User |
| admin@placement.com | password123 | Admin |

## 📁 Project Structure

```
placement-gaming/
├── client/                 # React Frontend (Vite + Tailwind)
│   ├── src/
│   │   ├── components/     # Navbar, Sidebar
│   │   ├── pages/          # All page components
│   │   ├── api.js          # API helper & auth
│   │   ├── App.jsx         # Main app with routing
│   │   └── index.css       # Global styles
│   ├── vite.config.js      # Vite config with API proxy
│   └── package.json
├── server/                 # Node.js Backend (Express)
│   ├── config/             # Database configuration
│   ├── middleware/          # Auth middleware
│   ├── models/             # Mongoose models
│   ├── routes/             # API route handlers
│   ├── server.js           # Main server with all API routes
│   └── package.json
└── README.md
```

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, React Router 7, Framer Motion |
| Styling | Tailwind CSS 4, Custom CSS |
| Backend | Node.js, Express 4 |
| Auth | JWT, bcryptjs |
| Database | MongoDB (optional) / In-Memory |
| Build Tool | Vite 8 |

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get current user |
| GET | `/api/jobs` | List all jobs |
| POST | `/api/apply/:jobId` | Apply for a job |
| GET | `/api/quiz` | Get quiz questions |
| POST | `/api/quiz/submit` | Submit quiz answers |
| GET | `/api/coding` | Get coding challenges |
| POST | `/api/coding/:id/submit` | Submit code solution |
| GET | `/api/speed` | Get speed challenge |
| GET | `/api/puzzles` | Get puzzles |
| GET | `/api/missions` | Get missions |
| GET | `/api/gamification/leaderboard` | Get leaderboard |

## 📄 License

This project is for educational purposes - RIT Placement Training Platform.
