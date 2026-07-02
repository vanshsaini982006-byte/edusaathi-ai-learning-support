import { BookOpen, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { labels } from '../data/translations';

const navItems = [
  { id: 'dashboard', key: 'dashboard' },
  { id: 'doubt-solver', key: 'askDoubt' },
  { id: 'notes', key: 'notes' },
  { id: 'quiz', key: 'quiz' },
  { id: 'career', key: 'career' },
  { id: 'impact', key: 'impact' },
  { id: 'about', key: 'about' }
];

export default function Navbar({ language, setLanguage }) {
  const [open, setOpen] = useState(false);
  const t = labels[language];

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/50 bg-white/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6">
        <button onClick={() => scrollToSection('home')} className="flex items-center gap-2 text-left">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-soft">
            <BookOpen size={22} />
          </span>
          <span>
            <span className="block text-lg font-bold text-slate-900">EduSaathi</span>
            <span className="block text-xs text-slate-500">Built for Good</span>
          </span>
        </button>

        <div className="hidden items-center gap-2 lg:flex">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="rounded-full px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            >
              {t[item.key]}
            </button>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <select
            value={language}
            onChange={(event) => setLanguage(event.target.value)}
            className="rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 outline-none focus:border-blue-400"
            aria-label="Select language"
          >
            <option>English</option>
            <option>Hindi</option>
            <option>Hinglish</option>
          </select>
          <button
            onClick={() => scrollToSection('doubt-solver')}
            className="rounded-full bg-slate-900 px-4 py-2 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:shadow-lg"
          >
            Ask Doubt
          </button>
        </div>

        <button className="rounded-xl p-2 lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-slate-100 bg-white px-4 py-4 lg:hidden">
          <div className="grid gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="rounded-xl px-3 py-3 text-left text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                {t[item.key]}
              </button>
            ))}
            <select
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm font-semibold text-slate-700"
            >
              <option>English</option>
              <option>Hindi</option>
              <option>Hinglish</option>
            </select>
          </div>
        </div>
      )}
    </header>
  );
}
