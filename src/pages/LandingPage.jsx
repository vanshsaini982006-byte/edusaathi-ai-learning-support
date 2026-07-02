import { ArrowRight, Brain, GraduationCap, Languages, Sparkles } from 'lucide-react';
import { labels } from '../data/translations';

export default function LandingPage({ language }) {
  const t = labels[language];
  const scrollToSection = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="relative overflow-hidden px-4 py-16 md:px-6 md:py-24">
      <div className="absolute left-10 top-20 h-64 w-64 rounded-full bg-blue-300/30 blur-3xl" />
      <div className="absolute bottom-10 right-10 h-72 w-72 rounded-full bg-purple-300/30 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/70 px-4 py-2 text-sm font-bold text-blue-700 shadow-sm">
            <Sparkles size={16} /> VIDYA Theme • Learning Access
          </div>
          <h1 className="text-4xl font-black leading-tight tracking-tight text-slate-950 md:text-6xl">
            EduSaathi: AI Learning Support for First-Generation Learners
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            A simple AI-powered platform that helps students ask doubts, understand topics in easy language, practice quizzes, read notes, and explore career paths in English, Hindi, and Hinglish.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={() => scrollToSection('dashboard')}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-3 font-bold text-white transition hover:-translate-y-1 hover:shadow-xl"
            >
              {t.startLearning} <ArrowRight size={18} />
            </button>
            <button
              onClick={() => scrollToSection('doubt-solver')}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 font-bold text-slate-800 transition hover:-translate-y-1 hover:shadow-lg"
            >
              {t.askDoubt}
            </button>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              ['Problem', 'No guidance at home'],
              ['Solution', 'AI + notes + quiz'],
              ['Impact', 'Better learning access']
            ].map(([title, text]) => (
              <div key={title} className="rounded-2xl border border-white/70 bg-white/70 p-4 shadow-sm backdrop-blur">
                <p className="text-sm font-black text-slate-900">{title}</p>
                <p className="mt-1 text-sm text-slate-500">{text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/70 bg-white/80 p-5 shadow-soft backdrop-blur">
          <div className="rounded-[1.5rem] bg-gradient-to-br from-blue-600 to-purple-600 p-6 text-white">
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold">Student Mode</span>
              <Languages size={22} />
            </div>
            <h3 className="mt-8 text-2xl font-black">Ask any doubt in simple language</h3>
            <p className="mt-3 text-blue-50">“Explain linear equations in Hinglish with example.”</p>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-blue-50 p-5">
              <Brain className="text-blue-600" />
              <p className="mt-4 font-black text-slate-900">AI Doubt Solver</p>
              <p className="mt-1 text-sm text-slate-600">Step-by-step answers</p>
            </div>
            <div className="rounded-3xl bg-purple-50 p-5">
              <GraduationCap className="text-purple-600" />
              <p className="mt-4 font-black text-slate-900">Career Roadmaps</p>
              <p className="mt-1 text-sm text-slate-600">Beginner friendly paths</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
