import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import SectionHeader from '../components/SectionHeader';
import { quizzes } from '../data/quizzes';
import { getQuizzesFromBackend, saveQuizScoreToBackend } from '../utils/api';

const subjects = ['Mathematics', 'Science', 'English', 'Computer Science', 'General Knowledge'];
const classLevels = ['Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12',];

export default function Quiz({ quizScores, setQuizScores }) {
  const [subject, setSubject] = useState('Mathematics');
  const [classLevel, setClassLevel] = useState('Class 5');
  const [quizList, setQuizList] = useState(quizzes);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    getQuizzesFromBackend()
      .then((backendQuizzes) => {
        if (Array.isArray(backendQuizzes) && backendQuizzes.length > 0) setQuizList(backendQuizzes);
      })
      .catch(() => {
        // Frontend sample quizzes remain available if backend is offline.
      });
  }, []);

  const questions = useMemo(() => {
  return quizList.filter((item) => item.classLevel === classLevel);
}, [quizList, classLevel]);
  const currentQuestion = questions[current];

  const score = questions.reduce((total, question) => total + (answers[question.id] === question.answer ? 1 : 0), 0);

  function changeSubject(value) {
    setSubject(value);
    setCurrent(0);
    setAnswers({});
    setSubmitted(false);
  }
  function changeClassLevel(value) {
  setClassLevel(value);
  setCurrent(0);
  setAnswers({});
  setSubmitted(false);
}

  function chooseAnswer(questionId, option) {
    if (submitted) return;
    setAnswers({ ...answers, [questionId]: option });
  }

  function submitQuiz() {
    setSubmitted(true);
    const scoreData = {
      score,
      total: questions.length,
      completedAt: new Date().toLocaleString()
    };

    setQuizScores({
      ...quizScores,
      [subject]: scoreData
    });

    saveQuizScoreToBackend({ subject, score, total: questions.length }).catch(() => {
      // Backend is optional in demo mode. LocalStorage fallback will keep working.
    });
  }

  function resetQuiz() {
    setCurrent(0);
    setAnswers({});
    setSubmitted(false);
  }

  return (
    <section id="quiz" className="px-4 py-16 md:px-6">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          eyebrow="Quiz Practice"
          title="Practice MCQs and track score"
          description="Choose a subject, answer questions, submit your quiz, and understand each answer with explanation."
        />

        <div className="rounded-[2rem] border border-white/70 bg-white p-6 shadow-soft">
          <div className="mb-6 grid gap-4 md:grid-cols-[1fr_1fr_auto] md:items-center">
          
          <select
  value={classLevel}
  onChange={(event) => changeClassLevel(event.target.value)}
  className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-bold text-slate-700 outline-none focus:border-blue-400"
>
  {classLevels.map((item) => <option key={item}>{item}</option>)}
</select>
            <select
              value={subject}
              onChange={(event) => changeSubject(event.target.value)}
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-bold text-slate-700 outline-none focus:border-blue-400"
            >
              {subjects.map((item) => <option key={item}>{item}</option>)}
            </select>
            <div className="rounded-full bg-slate-100 px-4 py-2 text-sm font-black text-slate-600">
              Question {current + 1} / {questions.length}
            </div>
          </div>

          <div className="mb-6 h-3 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-600 to-purple-600 transition-all"
              style={{ width: `${((current + 1) / questions.length) * 100}%` }}
            />
          </div>

          <h3 className="text-2xl font-black leading-8 text-slate-900">{currentQuestion.question}</h3>

          <div className="mt-6 grid gap-3">
            {currentQuestion.options.map((option) => {
              const selected = answers[currentQuestion.id] === option;
              const correct = submitted && option === currentQuestion.answer;
              const wrong = submitted && selected && option !== currentQuestion.answer;

              return (
                <button
                  key={option}
                  onClick={() => chooseAnswer(currentQuestion.id, option)}
                  className={`flex items-center justify-between rounded-2xl border px-4 py-4 text-left font-bold transition ${
                    correct
                      ? 'border-green-200 bg-green-50 text-green-700'
                      : wrong
                        ? 'border-rose-200 bg-rose-50 text-rose-700'
                        : selected
                          ? 'border-blue-300 bg-blue-50 text-blue-700'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-200 hover:bg-blue-50'
                  }`}
                >
                  <span>{option}</span>
                  {correct && <CheckCircle2 size={20} />}
                  {wrong && <XCircle size={20} />}
                </button>
              );
            })}
          </div>

          {submitted && (
            <div className="mt-6 rounded-3xl bg-slate-50 p-5">
              <p className="text-xl font-black text-slate-900">Score: {score} / {questions.length}</p>
              <p className="mt-3 text-sm font-bold text-slate-700">Explanation:</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">{currentQuestion.explanation}</p>
            </div>
          )}

          <div className="mt-6 flex flex-col justify-between gap-3 sm:flex-row">
            <button
              onClick={() => setCurrent(Math.max(0, current - 1))}
              disabled={current === 0}
              className="rounded-2xl border border-slate-200 px-5 py-3 font-bold text-slate-700 disabled:opacity-40"
            >
              Previous
            </button>
            <div className="flex flex-col gap-3 sm:flex-row">
              {submitted ? (
                <button onClick={resetQuiz} className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-900 px-5 py-3 font-bold text-white">
                  <RotateCcw size={18} /> Restart Quiz
                </button>
              ) : (
                <button onClick={submitQuiz} className="rounded-2xl bg-blue-600 px-5 py-3 font-bold text-white">
                  Submit Quiz
                </button>
              )}
              <button
                onClick={() => setCurrent(Math.min(questions.length - 1, current + 1))}
                disabled={current === questions.length - 1}
                className="rounded-2xl border border-slate-200 px-5 py-3 font-bold text-slate-700 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
