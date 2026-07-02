export default function StatCard({ icon: Icon, label, value, help }) {
  return (
    <div className="rounded-3xl border border-white/70 bg-white/80 p-5 shadow-soft backdrop-blur transition hover:-translate-y-1">
      <div className="mb-4 flex items-center justify-between">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 text-blue-600">
          <Icon size={22} />
        </span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">Live</span>
      </div>
      <p className="text-3xl font-black text-slate-950">{value}</p>
      <p className="mt-1 font-bold text-slate-700">{label}</p>
      <p className="mt-2 text-sm text-slate-500">{help}</p>
    </div>
  );
}
