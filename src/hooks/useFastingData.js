import { useCallback, useEffect, useState } from 'react';
import { loadData, saveData } from '../lib/storage';

export function useFastingData() {
  const [data, setData] = useState(loadData);

  useEffect(() => {
    saveData(data);
  }, [data]);

  const startFast = useCallback((protocolId, goalHours) => {
    setData((d) => ({
      ...d,
      currentFast: {
        startTime: new Date().toISOString(),
        protocol: protocolId,
        goalHours,
      },
      settings: {
        ...d.settings,
        defaultProtocol: protocolId,
        customHours: protocolId === 'custom' ? goalHours : d.settings.customHours,
      },
    }));
  }, []);

  const endFast = useCallback(() => {
    setData((d) => {
      if (!d.currentFast) return d;
      const endTime = new Date().toISOString();
      const elapsedHours = (new Date(endTime) - new Date(d.currentFast.startTime)) / 3600000;
      const goalHit = elapsedHours >= d.currentFast.goalHours;
      const entry = {
        id: crypto.randomUUID(),
        startTime: d.currentFast.startTime,
        endTime,
        protocol: d.currentFast.protocol,
        goalHours: d.currentFast.goalHours,
        goalHit,
      };
      return { ...d, currentFast: null, history: [entry, ...d.history] };
    });
  }, []);

  const setDefaultProtocol = useCallback((protocolId) => {
    setData((d) => ({ ...d, settings: { ...d.settings, defaultProtocol: protocolId } }));
  }, []);

  const setCustomHours = useCallback((hours) => {
    setData((d) => ({ ...d, settings: { ...d.settings, customHours: hours } }));
  }, []);

  return { data, startFast, endFast, setDefaultProtocol, setCustomHours };
}
