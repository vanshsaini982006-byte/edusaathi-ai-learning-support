import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

import { notes } from '../src/data/notes.js';
import { quizzes } from '../src/data/quizzes.js';
import { careers } from '../src/data/careers.js';
import { addItem, readDB, writeDB } from './utils/fileDb.js';
import { createMockAIResponse } from './utils/mockAI.js';
import { generateGeminiAnswer } from './utils/gemini.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: process.env.CLIENT_ORIGIN || true,
  credentials: true
}));
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (req, res) => {
  res.json({
    ok: true,
    message: 'EduSaathi backend is running',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/notes', (req, res) => {
  const { subject, q } = req.query;
  let result = notes;

  if (subject && subject !== 'All') {
    result = result.filter((note) => note.subject === subject);
  }

  if (q) {
    const query = String(q).toLowerCase();
    result = result.filter((note) =>
      `${note.title} ${note.subject} ${note.summary} ${note.content}`.toLowerCase().includes(query)
    );
  }

  res.json({ data: result });
});

app.get('/api/quizzes', (req, res) => {
  const { subject } = req.query;
  const result = subject ? quizzes.filter((quiz) => quiz.subject === subject) : quizzes;
  res.json({ data: result });
});

app.get('/api/careers', (req, res) => {
  res.json({ data: careers });
});

app.get('/api/doubts', (req, res) => {
  const db = readDB();
  res.json({ data: db.doubts || [] });
});

app.post('/api/doubts', (req, res) => {
  const { question, subject, language, answer } = req.body || {};

  if (!question || !answer) {
    return res.status(400).json({ error: 'question and answer are required' });
  }

  const saved = addItem('doubts', {
    id: Date.now(),
    question,
    subject: subject || 'General Knowledge',
    language: language || 'Hinglish',
    answer,
    createdAt: new Date().toLocaleString()
  });

  res.status(201).json({ data: saved });
});

app.delete('/api/doubts', (req, res) => {
  const db = readDB();
  db.doubts = [];
  writeDB(db);
  res.json({ message: 'Doubt history cleared' });
});

app.get('/api/quiz-scores', (req, res) => {
  const db = readDB();
  res.json({ data: db.quizScores || [] });
});

app.post('/api/quiz-scores', (req, res) => {
  const { subject, score, total } = req.body || {};

  if (!subject || typeof score !== 'number' || typeof total !== 'number') {
    return res.status(400).json({ error: 'subject, score and total are required' });
  }

  const saved = addItem('quizScores', {
    id: Date.now(),
    subject,
    score,
    total,
    completedAt: new Date().toLocaleString()
  });

  res.status(201).json({ data: saved });
});

app.post('/api/profile', (req, res) => {
  const { name, classLevel, goal, language } = req.body || {};
  const saved = addItem('profiles', {
    id: Date.now(),
    name: name || 'Student',
    classLevel: classLevel || 'Not selected',
    goal: goal || 'Learn better',
    language: language || 'Hinglish',
    createdAt: new Date().toLocaleString()
  });

  res.status(201).json({ data: saved });
});

app.post('/api/ai/doubt-solver', async (req, res) => {
  const { question, subject = 'General Knowledge', language = 'Hinglish' } = req.body || {};

  if (!question || !String(question).trim()) {
    return res.status(400).json({ error: 'Please type your doubt first.' });
  }

  try {
    const geminiAnswer = await generateGeminiAnswer({ question, subject, language });
    if (geminiAnswer) {
      return res.json({ answer: geminiAnswer, source: 'gemini' });
    }
  } catch (error) {
    console.warn('Gemini failed, using mock AI:', error.message);
  }

  const mockAnswer = createMockAIResponse({ question, subject, language });
  res.json({ answer: mockAnswer, source: 'mock' });
});

// Production support: serve frontend build from /dist if available.
const distPath = path.join(__dirname, '..', 'dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get('*', (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`EduSaathi backend running on http://localhost:${PORT}`);
});
