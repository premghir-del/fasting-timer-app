import { useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { useFastingData } from './hooks/useFastingData';
import { HistoryPage } from './pages/HistoryPage';
import { TimerPage } from './pages/TimerPage';

function App() {
  const [tab, setTab] = useState('timer');
  const { data, startFast, endFast, setDefaultProtocol, setCustomHours } = useFastingData();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="mx-auto max-w-md px-5 pt-6">
        <h1 className="text-lg font-semibold tracking-tight text-slate-100">Fasting</h1>
      </header>

      <main className="pb-20">
        {tab === 'timer' ? (
          <TimerPage
            data={data}
            startFast={startFast}
            endFast={endFast}
            setDefaultProtocol={setDefaultProtocol}
            setCustomHours={setCustomHours}
          />
        ) : (
          <HistoryPage history={data.history} />
        )}
      </main>

      <BottomNav activeTab={tab} onChangeTab={setTab} />
    </div>
  );
}

export default App;
