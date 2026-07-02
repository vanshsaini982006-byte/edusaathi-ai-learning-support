import { BriefcaseBusiness, Check, ExternalLink } from 'lucide-react';
import { useEffect, useState } from 'react';
import SectionHeader from '../components/SectionHeader';
import { careers } from '../data/careers';
import { getCareersFromBackend } from '../utils/api';

export default function CareerGuide() {
  const [careerList, setCareerList] = useState(careers);
  const [selectedTitle, setSelectedTitle] = useState(careers[0].title);

  useEffect(() => {
    getCareersFromBackend()
      .then((backendCareers) => {
        if (Array.isArray(backendCareers) && backendCareers.length > 0) setCareerList(backendCareers);
      })
      .catch(() => {
        // Frontend sample career data remains available if backend is offline.
      });
  }, []);

  const selected = careerList.find((career) => career.title === selectedTitle) || careerList[0];

  return (
    <section id="career" className="px-4 py-16 md:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Career Guide"
          title="Beginner-friendly career roadmaps"
          description="First-generation learners often need clear career direction. EduSaathi shows what each career means and how to start."
        />

        <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
          <div className="rounded-[2rem] border border-white/70 bg-white p-4 shadow-soft">
            {careerList.map((career) => (
              <button
                key={career.title}
                onClick={() => setSelectedTitle(career.title)}
                className={`mb-2 flex w-full items-center gap-3 rounded-2xl px-4 py-4 text-left font-black transition ${
                  selectedTitle === career.title ? 'bg-blue-600 text-white' : 'bg-slate-50 text-slate-700 hover:bg-blue-50 hover:text-blue-700'
                }`}
              >
                <BriefcaseBusiness size={18} /> {career.title}
              </button>
            ))}
          </div>

          <article className="rounded-[2rem] border border-white/70 bg-white p-6 shadow-soft">
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-black uppercase tracking-wide text-blue-600">Selected Career</p>
                <h3 className="mt-2 text-3xl font-black text-slate-950">{selected.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{selected.meaning}</p>
              </div>
              <span className="hidden rounded-full bg-green-50 px-4 py-2 text-sm font-black text-green-700 md:inline-flex">6 Month Plan</span>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl bg-slate-50 p-5">
                <h4 className="font-black text-slate-900">Required Skills</h4>
                <ul className="mt-4 space-y-3">
                  {selected.skills.map((skill) => (
                    <li key={skill} className="flex items-center gap-2 text-sm font-semibold text-slate-600">
                      <Check size={16} className="text-green-600" /> {skill}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-3xl bg-slate-50 p-5">
                <h4 className="font-black text-slate-900">Free Resources</h4>
                <ul className="mt-4 space-y-3">
                  {selected.resources.map((resource) => (
                    <li key={resource} className="flex items-center gap-2 text-sm font-semibold text-slate-600">
                      <ExternalLink size={16} className="text-blue-600" /> {resource}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 rounded-3xl bg-blue-50 p-5">
              <h4 className="font-black text-slate-900">6-Month Roadmap</h4>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {selected.roadmap.map((step, index) => (
                  <div key={step} className="rounded-2xl bg-white p-4 text-sm font-bold text-slate-700">
                    <span className="mr-2 rounded-full bg-blue-600 px-2 py-1 text-xs text-white">{index + 1}</span>
                    {step}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 rounded-3xl bg-purple-50 p-5">
              <h4 className="font-black text-slate-900">Beginner Project Ideas</h4>
              <div className="mt-4 flex flex-wrap gap-2">
                {selected.projects.map((project) => (
                  <span key={project} className="rounded-full bg-white px-4 py-2 text-sm font-bold text-purple-700">{project}</span>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
