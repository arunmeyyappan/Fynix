import { useState } from 'react';
import { api } from '../api';
import { CATEGORIES, dayInput } from '../lib';
import { ErrorNote } from './ui';

const METHODS = ['card', 'cash', 'upi', 'bank', 'wallet'];

export default function TxModal({ tx, onClose, onSaved }) {
  const [f, setF] = useState(tx ? { ...tx, date: dayInput(new Date(tx.date)) }
    : { type: 'expense', amount: '', category: 'Food & Dining', note: '', method: 'card', date: dayInput() });
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k, v) => setF((s) => ({ ...s, [k]: v }));
  const cats = CATEGORIES[f.type];

  const switchType = (type) => setF((s) => ({ ...s, type, category: CATEGORIES[type][0][0] }));
  const save = async () => {
    if (!(Number(f.amount) > 0)) return setErr('Enter an amount greater than zero.');
    setBusy(true); setErr('');
    try {
      await api(tx ? `/transactions/${tx._id}` : '/transactions', { method: tx ? 'PUT' : 'POST', body: { ...f, date: new Date(f.date + 'T12:00:00').toISOString() } });
      onSaved();
    } catch (e) { setErr(e.message); setBusy(false); }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={tx ? 'Edit transaction' : 'Add transaction'}
        className="glass w-full max-w-md space-y-4 rounded-b-none bg-ink-900 p-5 sm:rounded-b-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">{tx ? 'Edit transaction' : 'Add transaction'}</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white" aria-label="Close">✕</button>
        </div>
        <div className="grid grid-cols-2 gap-1 rounded-xl bg-ink-950 p-1">
          {['expense', 'income'].map((t) => (
            <button key={t} onClick={() => switchType(t)}
              className={`rounded-lg py-2 text-sm font-semibold capitalize transition ${f.type === t ? (t === 'expense' ? 'bg-coral/20 text-coral' : 'bg-mint/20 text-mint') : 'text-slate-400'}`}>{t}</button>
          ))}
        </div>
        <input className="input !py-3 font-display text-2xl" inputMode="decimal" type="number" min="0" step="0.01" placeholder="0.00" autoFocus
          value={f.amount} onChange={(e) => set('amount', e.target.value)} aria-label="Amount" />
        <div className="flex flex-wrap gap-1.5">
          {cats.map(([name, icon]) => (
            <button key={name} onClick={() => set('category', name)}
              className={`chip border ${f.category === name ? 'border-ion bg-ion/15 text-ion' : 'border-white/10 text-slate-300 hover:bg-white/5'}`}>{icon} {name}</button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <input className="input" type="date" value={f.date} onChange={(e) => set('date', e.target.value)} aria-label="Date" />
          <select className="input capitalize" value={f.method} onChange={(e) => set('method', e.target.value)} aria-label="Payment method">
            {METHODS.map((m) => <option key={m}>{m}</option>)}
          </select>
        </div>
        <input className="input" placeholder="Note (optional)" maxLength={200} value={f.note || ''} onChange={(e) => set('note', e.target.value)} />
        <ErrorNote msg={err} />
        <button className="btn-primary w-full" disabled={busy} onClick={save}>{busy ? 'Saving…' : tx ? 'Save changes' : 'Add transaction'}</button>
      </div>
    </div>
  );
}
