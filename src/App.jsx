import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import DoubtSolver from './pages/DoubtSolver';
import Notes from './pages/Notes';
import Quiz from './pages/Quiz';
import CareerGuide from './pages/CareerGuide';
import Impact from './pages/Impact';
import About from './pages/About';
import { loadFromStorage, saveToStorage } from './utils/storage';
import { getDoubtHistory } from './utils/api';

export default function App() {
  const [language, setLanguage] = useState(loadFromStorage('edusaathi_language', 'English'));
  const [doubtHistory, setDoubtHistory] = useState(loadFromStorage('edusaathi_doubt_history', []));
  const [savedNotes, setSavedNotes] = useState(loadFromStorage('edusaathi_saved_notes', []));
  const [quizScores, setQuizScores] = useState(loadFromStorage('edusaathi_quiz_scores', {}));

  useEffect(() => {
    let ignore = false;

    getDoubtHistory()
      .then((serverHistory) => {
        if (!ignore && Array.isArray(serverHistory) && serverHistory.length > 0) {
          setDoubtHistory(serverHistory);
        }
      })
      .catch(() => {
        // Backend is optional in demo mode. LocalStorage fallback will keep working.
      });

    return () => {
      ignore = true;
    };
  }, []);

  useEffect(() => saveToStorage('edusaathi_language', language), [language]);
  useEffect(() => saveToStorage('edusaathi_doubt_history', doubtHistory), [doubtHistory]);
  useEffect(() => saveToStorage('edusaathi_saved_notes', savedNotes), [savedNotes]);
  useEffect(() => saveToStorage('edusaathi_quiz_scores', quizScores), [quizScores]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 text-slate-900">
      <Navbar language={language} setLanguage={setLanguage} />
      <main>
        <LandingPage language={language} />
        <Dashboard doubtHistory={doubtHistory} savedNotes={savedNotes} quizScores={quizScores} />
        <DoubtSolver doubtHistory={doubtHistory} setDoubtHistory={setDoubtHistory} />
        <Notes savedNotes={savedNotes} setSavedNotes={setSavedNotes} />
        <Quiz quizScores={quizScores} setQuizScores={setQuizScores} />
        <CareerGuide />
        <Impact />
        <About />
      </main>
      <Footer />
    </div>
  );
}
