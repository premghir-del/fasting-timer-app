function localDateKey(date) {
  const d = new Date(date);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function dayNumber(dateKey) {
  const [y, m, d] = dateKey.split('-').map(Number);
  return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
}

export function computeStreaks(history) {
  const completedDates = new Set(
    history.filter((f) => f.goalHit).map((f) => localDateKey(f.endTime))
  );

  if (completedDates.size === 0) {
    return { current: 0, longest: 0 };
  }

  const sortedDays = [...completedDates].map(dayNumber).sort((a, b) => a - b);

  let longest = 1;
  let run = 1;
  for (let i = 1; i < sortedDays.length; i++) {
    if (sortedDays[i] === sortedDays[i - 1] + 1) {
      run += 1;
    } else if (sortedDays[i] !== sortedDays[i - 1]) {
      run = 1;
    }
    longest = Math.max(longest, run);
  }

  const today = dayNumber(localDateKey(new Date()));
  const daySet = new Set(sortedDays);
  let cursor = today;
  if (!daySet.has(cursor)) {
    cursor -= 1;
    if (!daySet.has(cursor)) {
      return { current: 0, longest };
    }
  }
  let current = 0;
  while (daySet.has(cursor)) {
    current += 1;
    cursor -= 1;
  }

  return { current, longest };
}
