export const STAGES = [
  {
    minHour: 0,
    maxHour: 4,
    title: 'Digesting',
    description: 'Your body is digesting your last meal and blood sugar is elevated.',
  },
  {
    minHour: 4,
    maxHour: 8,
    title: 'Dropping insulin',
    description: 'Insulin is falling and your body is starting to draw on stored glycogen.',
  },
  {
    minHour: 8,
    maxHour: 12,
    title: 'Burning glycogen',
    description: 'Glycogen stores are running low, and fat burning is starting to ramp up.',
  },
  {
    minHour: 12,
    maxHour: 16,
    title: 'Ketone production',
    description: 'Ketone production is increasing as fat becomes a bigger fuel source.',
  },
  {
    minHour: 16,
    maxHour: 20,
    title: 'Deeper ketosis',
    description: 'You are in deeper ketosis, and autophagy is beginning.',
  },
  {
    minHour: 20,
    maxHour: Infinity,
    title: 'Autophagy',
    description: 'Autophagy is significant, and growth hormone levels are elevated.',
  },
];

export function getStageForHour(hours) {
  return STAGES.find((s) => hours >= s.minHour && hours < s.maxHour) ?? STAGES[STAGES.length - 1];
}
