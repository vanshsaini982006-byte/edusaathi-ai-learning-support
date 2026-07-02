import { Code2, Layers3, Rocket, ShieldCheck } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';

export default function About() {
  const features = [
    'AI doubt solving in simple language',
    'Short subject-wise notes',
    'MCQ quizzes with explanations',
    'Career roadmaps for beginners',
    'LocalStorage-based progress saving',
    'Responsive hackathon-ready UI'
  ];

  const stack = ['React.js', 'Vite', 'Tailwind CSS', 'Lucide Icons', 'LocalStorage', 'Optional Gemini API'];

  return (
    <section id="about" className="px-4 py-16 md:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="About Project"
          title="Built for VIDYA theme"
          description="EduSaathi is designed as a practical learning support product for students from underserved communities."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-[2rem] border border-white/70 bg-white p-6 shadow-soft">
            <div className="mb-5 flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 text-blue-600"><Layers3 /></span>
              <h3 className="text-2xl font-black text-slate-950">Problem & Solution</h3>
            </div>
            <p className="leading-7 text-slate-600">
              Many students are first-generation learners, meaning their family may not be able to guide them academically. EduSaathi reduces this learning gap through simple AI explanations, notes, quizzes, and career guidance.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-rose-50 p-5">
                <p className="font-black text-rose-700">Problem</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">Doubts, lack of guidance, language barriers, and low career awareness.</p>
              </div>
              <div className="rounded-3xl bg-green-50 p-5">
                <p className="font-black text-green-700">Solution</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">AI-powered doubt support, notes, quiz practice, and roadmaps.</p>
              </div>
            </div>
          </article>

          <article className="rounded-[2rem] border border-white/70 bg-white p-6 shadow-soft">
            <div className="mb-5 flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-purple-50 text-purple-600"><ShieldCheck /></span>
              <h3 className="text-2xl font-black text-slate-950">Features</h3>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {features.map((feature) => (
                <div key={feature} className="rounded-2xl bg-slate-50 p-4 text-sm font-bold text-slate-700">{feature}</div>
              ))}
            </div>
          </article>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <article className="rounded-[2rem] border border-white/70 bg-white p-6 shadow-soft">
            <div className="mb-5 flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 text-blue-600"><Code2 /></span>
              <h3 className="text-2xl font-black text-slate-950">Technology Stack</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {stack.map((item) => (
                <span key={item} className="rounded-full bg-slate-100 px-4 py-2 text-sm font-black text-slate-700">{item}</span>
              ))}
            </div>
          </article>

          <article className="rounded-[2rem] border border-white/70 bg-white p-6 shadow-soft">
            <div className="mb-5 flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-green-50 text-green-600"><Rocket /></span>
              <h3 className="text-2xl font-black text-slate-950">Future Scope</h3>
            </div>
            <ul className="space-y-3 text-sm font-semibold text-slate-600">
              <li>• Voice-based doubt solving for students with low typing comfort</li>
              <li>• Teacher dashboard and parent progress reports</li>
              <li>• Offline learning packs for low-internet areas</li>
              <li>• More Indian regional languages</li>
              <li>• Scholarship and government scheme guidance</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
