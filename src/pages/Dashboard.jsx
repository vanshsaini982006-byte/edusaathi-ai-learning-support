import { BookMarked, Brain, CheckCircle2, Trophy } from 'lucide-react';
import StatCard from '../components/StatCard';
import SectionHeader from '../components/SectionHeader';

export default function Dashboard({ doubtHistory, savedNotes, quizScores }) {
  const completedQuizzes = Object.keys(quizScores).length;
  const bestScore = Object.values(quizScores).reduce((best, item) => Math.max(best, item.score || 0), 0);

  const actions = [
    { id: 'doubt-solver', title: 'Ask Doubt', description: 'Get simple explanation from AI.' },
    { id: 'quiz', title: 'Take Quiz', description: 'Practice MCQs and check score.' },
    { id: 'notes', title: 'View Notes', description: 'Read short and clean notes.' },
    { id: 'career', title: 'Career Guide', description: 'Explore beginner roadmaps.' }
  ];

  const scrollToSection = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="dashboard" className="px-4 py-16 md:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Student Dashboard"
          title="Welcome to your learning space"
          description="Track your doubts, saved notes, quiz progress, and learning actions in one simple dashboard."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <StatCard icon={Brain} label="Doubts Solved" value={doubtHistory.length} help="Saved in your history" />
          <StatCard icon={BookMarked} label="Notes Saved" value={savedNotes.length} help="Bookmarked for revision" />
          <StatCard icon={CheckCircle2} label="Quizzes Done" value={completedQuizzes} help="Subject-wise attempts" />
          <StatCard icon={Trophy} label="Best Score" value={bestScore} help="Highest quiz score" />
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {actions.map((action) => (
            <button
              key={action.id}
              onClick={() => scrollToSection(action.id)}
              className="rounded-3xl border border-slate-100 bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-soft"
            >
              <p className="text-lg font-black text-slate-900">{action.title}</p>
              <p className="mt-2 text-sm leading-6 text-slate-500">{action.description}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
