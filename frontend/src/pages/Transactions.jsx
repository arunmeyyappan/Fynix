import { useState } from 'react';
import { api } from '../api';
import { useAuth } from '../auth';
import TxModal from '../components/TxModal';
import { Empty, ErrorNote, useLoad } from '../components/ui';
import { CATEGORIES, catMeta, money } from '../lib';

const allCats = [...new Set([...CATEGORIES.expense, ...CATEGORIES.income].map((c) => c[0]))];

export default function Transactions() {
  const { user } = useAuth();
  const [filters, setFilters] = useState({ type: '', category: '', q: '', from: '', to: '' });
  const [page, setPage] = useState(1);
  const [modal, setModal] = useState(null); // null | 'new' | tx
  const set = (k, v) => { setFilters((f) => ({ ...f, [k]: v })); setPage(1); };

  const { data, error, reload } = useLoad(() => api('/transactions', { params: { ...filters, page, limit: 25 } }), [JSON.stringify(filters), page]);

  const remove = async (t) => {
    if (!confirm(`Delete "${t.note || t.category}"? This cannot be undone.`)) return;
    await api(`/transactions/${t._id}`, { method: 'DELETE' }); reload();
  };

  const exportCsv = async () => {
    const all = await api('/transactions', { params: { ...filters, limit: 500 } });
    const rows = [['Date', 'Type', 'Category', 'Amount', 'Method', 'Note'], ...all.items.map((t) => [t.date.slice(0, 10), t.type, t.category, t.amount, t.method, (t.note || '').replace(/"/g, '""')])];
    const csv = rows.map((r) => r.map((c) => `"${c}"`).join(',')).join('\n');
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(new Blob([csv], { type: 'text/csv' })), download: 'fynix-transactions.csv' });
    a.click(); URL.revokeObjectURL(a.href);
  };

  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-white sm:text-3xl">Activity</h1>
        <div className="flex gap-2">
          <button className="btn-ghost" onClick={exportCsv}>Export CSV</button>
          <button className="btn-primary" onClick={() => setModal('new')}>Add transaction</button>
        </div>
      </header>

      <div className="glass grid gap-2 p-3 sm:grid-cols-2 lg:grid-cols-5">
        <input className="input" placeholder="Search notes" value={filters.q} onChange={(e) => set('q', e.target.value)} aria-label="Search notes" />
        <select className="input" value={filters.type} onChange={(e) => set('type', e.target.value)} aria-label="Type">
          <option value="">All types</option><option value="expense">Expenses</option><option value="income">Income</option>
        </select>
        <select className="input" value={filters.category} onChange={(e) => set('category', e.target.value)} aria-label="Category">
          <option value="">All categories</option>{allCats.map((c) => <option key={c}>{c}</option>)}
        </select>
        <input className="input" type="date" value={filters.from} onChange={(e) => set('from', e.target.value && new Date(e.target.value).toISOString())} aria-label="From date" />
        <input className="input" type="date" onChange={(e) => set('to', e.target.value && new Date(e.target.value + 'T23:59:59').toISOString())} aria-label="To date" />
      </div>

      <ErrorNote msg={error} />
      <div className="glass p-2 sm:p-4">
        {data?.items?.length ? (
          <ul className="divide-y divide-white/5">
            {data.items.map((t) => (
              <li key={t._id} className="group flex items-center gap-3 px-2 py-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-lg" style={{ background: catMeta(t.category).color + '22' }}>{catMeta(t.category).icon}</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-white">{t.note || t.category}</p>
                  <p className="text-xs capitalize text-slate-400">{t.category} · {t.method} · {new Date(t.date).toLocaleDateString()}</p>
                </div>
                <span className={`text-sm font-semibold ${t.type === 'income' ? 'text-mint' : 'text-slate-100'}`}>{t.type === 'income' ? '+' : '−'}{money(t.amount, user.currency)}</span>
                <div className="flex gap-1">
                  <button className="rounded-lg px-2 py-1 text-xs text-slate-400 hover:bg-white/10 hover:text-white" onClick={() => setModal(t)}>Edit</button>
                  <button className="rounded-lg px-2 py-1 text-xs text-slate-400 hover:bg-coral/15 hover:text-coral" onClick={() => remove(t)}>Delete</button>
                </div>
              </li>
            ))}
          </ul>
        ) : <Empty title="No transactions found" hint="Change your filters, or add a new transaction." />}
        {data?.pages > 1 && (
          <div className="flex items-center justify-center gap-3 pt-3 text-sm">
            <button className="btn-ghost !py-1.5" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
            <span className="text-slate-400">Page {page} of {data.pages}</span>
            <button className="btn-ghost !py-1.5" disabled={page >= data.pages} onClick={() => setPage(page + 1)}>Next</button>
          </div>
        )}
      </div>
      {modal && <TxModal tx={modal === 'new' ? null : modal} onClose={() => setModal(null)} onSaved={() => { setModal(null); reload(); }} />}
    </div>
  );
}
