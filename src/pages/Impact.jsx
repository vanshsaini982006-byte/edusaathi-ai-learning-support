import { Globe2, HandHeart, Languages, Lightbulb, UsersRound, WifiOff } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';

const impacts = [
  {
    icon: UsersRound,
    title: 'First-Generation Learners',
    text: 'Students who do not get academic help at home can learn step by step with simple explanations.'
  },
  {
    icon: Globe2,
    title: 'Rural Students',
    text: 'Clean notes, quizzes, and career guidance make learning support more accessible.'
  },
  {
    icon: HandHeart,
    title: 'No Tuition Support',
    text: 'Students can ask doubts anytime and revise with short notes without paid tuition.'
  },
  {
    icon: Languages,
    title: 'Local Language Support',
    text: 'Hindi and Hinglish options help students understand difficult topics comfortably.'
  },
  {
    icon: Lightbulb,
    title: 'Career Awareness',
    text: 'Clear beginner roadmaps help students understand what to learn after school or college.'
  },
  {
    icon: WifiOff,
    title: 'Future Offline Scope',
    text: 'The platform can later support offline packs for low-connectivity areas.'
  }
];

export default function Impact() {
  return (
    <section id="impact" className="px-4 py-16 md:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Social Impact"
          title="How EduSaathi creates learning access"
          description="The project focuses on clarity, confidence, and low-cost support for learners who need guidance the most."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {impacts.map((impact) => (
            <article key={impact.title} className="rounded-3xl border border-white/70 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 text-blue-600">
                <impact.icon size={22} />
              </span>
              <h3 className="mt-5 text-xl font-black text-slate-950">{impact.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{impact.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 grid gap-5 rounded-[2rem] bg-slate-950 p-6 text-white md:grid-cols-4">
          {[
            ['Better doubt clarity', 'Step-by-step help'],
            ['Self-paced learning', 'Learn anytime'],
            ['Local language support', 'Hindi + Hinglish'],
            ['Career awareness', 'Roadmaps + skills']
          ].map(([metric, detail]) => (
            <div key={metric} className="rounded-3xl bg-white/10 p-5">
              <p className="text-2xl font-black">{metric}</p>
              <p className="mt-2 text-sm text-slate-300">{detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
