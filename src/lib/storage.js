const STORAGE_KEY = 'fastingApp.v1';

const DEFAULT_DATA = {
  currentFast: null,
  history: [],
  settings: { defaultProtocol: '16:8', customHours: 20 },
};

export function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_DATA);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_DATA),
      ...parsed,
      settings: { ...DEFAULT_DATA.settings, ...parsed.settings },
    };
  } catch (err) {
    console.error('Failed to load fasting data from localStorage', err);
    return structuredClone(DEFAULT_DATA);
  }
}

export function saveData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (err) {
    console.error('Failed to save fasting data to localStorage', err);
  }
}
