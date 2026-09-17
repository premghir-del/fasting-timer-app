export function ProtocolGuide({ protocol }) {
  return (
    <div className="w-full rounded-2xl bg-slate-900 p-5">
      <h3 className="text-base font-semibold text-slate-100">{protocol.label}</h3>

      <div className="mt-3">
        <h4 className="text-xs font-medium uppercase tracking-wide text-slate-500">
          How it works
        </h4>
        <p className="mt-1 text-sm leading-relaxed text-slate-400">{protocol.howItWorks}</p>
      </div>

      <div className="mt-3">
        <h4 className="text-xs font-medium uppercase tracking-wide text-slate-500">
          When to use it
        </h4>
        <p className="mt-1 text-sm leading-relaxed text-slate-400">{protocol.whenToUse}</p>
      </div>
    </div>
  );
}
