import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import { useAuth } from '../auth';
import BudgetBar, { budgetState } from '../components/BudgetBar';
import { CategoryDonut, Stat, TrendChart } from '../components/charts';
import TxModal from '../components/TxModal';
import { Empty, ErrorNote, PageHead, PeriodTabs, useLoad } from '../components/ui';
import { PERIODS, catMeta, iso, money, signedMoney } from '../lib';

export default function Dashboard() {
  const { user } = useAuth();
  const [period, setPeriod] = useState('month');
  const [modal, setModal] = useState(false);
  const cur = user.currency;
  const p = PERIODS[period];

  const { data, error, reload } = useLoad(async () => {
    const [from, to] = p.range();
    const params = { from: iso(from), to: iso(to) };
    const [summary, trend, cats, recent, budgets] = await Promise.all([
      api('/analytics/summary', { params }),
      api('/analytics/trend', { params: { ...params, granularity: p.gran } }),
      api('/analytics/categories', { params }),
      api('/transactions', { params: { limit: 6 } }),
      api('/budgets'),
    ]);
    return { summary, trend, cats, recent: recent.items, budgets };
  }, [period]);

  const s = data?.summary;
  const hour = new Date().getHours();
  const hello = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const budgets = [...(data?.budgets || [])].sort((a, b) => budgetState(b).pct - budgetState(a).pct);

  return (
    <div className="space-y-6">
      <PageHead title={`${hello}, ${user.name.split(' ')[0]}`} sub="Here is where your money stands.">
        <PeriodTabs value={period} onChange={setPeriod} />
        <button className="btn-primary hidden sm:inline-flex" onClick={() => setModal(true)}>+ Add transaction</button>
      </PageHead>
      <ErrorNote msg={error} />

      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Balance" value={signedMoney(s?.balance, cur)} tone={s?.balance < 0 ? 'text-neg' : 'text-fg'} />
        <Stat label="Income" value={money(s?.income, cur)} tone="text-pos" />
        <Stat label="Spent" value={money(s?.expense, cur)} tone="text-neg" />
        <Stat label="Saved" value={`${s?.savingsRate ?? 0}%`} tone="text-brand" sub="of income" />
      </section>

      <section className="grid gap-4 lg:grid-cols-5">
        <div className="card p-5 lg:col-span-3">
          <h2 className="mb-2 text-base font-bold text-fg">Income vs spending</h2>
          <TrendChart data={data?.trend} gran={p.gran} currency={cur} />
        </div>
        <div className="card p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-bold text-fg">Budgets this month</h2>
            <Link to="/budgets" className="text-sm font-medium text-brand hover:underline">Manage</Link>
          </div>
          {budgets.length ? (
            <div className="space-y-4">{budgets.slice(0, 5).map((b) => <BudgetBar key={b._id} b={b} currency={cur} compact />)}</div>
          ) : (
            <Empty title="No budgets yet" hint="Set a monthly limit for a category to see what is left.">
              <Link to="/budgets" className="btn-primary mt-2">Set a limit</Link>
            </Empty>
          )}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <div className="card p-5">
          <h2 className="mb-4 text-base font-bold text-fg">Where it went</h2>
          <CategoryDonut data={data?.cats} currency={cur} />
        </div>
        <div className="card p-5">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-base font-bold text-fg">Latest activity</h2>
            <Link to="/transactions" className="text-sm font-medium text-brand hover:underline">See all</Link>
          </div>
          {data?.recent?.length ? (
            <ul className="divide-y divide-line">
              {data.recent.map((t) => (
                <li key={t._id} className="flex items-center gap-3 py-2.5">
                  <span className="grid h-10 w-10 place-items-center rounded-xl text-lg" style={{ background: catMeta(t.category).color + '22' }} aria-hidden="true">{catMeta(t.category).icon}</span>
                  <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium text-fg">{t.note || t.category}</p><p className="text-xs text-muted">{t.category} · {new Date(t.date).toLocaleDateString()}</p></div>
                  <span className={`num text-sm font-semibold ${t.type === 'income' ? 'text-pos' : 'text-fg'}`}>{t.type === 'income' ? '+' : '−'}{money(t.amount, cur)}</span>
                </li>
              ))}
            </ul>
          ) : <Empty title="Your ledger is empty" hint="Add your first expense or income to start tracking." />}
        </div>
      </section>

      <button onClick={() => setModal(true)} aria-label="Add transaction"
        className="btn-primary fixed bottom-24 right-5 z-40 h-14 w-14 !rounded-full text-2xl shadow-pop sm:hidden">+</button>
      {modal && <TxModal onClose={() => setModal(false)} onSaved={() => { setModal(false); reload(); }} />}
    </div>
  );
}
