import { catMeta, money, signedMoney } from '../lib';

export function budgetState(b) {
  const left = b.limit - b.spent;
  const pct = b.limit > 0 ? (b.spent / b.limit) * 100 : b.spent > 0 ? 100 : 0;
  return { left, pct, over: left < 0, near: left >= 0 && pct >= 80 };
}
const T = {
  pos:  { text: 'text-pos', bar: 'bg-pos', badge: 'bg-pos/10 text-pos' },
  warn: { text: 'text-warn', bar: 'bg-warn', badge: 'bg-warn/10 text-warn' },
  neg:  { text: 'text-neg', bar: 'bg-neg', badge: 'bg-neg/10 text-neg' },
};

// One category budget. The remaining amount is signed: positive while within the limit, negative once over.
export default function BudgetBar({ b, currency, compact = false, actions }) {
  const s = budgetState(b);
  const t = T[s.over ? 'neg' : s.near ? 'warn' : 'pos'];
  const m = catMeta(b.category);
  const bar = (
    <div className="h-2 overflow-hidden rounded-full bg-sunken" role="progressbar" aria-label={`${b.category} budget used`} aria-valuenow={Math.min(100, Math.round(s.pct))} aria-valuemin={0} aria-valuemax={100}>
      <div className={`bar-grow h-full rounded-full ${t.bar}`} style={{ width: `${Math.min(100, s.pct)}%` }} />
    </div>
  );

  if (compact) {
    return (
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-3 text-sm">
          <span className="flex min-w-0 items-center gap-2 font-medium text-fg"><span aria-hidden="true">{m.icon}</span><span className="truncate">{b.category}</span></span>
          <span className={`num shrink-0 font-semibold ${t.text}`}>{signedMoney(s.left, currency)}</span>
        </div>
        {bar}
      </div>
    );
  }
  return (
    <div className="card space-y-4 p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="flex min-w-0 items-center gap-2.5 font-semibold text-fg">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-lg" style={{ background: m.color + '22' }} aria-hidden="true">{m.icon}</span>
          <span className="truncate">{b.category}</span>
        </span>
        <div className="flex shrink-0 items-center gap-0.5">{actions}</div>
      </div>
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className={`num font-display text-3xl font-bold ${t.text}`}>{signedMoney(s.left, currency)}</p>
          <p className="text-sm text-muted">{s.over ? 'over the limit' : 'remaining'}</p>
        </div>
        <span className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${t.badge}`}>{s.over ? 'Over budget' : s.near ? 'Near limit' : 'On track'}</span>
      </div>
      <div className="space-y-2">
        {bar}
        <div className="num flex justify-between text-xs text-muted">
          <span>Spent {money(b.spent, currency)}</span><span>Limit {money(b.limit, currency)} · {Math.round(s.pct)}%</span>
        </div>
      </div>
    </div>
  );
}
