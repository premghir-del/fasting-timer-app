export const PROTOCOLS = [
  {
    id: '16:8',
    label: '16:8',
    fastingHours: 16,
    description: 'Fast 16h, eat within an 8h window',
    howItWorks:
      'Fast for 16 hours and fit your meals into an 8-hour window each day — e.g. skip breakfast and eat between noon and 8pm.',
    whenToUse:
      'A solid default. Easy to fit around a normal workday and sustainable long-term, so start here if you\'re new to fasting.',
  },
  {
    id: '18:6',
    label: '18:6',
    fastingHours: 18,
    description: 'Fast 18h, eat within a 6h window',
    howItWorks:
      'Fast for 18 hours with a 6-hour eating window — e.g. eat between 1pm and 7pm.',
    whenToUse:
      'A step up once 16:8 feels easy. More time in fat-burning and ketosis without dropping to a single meal.',
  },
  {
    id: '20:4',
    label: '20:4',
    fastingHours: 20,
    description: 'Fast 20h, eat within a 4h window',
    howItWorks:
      'Fast for 20 hours with a short 4-hour eating window — e.g. eat between 2pm and 6pm.',
    whenToUse:
      'For experienced fasters who want deeper ketosis and more autophagy time. Takes more planning around meals and workouts.',
  },
  {
    id: 'omad',
    label: 'OMAD',
    fastingHours: 23,
    description: 'One meal a day, 23h fast',
    howItWorks: 'Fast for 23 hours and eat everything for the day in one sitting.',
    whenToUse:
      'The most demanding preset — simple day-to-day (one meal, no grazing) but hardest on the body. Best if you already have fasting experience.',
  },
  {
    id: 'custom',
    label: 'Custom',
    fastingHours: null,
    description: 'Set your own fasting window',
    howItWorks: 'Set any fasting window between 12 and 36 hours to match your own schedule.',
    whenToUse:
      'Use this to fine-tune between the presets, ease in gradually, or run an occasional extended fast beyond 24h.',
  },
];

export const CUSTOM_MIN_HOURS = 12;
export const CUSTOM_MAX_HOURS = 36;

export function getProtocol(id) {
  return PROTOCOLS.find((p) => p.id === id) ?? PROTOCOLS[0];
}

export function getGoalHours(protocolId, customHours) {
  if (protocolId === 'custom') return customHours;
  return getProtocol(protocolId).fastingHours;
}

export function getProtocolLabel(protocolId, goalHours) {
  const protocol = getProtocol(protocolId);
  if (protocolId === 'custom') return `Custom (${goalHours}h)`;
  return protocol.label;
}
