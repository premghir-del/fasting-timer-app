export function StageCard({ stage }) {
  return (
    <div className="w-full rounded-2xl bg-slate-900 p-5">
      <h3 className="text-base font-semibold text-slate-100">{stage.title}</h3>
      <p className="mt-1 text-sm leading-relaxed text-slate-400">{stage.description}</p>
    </div>
  );
}
