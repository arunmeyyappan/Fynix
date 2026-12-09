import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useTheme } from '../theme';
import { PAL, catMeta, fmtTick, money } from '../lib';
import { Empty } from './ui';

const usePal = () => PAL[useTheme().theme] || PAL.light;
const tip = (P) => ({
  contentStyle: { background: P.tipBg, border: `1px solid ${P.tipBorder}`, borderRadius: 12, color: P.tipText, fontSize: 13, boxShadow: '0 8px 24px rgba(15,23,42,.12)' },
  labelStyle: { color: P.axis },
});

export function TrendChart({ data, gran, currency, kind = 'area' }) {
  const P = usePal();
  if (!data?.length) return <Empty title="No activity in this period" hint="Add a transaction and your trend will appear here." />;
  const axis = { stroke: P.axis, fontSize: 12, tickLine: false, axisLine: false };
  const Chart = kind === 'bar' ? BarChart : AreaChart;
  return (
    <ResponsiveContainer width="100%" height={260}>
      <Chart data={data} margin={{ left: -10, right: 4, top: 8 }}>
        <defs>
          <linearGradient id="gi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={P.pos} stopOpacity=".28" /><stop offset="1" stopColor={P.pos} stopOpacity="0" /></linearGradient>
          <linearGradient id="ge" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={P.neg} stopOpacity=".24" /><stop offset="1" stopColor={P.neg} stopOpacity="0" /></linearGradient>
        </defs>
        <CartesianGrid stroke={P.grid} vertical={false} />
        <XAxis dataKey="date" tickFormatter={(d) => fmtTick(d, gran)} {...axis} minTickGap={24} />
        <YAxis {...axis} width={56} tickFormatter={(v) => new Intl.NumberFormat(undefined, { notation: 'compact' }).format(v)} />
        <Tooltip {...tip(P)} labelFormatter={(d) => fmtTick(d, gran)} formatter={(v, n) => [money(v, currency), n]} cursor={{ stroke: P.grid }} />
        {kind === 'bar' ? (
          <>
            <Bar dataKey="income" name="Income" fill={P.pos} radius={[6, 6, 0, 0]} />
            <Bar dataKey="expense" name="Expense" fill={P.neg} radius={[6, 6, 0, 0]} />
          </>
        ) : (
          <>
            <Area dataKey="income" name="Income" type="monotone" stroke={P.pos} strokeWidth={2} fill="url(#gi)" />
            <Area dataKey="expense" name="Expense" type="monotone" stroke={P.neg} strokeWidth={2} fill="url(#ge)" />
          </>
        )}
      </Chart>
    </ResponsiveContainer>
  );
}

export function CategoryDonut({ data, currency }) {
  const P = usePal();
  if (!data?.length) return <Empty title="Nothing categorised yet" hint="Your split appears once you log a transaction." />;
  const total = data.reduce((s, d) => s + d.total, 0);
  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row">
      <div className="relative h-44 w-44 shrink-0">
        <ResponsiveContainer>
          <PieChart>
            <Pie data={data} dataKey="total" nameKey="category" innerRadius={58} outerRadius={80} paddingAngle={3} stroke="none">
              {data.map((d) => <Cell key={d.category} fill={catMeta(d.category).color} />)}
            </Pie>
            <Tooltip {...tip(P)} formatter={(v) => money(v, currency)} />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
          <div><p className="text-[11px] text-muted">Total</p><p className="num font-display text-sm font-bold text-fg">{money(total, currency)}</p></div>
        </div>
      </div>
      <ul className="w-full space-y-2.5">
        {data.slice(0, 6).map((d) => (
          <li key={d.category} className="flex items-center justify-between gap-3 text-sm">
            <span className="flex min-w-0 items-center gap-2"><span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: catMeta(d.category).color }} /><span className="truncate text-fg">{d.category}</span></span>
            <span className="num shrink-0 text-muted">{d.share}% · <span className="font-medium text-fg">{money(d.total, currency)}</span></span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Stat({ label, value, tone = 'text-fg', sub }) {
  return (
    <div className="card p-4">
      <p className="text-sm text-muted">{label}</p>
      <p className={`num mt-1 font-display text-2xl font-bold ${tone}`}>{value}</p>
      {sub && <p className="mt-1 text-xs text-muted">{sub}</p>}
    </div>
  );
}
