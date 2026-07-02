import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white px-4 py-8 text-center">
      <p className="flex items-center justify-center gap-2 text-sm font-semibold text-slate-600">
        EduSaathi <Heart size={16} className="text-rose-500" /> Built for Good
      </p>
      <p className="mt-2 text-xs text-slate-400">AI Learning Support for First-Generation Learners</p>
    </footer>
  );
}
