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
    <div className="inline-flex rounded-xl border border-white/10 bg-ink-900/70 p-1" role="tablist">
      {Object.entries(PERIODS).map(([k, p]) => (
        <button key={k} role="tab" aria-selected={value === k} onClick={() => onChange(k)}
          className={`rounded-lg px-3.5 py-1.5 text-sm font-medium transition ${value === k ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white'}`}>
          {p.label}
        </button>
      ))}
    </div>
  );
}

export const Empty = ({ title, hint, children }) => (
  <div className="flex flex-col items-center gap-2 px-4 py-10 text-center">
    <p className="font-display text-base font-semibold text-white">{title}</p>
    <p className="max-w-xs text-sm text-slate-400">{hint}</p>
    {children}
  </div>
);

export const ErrorNote = ({ msg }) => msg ? <p role="alert" className="rounded-xl border border-coral/30 bg-coral/10 px-3 py-2 text-sm text-coral">{msg}</p> : null;

export const tooltipStyle = {
  contentStyle: { background: '#131738', border: '1px solid rgba(255,255,255,.12)', borderRadius: 12, color: '#e2e8f0', fontSize: 13 },
  labelStyle: { color: '#94a3b8' },
};
