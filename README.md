# DSA Progress Tracker

A full-stack web app to track DSA problem-solving progress (like Striver's A2Z Sheet).

## Tech Stack
- **Frontend**: React + Tailwind CSS
- **Backend**: Node.js + Express + MongoDB (Mongoose)
- **Auth**: JWT

## Folder Structure
```
├── backend/     # API server
├── frontend/    # React app
├── README.md
└── TODO.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v18+)
- MongoDB (local: `mongod` or Atlas free tier)

### 1. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
```
**Edit `.env`:**
```
MONGO_URI=mongodb://localhost:27017/dsa_tracker
JWT_SECRET=your-very-long-random-secret-key-here
PORT=5000
```
```bash
npm run dev
```
✅ Server running at `http://localhost:5000`

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
✅ App running at `http://localhost:3000`

### Test the App
1. Signup/Login
2. View Dashboard
3. Go to Problems → Mark solved/add notes
4. See updated stats!

## Features ✅
- ✅ JWT Authentication
- ✅ Problem sheet with seed data
- ✅ Progress tracking (pending/completed/revision)
- ✅ Notes per problem
- ✅ Dashboard with stats & topic progress
- ✅ Responsive Tailwind UI
- ✅ Vite + React frontend

## API Docs
```
POST /api/auth/register {name, email, password}
POST /api/auth/login {email, password}
GET /api/problems
GET /api/progress (auth)
POST /api/progress/:problemId {status, notes} (auth)
GET /api/progress/stats (auth)
```

## MongoDB Schema
- Users, Problems, Progress

Production ready! Deploy backend to Render/Vercel, frontend to Netlify/Vercel.

Built with ❤️ by BLACKBOXAI

### Environment Variables (.env in backend)
```
MONGO_URI=mongodb://localhost:27017/dsa_tracker
JWT_SECRET=your_super_secret_key_here
PORT=5000
```

## Features
1. User Auth (Signup/Login)
2. Problem Sheet (Arrays, Strings, etc.)
3. Mark Solved/Pending/Revision + Notes
4. Dashboard with stats & progress
5. Responsive UI

## API Endpoints
- POST /api/auth/register
- POST /api/auth/login  
- GET /api/problems
- GET/POST /api/progress (auth required)

## Seeding Problems
Run backend, problems auto-seeded on first GET /api/problems.

Built with ❤️ by BLACKBOXAI
