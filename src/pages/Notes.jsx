import { Bookmark, BookmarkCheck, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import SectionHeader from '../components/SectionHeader';
import { notes } from '../data/notes';
import { getNotesFromBackend } from '../utils/api';

const subjects = ['All', 'Mathematics', 'Science', 'English', 'Computer Science'];

export default function Notes({ savedNotes, setSavedNotes }) {
  const [query, setQuery] = useState('');
  const [subject, setSubject] = useState('All');
  const [notesList, setNotesList] = useState(notes);

  useEffect(() => {
    getNotesFromBackend()
      .then((backendNotes) => {
        if (Array.isArray(backendNotes) && backendNotes.length > 0) setNotesList(backendNotes);
      })
      .catch(() => {
        // Frontend sample notes remain available if backend is offline.
      });
  }, []);

  const filteredNotes = useMemo(() => {
    return notesList.filter((note) => {
      const matchesSubject = subject === 'All' || note.subject === subject;
      const searchable = `${note.title} ${note.subject} ${note.summary} ${note.content}`.toLowerCase();
      return matchesSubject && searchable.includes(query.toLowerCase());
    });
  }, [notesList, query, subject]);

  function toggleSave(noteId) {
    if (savedNotes.includes(noteId)) {
      setSavedNotes(savedNotes.filter((id) => id !== noteId));
    } else {
      setSavedNotes([...savedNotes, noteId]);
    }
  }

  return (
    <section id="notes" className="px-4 py-16 md:px-6">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Notes Section"
          title="Short notes for fast revision"
          description="Search and save beginner-friendly notes across Maths, Science, English, and Computer Science."
        />

        <div className="mb-8 grid gap-4 md:grid-cols-[1fr_240px]">
          <label className="relative block">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search notes..."
              className="w-full rounded-2xl border border-slate-200 bg-white py-4 pl-12 pr-4 font-medium outline-none focus:border-blue-400"
            />
          </label>
          <select
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
            className="rounded-2xl border border-slate-200 bg-white px-4 py-4 font-bold text-slate-700 outline-none focus:border-blue-400"
          >
            {subjects.map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {filteredNotes.map((note) => {
            const saved = savedNotes.includes(note.id);
            return (
              <article key={note.id} className="flex min-h-[320px] flex-col rounded-3xl border border-white/70 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-black uppercase tracking-wide text-blue-600">{note.subject}</p>
                    <h3 className="mt-2 text-xl font-black text-slate-900">{note.title}</h3>
                  </div>
                  <button
                    onClick={() => toggleSave(note.id)}
                    className={`rounded-2xl p-3 transition ${saved ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500 hover:bg-blue-50 hover:text-blue-600'}`}
                    aria-label="Save note"
                  >
                    {saved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
                  </button>
                </div>
                <p className="mt-3 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-500">{note.level}</p>
                <p className="mt-4 text-sm font-semibold leading-6 text-slate-600">{note.summary}</p>
                <p className="mt-3 text-sm leading-6 text-slate-500">{note.content}</p>
                <ul className="mt-auto space-y-2 pt-4 text-sm text-slate-600">
                  {note.points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-blue-500" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
