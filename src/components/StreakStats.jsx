export function StreakStats({ current, longest }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="rounded-2xl bg-slate-900 p-4 text-center">
        <div className="font-mono text-3xl font-semibold text-slate-50">{current}</div>
        <div className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-500">
          Current streak
        </div>
      </div>
      <div className="rounded-2xl bg-slate-900 p-4 text-center">
        <div className="font-mono text-3xl font-semibold text-slate-50">{longest}</div>
        <div className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-500">
          Longest streak
        </div>
      </div>
    </div>
  );
}
