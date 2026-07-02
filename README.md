# EduSaathi: AI Learning Support for First-Generation Learners

EduSaathi is a hackathon-ready full-stack web project for the **VIDYA** theme. It helps first-generation learners and underserved students with simple doubt solving, short notes, quizzes, progress tracking, and beginner-friendly career guidance.

## Problem Statement

Many first-generation learners do not get regular academic guidance at home. They may struggle with doubts, language barriers, lack of notes, lack of career direction, and limited access to paid tuition.

## Solution

EduSaathi provides an AI-powered learning support platform where students can ask academic doubts in English, Hindi, or Hinglish, read simple notes, practice quizzes, and explore career roadmaps.

## Features

- Modern React + Tailwind frontend
- Express.js backend API
- AI Doubt Solver with backend mock AI mode
- Optional Gemini API support from backend
- Notes API and notes section
- Quiz API and quiz score saving
- Career guide API
- Doubt history saved in backend JSON file
- LocalStorage fallback if backend is offline
- Responsive design for mobile and desktop

## Tech Stack

**Frontend:** React.js, Vite, Tailwind CSS, Lucide React  
**Backend:** Node.js, Express.js, CORS, dotenv  
**Storage:** JSON file database + LocalStorage fallback  
**AI:** Mock AI by default, optional Gemini API using backend environment variable

## Folder Structure

```text
edusaathi-ai-learning-support/
  server/
    index.js
    data/db.json
    utils/fileDb.js
    utils/gemini.js
    utils/mockAI.js
  src/
    components/
    data/
    pages/
    utils/api.js
    utils/ai.js
    App.jsx
    main.jsx
  package.json
  vite.config.js
  README.md
  .env.example
```

## How to Run Locally

Install dependencies:

```bash
npm install
```

Run frontend + backend together:

```bash
npm run dev:full
```

Then open:

```text
Frontend: http://localhost:5173
Backend:  http://localhost:5000/api/health
```

Or run separately in two terminals:

```bash
npm run dev:backend
```

```bash
npm run dev
```

## Backend API Endpoints

```text
GET    /api/health
GET    /api/notes
GET    /api/quizzes
GET    /api/careers
GET    /api/doubts
POST   /api/doubts
DELETE /api/doubts
GET    /api/quiz-scores
POST   /api/quiz-scores
POST   /api/profile
POST   /api/ai/doubt-solver
```

## Gemini API Setup Optional

The project works without Gemini using mock AI mode.

To use Gemini:

1. Create `.env` file in the project root.
2. Copy values from `.env.example`.
3. Add your backend Gemini key:

```env
GEMINI_API_KEY=your_real_key_here
PORT=5000
CLIENT_ORIGIN=http://localhost:5173
VITE_API_BASE_URL=http://localhost:5000
```

Important: Gemini key is used in the backend only. Do not put private API keys directly in frontend code.

## Deployment Notes

### Frontend only demo

You can deploy the frontend on Vercel/Netlify. The app still works because LocalStorage and frontend mock mode are included.

### Full-stack deployment

Deploy the backend on Render/Railway/any Node hosting platform. Add these environment variables:

```env
PORT=5000
CLIENT_ORIGIN=your_frontend_url
GEMINI_API_KEY=optional_key
```

Then set frontend environment variable:

```env
VITE_API_BASE_URL=your_backend_url
```

## Hackathon Description

EduSaathi is an AI-powered learning support platform designed for first-generation learners and students from underserved communities. It helps students understand topics in simple language, ask doubts, practice quizzes, access notes, and get career guidance in Hindi and English. The platform improves educational access, reduces learning gaps, and supports students who do not have strong academic support at home.
