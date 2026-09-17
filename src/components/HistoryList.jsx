import { formatDateLabel, formatHoursShort, formatTimeLabel } from '../lib/format';
import { getProtocolLabel } from '../lib/protocols';

export function HistoryList({ history }) {
  if (history.length === 0) {
    return (
      <div className="rounded-2xl bg-slate-900 p-6 text-center text-sm text-slate-400">
        No fasts yet. Start your first fast to build your history.
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-2">
      {history.map((fast) => {
        const durationHours = (new Date(fast.endTime) - new Date(fast.startTime)) / 3600000;
        return (
          <li
            key={fast.id}
            className="flex items-center justify-between rounded-2xl bg-slate-900 px-4 py-3"
          >
            <div>
              <div className="text-sm font-medium text-slate-100">
                {formatDateLabel(fast.startTime)}
              </div>
              <div className="text-xs text-slate-500">
                {getProtocolLabel(fast.protocol, fast.goalHours)} · {formatTimeLabel(fast.startTime)}
                {' – '}
                {formatTimeLabel(fast.endTime)}
              </div>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className="font-mono text-sm text-slate-200">
                {formatHoursShort(durationHours)}
              </span>
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                  fast.goalHit
                    ? 'bg-emerald-500/15 text-emerald-400'
                    : 'bg-slate-700/50 text-slate-400'
                }`}
              >
                {fast.goalHit ? 'Goal hit' : 'Ended early'}
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
