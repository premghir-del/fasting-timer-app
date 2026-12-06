import { useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { Disclaimer } from './components/Disclaimer';
import logo from './assets/logo.png';
import { useFastingData } from './hooks/useFastingData';
import { HistoryPage } from './pages/HistoryPage';
import { TimerPage } from './pages/TimerPage';

function App() {
  const [tab, setTab] = useState('timer');
  const { data, startFast, endFast, setDefaultProtocol, setCustomHours } = useFastingData();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="mx-auto flex max-w-md items-center gap-3 px-5 pt-[calc(1.5rem+env(safe-area-inset-top))]">
        <img src={logo} alt="No More Dad Bod" className="h-11 w-11 rounded-full object-cover" />
        <h1 className="text-lg font-semibold leading-tight tracking-tight text-slate-100">
          DadFast <span className="text-slate-400">- Intermittent Fast App</span>
        </h1>
      </header>

      <main className="pb-24">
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
        <Disclaimer />
      </main>

      <BottomNav activeTab={tab} onChangeTab={setTab} />
    </div>
  );
}

export default App;
