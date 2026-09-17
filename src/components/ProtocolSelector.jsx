import { CUSTOM_MAX_HOURS, CUSTOM_MIN_HOURS, PROTOCOLS } from '../lib/protocols';

export function ProtocolSelector({
  selectedProtocolId,
  customHours,
  onSelectProtocol,
  onChangeCustomHours,
  disabled,
}) {
  return (
    <div className="w-full">
      <div className="flex flex-wrap justify-center gap-2">
        {PROTOCOLS.map((protocol) => {
          const isSelected = protocol.id === selectedProtocolId;
          return (
            <button
              key={protocol.id}
              type="button"
              disabled={disabled}
              onClick={() => onSelectProtocol(protocol.id)}
              className={`rounded-full px-4 py-2.5 text-sm font-medium transition-colors ${
                isSelected
                  ? 'bg-teal-500 text-slate-950'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              } ${disabled ? 'opacity-60' : ''}`}
            >
              {protocol.label}
            </button>
          );
        })}
      </div>

      {selectedProtocolId === 'custom' && (
        <div className="mt-4 rounded-2xl bg-slate-900 p-4">
          <div className="mb-2 flex items-center justify-between text-sm text-slate-300">
            <span>Fasting window</span>
            <span className="font-mono text-slate-100">{customHours}h</span>
          </div>
          <input
            type="range"
            min={CUSTOM_MIN_HOURS}
            max={CUSTOM_MAX_HOURS}
            step={1}
            value={customHours}
            disabled={disabled}
            onChange={(e) => onChangeCustomHours(Number(e.target.value))}
            className="w-full accent-teal-400 disabled:opacity-60"
          />
          <div className="mt-1 flex justify-between text-xs text-slate-500">
            <span>{CUSTOM_MIN_HOURS}h</span>
            <span>{CUSTOM_MAX_HOURS}h</span>
          </div>
        </div>
      )}
    </div>
  );
}
