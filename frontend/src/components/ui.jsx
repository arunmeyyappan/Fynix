import { useEffect, useState } from 'react';
import { PERIODS } from '../lib';

export function useLoad(fn, deps) {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [tick, setTick] = useState(0);
  useEffect(() => {
    let live = true;
    setError('');
    fn().then((d) => live && setData(d)).catch((e) => live && setError(e.message));
    return () => { live = false; };
  }, [...deps, tick]);
  return { data, error, reload: () => setTick((t) => t + 1) };
}

export function PeriodTabs({ value, onChange }) {
  return (
    <div className="inline-flex rounded-xl border border-line bg-sunken p-1" role="tablist">
      {Object.entries(PERIODS).map(([k, p]) => (
        <button key={k} role="tab" aria-selected={value === k} onClick={() => onChange(k)}
          className={`rounded-lg px-3.5 py-1.5 text-sm font-medium transition ${value === k ? 'bg-surface text-fg shadow-card' : 'text-muted hover:text-fg'}`}>
          {p.label}
        </button>
      ))}
    </div>
  );
}

export const Empty = ({ title, hint, children }) => (
  <div className="flex flex-col items-center gap-2 px-4 py-10 text-center">
    <p className="font-display text-base font-semibold text-fg">{title}</p>
    <p className="max-w-xs text-sm text-muted">{hint}</p>
    {children}
  </div>
);

export const ErrorNote = ({ msg }) => msg ? <p role="alert" className="rounded-xl border border-neg/30 bg-neg/10 px-3 py-2 text-sm text-neg">{msg}</p> : null;

export const PageHead = ({ title, sub, children }) => (
  <header className="flex flex-wrap items-end justify-between gap-3">
    <div><h1 className="text-2xl font-bold text-fg sm:text-3xl">{title}</h1>{sub && <p className="mt-0.5 text-sm text-muted">{sub}</p>}</div>
    {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
  </header>
);
