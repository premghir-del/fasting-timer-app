const TABS = [
  {
    id: 'timer',
    label: 'Timer',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" className="h-6 w-6">
        <circle cx="12" cy="12" r="9" stroke="currentColor" />
        <path d="M12 7v5l3.5 2" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'history',
    label: 'History',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" className="h-6 w-6">
        <rect x="3.5" y="5" width="17" height="15" rx="2.5" stroke="currentColor" />
        <path d="M3.5 9.5h17" stroke="currentColor" strokeLinecap="round" />
        <path d="M8 3v3M16 3v3" stroke="currentColor" strokeLinecap="round" />
      </svg>
    ),
  },
];

export function BottomNav({ activeTab, onChangeTab }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 border-t border-slate-800 bg-slate-950/95 pb-[env(safe-area-inset-bottom)] backdrop-blur">
      <div className="mx-auto flex max-w-md">
        {TABS.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChangeTab(tab.id)}
              className={`flex flex-1 flex-col items-center gap-1 py-3 text-xs font-medium transition-colors ${
                isActive ? 'text-teal-400' : 'text-slate-500'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
