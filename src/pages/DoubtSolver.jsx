import { Brain, History, Loader2, SendHorizonal } from 'lucide-react';
import { useState } from 'react';
import SectionHeader from '../components/SectionHeader';
import { generateAnswerFromBackend, saveDoubtToBackend } from '../utils/api';

const subjects = ['Mathematics', 'Science', 'English', 'Computer Science', 'General Knowledge'];
const languages = ['English', 'Hindi', 'Hinglish'];

export default function DoubtSolver({ doubtHistory, setDoubtHistory }) {
  const [question, setQuestion] = useState('');
  const [subject, setSubject] = useState('Mathematics');
  const [language, setLanguage] = useState('Hinglish');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!question.trim()) return;
    setLoading(true);
    let response = '';

try {
  response = await generateAnswerFromBackend({ question, subject, language });
} catch (error) {
  response = `Backend connection failed. Please try again.\n\nError: ${error.message}`;
}

setAnswer(response);
    setAnswer(response);

    const newDoubt = {
      id: Date.now(),
      question,
      subject,
      language,
      answer: response,
      createdAt: new Date().toLocaleString()
    };

    setDoubtHistory([newDoubt, ...doubtHistory]);
    saveDoubtToBackend(newDoubt).catch(() => {
      // Backend is optional in demo mode. LocalStorage fallback will keep working.
    });
    setLoading(false);
  }

  return (
    <section id="doubt-solver" className="px-4 py-16 md:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="AI Doubt Solver"
          title="Ask any academic doubt"
          description="Choose a subject and language. EduSaathi gives a simple explanation, example, key points, and practice question."
        />

        <div className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
          <div className="rounded-[2rem] border border-white/70 bg-white p-6 shadow-soft">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-4 md:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-bold text-slate-700">Subject</span>
                  <select
                    value={subject}
                    onChange={(event) => setSubject(event.target.value)}
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-blue-400"
                  >
                    {subjects.map((item) => <option key={item}>{item}</option>)}
                  </select>
                </label>
                <label className="block">
                  <span className="text-sm font-bold text-slate-700">Explanation Language</span>
                  <select
                    value={language}
                    onChange={(event) => setLanguage(event.target.value)}
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-blue-400"
                  >
                    {languages.map((item) => <option key={item}>{item}</option>)}
                  </select>
                </label>
              </div>

              <label className="block">
                <span className="text-sm font-bold text-slate-700">Your Doubt</span>
                <textarea
                  value={question}
                  onChange={(event) => setQuestion(event.target.value)}
                  placeholder="Example: Explain linear equations in Hinglish with example"
                  rows="6"
                  className="mt-2 w-full resize-none rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 outline-none focus:border-blue-400"
                />
              </label>

              <button
                type="submit"
                disabled={loading || !question.trim()}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-4 font-black text-white transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? <Loader2 className="animate-spin" size={18} /> : <SendHorizonal size={18} />}
                {loading ? 'Generating Answer...' : 'Generate Simple Answer'}
              </button>
            </form>

            {answer && (
              <div className="mt-6 rounded-3xl border border-blue-100 bg-blue-50/70 p-5">
                <div className="mb-3 flex items-center gap-2 font-black text-blue-800">
                  <Brain size={20} /> EduSaathi Answer
                </div>
                <pre className="whitespace-pre-wrap font-sans text-sm leading-7 text-slate-700">{answer}</pre>
              </div>
            )}
          </div>

          <div className="rounded-[2rem] border border-white/70 bg-white p-6 shadow-soft">
            <div className="mb-4 flex items-center gap-2">
              <History className="text-purple-600" />
              <h3 className="text-xl font-black text-slate-900">Doubt History</h3>
            </div>
            <div className="max-h-[560px] space-y-3 overflow-y-auto pr-2">
              {doubtHistory.length === 0 ? (
                <p className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-500">No doubts asked yet. Your history will appear here.</p>
              ) : (
                doubtHistory.slice(0, 8).map((item) => (
                  <article key={item.id} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                    <p className="text-xs font-bold uppercase text-blue-600">{item.subject} • {item.language}</p>
                    <p className="mt-2 font-bold text-slate-800">{item.question}</p>
                    <p className="mt-2 text-xs text-slate-400">{item.createdAt}</p>
                  </article>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
