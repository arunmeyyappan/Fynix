import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import { useAuth } from '../auth';
import { CategoryDonut, Stat, TrendChart } from '../components/charts';
import TxModal from '../components/TxModal';
import { Empty, ErrorNote, PeriodTabs, useLoad } from '../components/ui';
import { PERIODS, catMeta, iso, money } from '../lib';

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
  const alerts = (data?.budgets || []).filter((b) => b.limit > 0 && b.spent / b.limit >= 0.8);

  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-white sm:text-3xl">{hello}, {user.name.split(' ')[0]}</h1>
          <p className="text-sm text-slate-400">Here is where your money stands.</p>
        </div>
        <div className="flex items-center gap-2">
          <PeriodTabs value={period} onChange={setPeriod} />
          <button className="btn-primary hidden sm:inline-flex" onClick={() => setModal(true)}>Add transaction</button>
        </div>
      </header>

      <ErrorNote msg={error} />

      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Balance" value={money(s?.balance, cur)} tone={s?.balance < 0 ? 'text-coral' : 'text-white'} />
        <Stat label="Income" value={money(s?.income, cur)} tone="text-mint" />
        <Stat label="Spent" value={money(s?.expense, cur)} tone="text-coral" />
        <Stat label="Saved" value={`${s?.savingsRate ?? 0}%`} tone="text-ion" sub="of income" />
      </section>

      {alerts.length > 0 && (
        <div className="glass flex flex-wrap items-center gap-x-4 gap-y-1 border-amber/30 px-4 py-3 text-sm">
          <span className="font-medium text-amber">Budget check</span>
          {alerts.map((b) => <span key={b._id} className="text-slate-300">{catMeta(b.category).icon} {b.category} is at {Math.round((b.spent / b.limit) * 100)}%</span>)}
        </div>
      )}

      <section className="grid gap-4 lg:grid-cols-5">
        <div className="glass p-4 lg:col-span-3">
          <h2 className="mb-2 text-base font-semibold text-white">Income vs spending</h2>
          <TrendChart data={data?.trend} gran={p.gran} currency={cur} />
        </div>
        <div className="glass p-4 lg:col-span-2">
          <h2 className="mb-3 text-base font-semibold text-white">Where it went</h2>
          <CategoryDonut data={data?.cats} currency={cur} />
        </div>
      </section>

      <section className="glass p-4">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-base font-semibold text-white">Latest activity</h2>
          <Link to="/transactions" className="text-sm text-ion hover:underline">See all</Link>
        </div>
        {data?.recent?.length ? (
          <ul className="divide-y divide-white/5">
            {data.recent.map((t) => (
              <li key={t._id} className="flex items-center gap-3 py-2.5">
                <span className="grid h-10 w-10 place-items-center rounded-xl text-lg" style={{ background: catMeta(t.category).color + '22' }}>{catMeta(t.category).icon}</span>
                <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium text-white">{t.note || t.category}</p><p className="text-xs text-slate-400">{t.category} · {new Date(t.date).toLocaleDateString()}</p></div>
                <span className={`text-sm font-semibold ${t.type === 'income' ? 'text-mint' : 'text-slate-100'}`}>{t.type === 'income' ? '+' : '−'}{money(t.amount, cur)}</span>
              </li>
            ))}
          </ul>
        ) : <Empty title="Your ledger is empty" hint="Add your first expense or income to start tracking." />}
      </section>

      <button onClick={() => setModal(true)} aria-label="Add transaction"
        className="btn-primary fixed bottom-24 right-5 z-40 h-14 w-14 !rounded-full text-2xl shadow-lg shadow-aurora/40 sm:hidden">+</button>
      {modal && <TxModal onClose={() => setModal(false)} onSaved={() => { setModal(false); reload(); }} />}
    </div>
  );
}
