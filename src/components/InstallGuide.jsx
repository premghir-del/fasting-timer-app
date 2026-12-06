import { useEffect, useState } from 'react';

function isInstalled() {
  return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
}

export function InstallGuide() {
  const [installed] = useState(isInstalled);
  const [installPrompt, setInstallPrompt] = useState(null);

  useEffect(() => {
    const onPrompt = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', onPrompt);
    return () => window.removeEventListener('beforeinstallprompt', onPrompt);
  }, []);

  if (installed) return null;

  const handleInstall = async () => {
    installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
  };

  return (
    <div className="w-full rounded-2xl bg-slate-900 p-5">
      <h3 className="text-base font-semibold text-slate-100">Add DadFast to your home screen</h3>
      <p className="mt-1 text-sm leading-relaxed text-slate-400">
        Open it like any other app, full screen, with your fast saved on your phone.
      </p>

      {installPrompt && (
        <button
          type="button"
          onClick={handleInstall}
          className="mt-4 w-full rounded-full bg-teal-500 py-3 text-sm font-semibold text-slate-950 hover:bg-teal-400"
        >
          Install app
        </button>
      )}

      <div className="mt-4">
        <h4 className="text-xs font-medium uppercase tracking-wide text-slate-500">
          iPhone / iPad (Safari)
        </h4>
        <ol className="mt-1 list-decimal space-y-1 pl-5 text-sm leading-relaxed text-slate-400">
          <li>Open this page in Safari.</li>
          <li>Tap the Share button (the square with an arrow pointing up).</li>
          <li>Scroll down and tap Add to Home Screen.</li>
          <li>Tap Add. The DadFast icon now appears on your home screen.</li>
        </ol>
      </div>

      <div className="mt-4">
        <h4 className="text-xs font-medium uppercase tracking-wide text-slate-500">
          Android (Chrome)
        </h4>
        <ol className="mt-1 list-decimal space-y-1 pl-5 text-sm leading-relaxed text-slate-400">
          <li>Open this page in Chrome.</li>
          <li>Tap the three-dot menu in the top right.</li>
          <li>Tap Install app (or Add to Home screen).</li>
          <li>Tap Install. The DadFast icon now appears on your home screen.</li>
        </ol>
      </div>
    </div>
  );
}
