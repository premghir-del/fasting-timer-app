import { useMemo } from 'react';
import { HistoryList } from '../components/HistoryList';
import { StreakStats } from '../components/StreakStats';
import { computeStreaks } from '../lib/streaks';

export function HistoryPage({ history }) {
  const streaks = useMemo(() => computeStreaks(history), [history]);

  return (
    <div className="mx-auto flex max-w-md flex-col gap-5 px-5 pb-6 pt-8">
      <StreakStats current={streaks.current} longest={streaks.longest} />
      <HistoryList history={history} />
    </div>
  );
}
