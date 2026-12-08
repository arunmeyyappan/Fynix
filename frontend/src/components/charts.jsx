import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { catMeta, fmtTick, money } from '../lib';
import { Empty, tooltipStyle } from './ui';

const axis = { stroke: '#64748b', fontSize: 12, tickLine: false, axisLine: false };

export function TrendChart({ data, gran, currency, kind = 'area' }) {
  if (!data?.length) return <Empty title="No activity in this period" hint="Add a transaction and your trend will light up here." />;
  const Chart = kind === 'bar' ? BarChart : AreaChart;
  return (
    <ResponsiveContainer width="100%" height={260}>
      <Chart data={data} margin={{ left: -10, right: 4, top: 8 }}>
        <defs>
          <linearGradient id="gi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3EF2A8" stopOpacity=".4" /><stop offset="1" stopColor="#3EF2A8" stopOpacity="0" /></linearGradient>
          <linearGradient id="ge" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FF6B81" stopOpacity=".4" /><stop offset="1" stopColor="#FF6B81" stopOpacity="0" /></linearGradient>
        </defs>
        <CartesianGrid stroke="rgba(255,255,255,.06)" vertical={false} />
        <XAxis dataKey="date" tickFormatter={(d) => fmtTick(d, gran)} {...axis} minTickGap={24} />
        <YAxis {...axis} width={56} tickFormatter={(v) => new Intl.NumberFormat(undefined, { notation: 'compact' }).format(v)} />
        <Tooltip {...tooltipStyle} labelFormatter={(d) => fmtTick(d, gran)} formatter={(v, n) => [money(v, currency), n]} cursor={{ stroke: 'rgba(255,255,255,.15)' }} />
        {kind === 'bar' ? (
          <>
            <Bar dataKey="income" name="Income" fill="#3EF2A8" radius={[6, 6, 0, 0]} />
            <Bar dataKey="expense" name="Expense" fill="#FF6B81" radius={[6, 6, 0, 0]} />
          </>
        ) : (
          <>
            <Area dataKey="income" name="Income" type="monotone" stroke="#3EF2A8" strokeWidth={2} fill="url(#gi)" />
            <Area dataKey="expense" name="Expense" type="monotone" stroke="#FF6B81" strokeWidth={2} fill="url(#ge)" />
          </>
        )}
      </Chart>
    </ResponsiveContainer>
  );
}

export function CategoryDonut({ data, currency }) {
  if (!data?.length) return <Empty title="Nothing categorised yet" hint="Your spending split appears once you log an expense." />;
  const total = data.reduce((s, d) => s + d.total, 0);
  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row">
      <div className="relative h-44 w-44 shrink-0">
        <ResponsiveContainer>
          <PieChart>
            <Pie data={data} dataKey="total" nameKey="category" innerRadius={58} outerRadius={80} paddingAngle={3} stroke="none">
              {data.map((d) => <Cell key={d.category} fill={catMeta(d.category).color} />)}
            </Pie>
            <Tooltip {...tooltipStyle} formatter={(v) => money(v, currency)} />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
          <div><p className="text-[11px] text-slate-400">Total</p><p className="font-display text-sm font-semibold text-white">{money(total, currency)}</p></div>
        </div>
      </div>
      <ul className="w-full space-y-2">
        {data.slice(0, 6).map((d) => (
          <li key={d.category} className="flex items-center justify-between gap-3 text-sm">
            <span className="flex min-w-0 items-center gap-2"><span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: catMeta(d.category).color }} /><span className="truncate">{d.category}</span></span>
            <span className="shrink-0 text-slate-400">{d.share}% · <span className="text-slate-200">{money(d.total, currency)}</span></span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Stat({ label, value, tone = 'text-white', sub }) {
  return (
    <div className="glass p-4">
      <p className="text-sm text-slate-400">{label}</p>
      <p className={`mt-1 font-display text-2xl font-semibold ${tone}`}>{value}</p>
      {sub && <p className="mt-1 text-xs text-slate-400">{sub}</p>}
    </div>
  );
}
