import { formatDuration } from '../lib/format';

const SIZE = 260;
const STROKE = 14;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function FastingRing({ percent, goalHit, elapsedMs, remainingMs, bonusMs, stageTitle }) {
  const offset = CIRCUMFERENCE * (1 - percent);
  const ringColor = goalHit ? 'stroke-emerald-400' : 'stroke-teal-400';

  return (
    <div className="relative mx-auto" style={{ width: SIZE, height: SIZE }}>
      <svg width={SIZE} height={SIZE} className="-rotate-90">
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          strokeWidth={STROKE}
          className="fill-none stroke-slate-800"
        />
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          strokeWidth={STROKE}
          strokeLinecap="round"
          className={`fill-none transition-[stroke-dashoffset] duration-500 ease-linear ${ringColor}`}
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 px-6 text-center">
        <span className="text-xs font-medium uppercase tracking-wide text-slate-400">
          {stageTitle}
        </span>
        <span className="font-mono text-4xl font-semibold tabular-nums text-slate-50">
          {formatDuration(elapsedMs)}
        </span>
        {goalHit ? (
          <span className="text-sm font-medium text-emerald-400">
            Goal hit · +{formatDuration(bonusMs)} bonus
          </span>
        ) : (
          <span className="text-sm text-slate-400">{formatDuration(remainingMs)} remaining</span>
        )}
      </div>
    </div>
  );
}
