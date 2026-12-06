import { useMemo } from 'react';
import { FastingRing } from '../components/FastingRing';
import { InstallGuide } from '../components/InstallGuide';
import { ProtocolGuide } from '../components/ProtocolGuide';
import { ProtocolSelector } from '../components/ProtocolSelector';
import { StageCard } from '../components/StageCard';
import { useNow } from '../hooks/useNow';
import { getStageForHour } from '../lib/stages';
import { getGoalHours, getProtocol, getProtocolLabel } from '../lib/protocols';

export function TimerPage({ data, startFast, endFast, setDefaultProtocol, setCustomHours }) {
  const { currentFast, settings } = data;
  const now = useNow(Boolean(currentFast));

  const selectedProtocolId = currentFast?.protocol ?? settings.defaultProtocol;
  const customHours = settings.customHours;
  const goalHours = currentFast?.goalHours ?? getGoalHours(selectedProtocolId, customHours);

  const elapsedMs = currentFast ? now - new Date(currentFast.startTime).getTime() : 0;
  const goalMs = goalHours * 3600000;
  const percent = currentFast ? Math.min(elapsedMs / goalMs, 1) : 0;
  const remainingMs = Math.max(goalMs - elapsedMs, 0);
  const bonusMs = Math.max(elapsedMs - goalMs, 0);
  const goalHit = currentFast ? elapsedMs >= goalMs : false;

  const elapsedHours = elapsedMs / 3600000;
  const stage = useMemo(() => getStageForHour(elapsedHours), [elapsedHours]);

  const handleStart = () => {
    startFast(selectedProtocolId, goalHours);
  };

  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-6 px-5 pb-6 pt-8">
      <ProtocolSelector
        selectedProtocolId={selectedProtocolId}
        customHours={customHours}
        onSelectProtocol={setDefaultProtocol}
        onChangeCustomHours={setCustomHours}
        disabled={Boolean(currentFast)}
      />

      <FastingRing
        percent={percent}
        goalHit={goalHit}
        elapsedMs={elapsedMs}
        remainingMs={remainingMs}
        bonusMs={bonusMs}
        stageTitle={currentFast ? stage.title : getProtocolLabel(selectedProtocolId, goalHours)}
      />

      <button
        type="button"
        onClick={currentFast ? endFast : handleStart}
        className={`w-full max-w-xs rounded-full py-4 text-lg font-semibold transition-colors ${
          currentFast
            ? 'bg-rose-500/90 text-slate-950 hover:bg-rose-500'
            : 'bg-teal-500 text-slate-950 hover:bg-teal-400'
        }`}
      >
        {currentFast ? 'End Fast' : 'Start Fast'}
      </button>

      {currentFast && <StageCard stage={stage} />}

      <ProtocolGuide protocol={getProtocol(selectedProtocolId)} />

      <InstallGuide />
    </div>
  );
}
