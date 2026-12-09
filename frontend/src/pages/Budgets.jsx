import { useRef, useState } from 'react';
import { api } from '../api';
import { useAuth } from '../auth';
import BudgetBar, { budgetState } from '../components/BudgetBar';
import { Empty, ErrorNote, PageHead, useLoad } from '../components/ui';
import { CATEGORIES, catMeta, daysLeftInMonth, iso, money, signedMoney } from '../lib';
import { Stat } from '../components/charts';

export default function Budgets() {
  const { user } = useAuth();
  const cur = user.currency;
  const [category, setCategory] = useState(CATEGORIES.expense[0][0]);
  const [limit, setLimit] = useState('');
  const [err, setErr] = useState('');
  const formRef = useRef(null);

  const { data, error, reload } = useLoad(async () => {
    const n = new Date();
    const [budgets, cats] = await Promise.all([
      api('/budgets'),
      api('/analytics/categories', { params: { from: iso(new Date(n.getFullYear(), n.getMonth(), 1)), to: iso(n) } }),
    ]);
    return { budgets, cats };
  }, []);

  const budgets = data?.budgets || [];
  const budgeted = new Set(budgets.map((b) => b.category));
  const unbudgeted = (data?.cats || []).filter((c) => !budgeted.has(c.category));
  const totals = budgets.reduce((a, b) => ({ limit: a.limit + b.limit, spent: a.spent + b.spent }), { limit: 0, spent: 0 });
  const left = totals.limit - totals.spent;
  const month = new Date().toLocaleDateString(undefined, { month: 'long', year: 'numeric' });

  const edit = (cat, lim = '') => { setCategory(cat); setLimit(lim); formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }); formRef.current?.querySelector('input')?.focus(); };
  const save = async (e) => {
    e.preventDefault(); setErr('');
    try { await api('/budgets', { method: 'PUT', body: { category, limit } }); setLimit(''); reload(); } catch (x) { setErr(x.message); }
  };

  return (
    <div className="space-y-6">
      <PageHead title="Budgets" sub={`${month} · resets in ${daysLeftInMonth()} days`} />

      {budgets.length > 0 && (
        <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Stat label="Total budgeted" value={money(totals.limit, cur)} />
          <Stat label="Spent so far" value={money(totals.spent, cur)} />
          <Stat label={left < 0 ? 'Over by' : 'Remaining'} value={signedMoney(left, cur)} tone={left < 0 ? 'text-neg' : 'text-pos'} />
        </section>
      )}

      <form ref={formRef} onSubmit={save} className="card grid gap-3 p-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <label className="text-sm font-medium text-muted">Category
          <select className="input mt-1" value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.expense.map(([n, i]) => <option key={n} value={n}>{i} {n}</option>)}
          </select>
        </label>
        <label className="text-sm font-medium text-muted">Monthly limit ({cur})
          <input className="input num mt-1" type="number" min="0" step="0.01" required placeholder="e.g. 2000" value={limit} onChange={(e) => setLimit(e.target.value)} />
        </label>
        <button className="btn-primary !py-2.5">{budgeted.has(category) ? 'Update limit' : 'Set limit'}</button>
      </form>
      <ErrorNote msg={err || error} />

      {budgets.length ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {[...budgets].sort((a, b) => budgetState(b).pct - budgetState(a).pct).map((b) => (
            <BudgetBar key={b._id} b={b} currency={cur} actions={
              <>
                <button className="rounded-lg px-2 py-1 text-xs font-medium text-muted hover:bg-sunken hover:text-fg" onClick={() => edit(b.category, b.limit)}>Edit</button>
                <button className="rounded-lg px-2 py-1 text-xs font-medium text-muted hover:bg-neg/10 hover:text-neg" onClick={async () => { await api(`/budgets/${b._id}`, { method: 'DELETE' }); reload(); }}>Remove</button>
              </>
            } />
          ))}
        </div>
      ) : <div className="card"><Empty title="No budgets yet" hint="Pick a category above and set a monthly limit. Fynix will show what is left as you spend." /></div>}

      {unbudgeted.length > 0 && (
        <section className="card p-5">
          <h2 className="text-base font-bold text-fg">Spending without a limit</h2>
          <p className="mb-3 text-sm text-muted">These categories have expenses this month but no budget yet.</p>
          <ul className="divide-y divide-line">
            {unbudgeted.map((c) => (
              <li key={c.category} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                <span className="flex items-center gap-2 font-medium text-fg"><span aria-hidden="true">{catMeta(c.category).icon}</span>{c.category}</span>
                <span className="flex items-center gap-3"><span className="num text-muted">{money(c.total, cur)}</span>
                  <button className="font-medium text-brand hover:underline" onClick={() => edit(c.category)}>Set limit</button></span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
