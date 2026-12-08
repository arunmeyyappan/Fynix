import { useState } from 'react';
import { api } from '../api';
import { useAuth } from '../auth';
import { CategoryDonut, Stat, TrendChart } from '../components/charts';
import { ErrorNote, PeriodTabs, useLoad } from '../components/ui';
import { PERIODS, catMeta, iso, money } from '../lib';

const GRANS = [['day', 'Daily'], ['week', 'Weekly'], ['month', 'Monthly'], ['year', 'Yearly']];

export default function Analytics() {
  const { user } = useAuth();
  const cur = user.currency;
  const [period, setPeriod] = useState('year');
  const [gran, setGran] = useState('month');
  const [catType, setCatType] = useState('expense');

  const { data, error } = useLoad(async () => {
    const [from, to] = PERIODS[period].range();
    const params = { from: iso(from), to: iso(to) };
    const [summary, trend, cats] = await Promise.all([
      api('/analytics/summary', { params }),
      api('/analytics/trend', { params: { ...params, granularity: gran } }),
      api('/analytics/categories', { params: { ...params, type: catType } }),
    ]);
    return { summary, trend, cats };
  }, [period, gran, catType]);

  const avg = data?.trend?.length ? data.summary.expense / data.trend.length : 0;
  const top = data?.cats?.[0];
  const pill = (on) => `chip border ${on ? 'border-ion bg-ion/15 text-ion' : 'border-white/10 text-slate-400 hover:text-white'}`;

  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-white sm:text-3xl">Insights</h1>
        <PeriodTabs value={period} onChange={setPeriod} />
      </header>
      <ErrorNote msg={error} />

      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat label="Net saved" value={money(data?.summary.balance, cur)} tone={data?.summary.balance < 0 ? 'text-coral' : 'text-mint'} />
        <Stat label="Savings rate" value={`${data?.summary.savingsRate ?? 0}%`} tone="text-ion" />
        <Stat label={`Avg spend per ${gran}`} value={money(avg, cur)} />
        <Stat label="Top category" value={top ? `${catMeta(top.category).icon} ${top.category}` : '—'} sub={top ? money(top.total, cur) : 'No data yet'} />
      </section>

      <section className="glass p-4">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-semibold text-white">Cash flow</h2>
          <div className="flex gap-1.5">{GRANS.map(([k, l]) => <button key={k} className={pill(gran === k)} onClick={() => setGran(k)}>{l}</button>)}</div>
        </div>
        <TrendChart data={data?.trend} gran={gran} currency={cur} kind="bar" />
      </section>

      <section className="glass p-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-semibold text-white">By category</h2>
          <div className="flex gap-1.5">{['expense', 'income'].map((t) => <button key={t} className={`${pill(catType === t)} capitalize`} onClick={() => setCatType(t)}>{t}</button>)}</div>
        </div>
        <CategoryDonut data={data?.cats} currency={cur} />
      </section>
    </div>
  );
}
