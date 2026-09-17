export const PROTOCOLS = [
  { id: '16:8', label: '16:8', fastingHours: 16, description: 'Fast 16h, eat within an 8h window' },
  { id: '18:6', label: '18:6', fastingHours: 18, description: 'Fast 18h, eat within a 6h window' },
  { id: '20:4', label: '20:4', fastingHours: 20, description: 'Fast 20h, eat within a 4h window' },
  { id: 'omad', label: 'OMAD', fastingHours: 23, description: 'One meal a day, 23h fast' },
  { id: 'custom', label: 'Custom', fastingHours: null, description: 'Set your own fasting window' },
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
