import { useState } from 'react';
import { api } from '../api';
import { useAuth } from '../auth';
import { Empty, ErrorNote, useLoad } from '../components/ui';
import { CATEGORIES, catMeta, money } from '../lib';

export default function Budgets() {
  const { user } = useAuth();
  const [category, setCategory] = useState(CATEGORIES.expense[0][0]);
  const [limit, setLimit] = useState('');
  const [err, setErr] = useState('');
  const { data, error, reload } = useLoad(() => api('/budgets'), []);

  const save = async (e) => {
    e.preventDefault(); setErr('');
    try { await api('/budgets', { method: 'PUT', body: { category, limit } }); setLimit(''); reload(); } catch (x) { setErr(x.message); }
  };

  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">Budgets</h1>
        <p className="text-sm text-slate-400">Monthly limits per category. Setting a limit again updates it.</p>
      </header>

      <form onSubmit={save} className="glass grid gap-2 p-3 sm:grid-cols-[1fr_1fr_auto]">
        <select className="input" value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Category">
          {CATEGORIES.expense.map(([n, i]) => <option key={n} value={n}>{i} {n}</option>)}
        </select>
        <input className="input" type="number" min="0" step="0.01" required placeholder={`Monthly limit (${user.currency})`} value={limit} onChange={(e) => setLimit(e.target.value)} />
        <button className="btn-primary">Set budget</button>
      </form>
      <ErrorNote msg={err || error} />

      {data?.length ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {data.map((b) => {
            const pct = b.limit ? Math.min(100, Math.round((b.spent / b.limit) * 100)) : 0;
            const over = b.spent > b.limit;
            const tone = over ? '#FF6B81' : pct >= 80 ? '#FFB547' : '#3EF2A8';
            return (
              <div key={b._id} className="glass space-y-3 p-4">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 font-medium text-white"><span className="text-xl">{catMeta(b.category).icon}</span>{b.category}</span>
                  <button className="text-xs text-slate-500 hover:text-coral" onClick={async () => { await api(`/budgets/${b._id}`, { method: 'DELETE' }); reload(); }}>Remove</button>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
                  <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: tone }} />
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-300">{money(b.spent, user.currency)} of {money(b.limit, user.currency)}</span>
                  <span style={{ color: tone }}>{over ? `${money(b.spent - b.limit, user.currency)} over` : `${money(b.limit - b.spent, user.currency)} left`}</span>
                </div>
              </div>
            );
          })}
        </div>
      ) : <div className="glass"><Empty title="No budgets yet" hint="Pick a category above and set a monthly limit to start tracking against it." /></div>}
    </div>
  );
}
