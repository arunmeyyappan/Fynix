import { NavLink, Outlet } from 'react-router-dom';
import Logo from './Logo';
import { useAuth } from '../auth';
import { CURRENCIES } from '../lib';

const NAV = [
  ['/', 'Overview', 'M3 12 12 3l9 9M5 10v10h14V10'],
  ['/transactions', 'Activity', 'M4 6h16M4 12h16M4 18h10'],
  ['/budgets', 'Budgets', 'M12 3v9l6.4 3.7M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0'],
  ['/analytics', 'Insights', 'M4 20V10M10 20V4M16 20v-7M22 20H2'],
];
const Icon = ({ d }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);

export default function Layout() {
  const { user, logout, setCurrency } = useAuth();
  const link = ({ isActive }) =>
    `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${isActive ? 'bg-white/10 text-white shadow-[inset_2px_0_0_#2DE2E6]' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`;

  return (
    <div className="mx-auto flex min-h-screen max-w-[1400px]">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col justify-between p-5 md:flex">
        <div className="space-y-8">
          <Logo />
          <nav className="space-y-1">
            {NAV.map(([to, label, d]) => (
              <NavLink key={to} to={to} end={to === '/'} className={link}><Icon d={d} />{label}</NavLink>
            ))}
          </nav>
        </div>
        <div className="glass space-y-3 p-4">
          <div className="flex items-center gap-3">
            {user.avatar ? <img src={user.avatar} alt="" className="h-9 w-9 rounded-full" referrerPolicy="no-referrer" />
              : <span className="grid h-9 w-9 place-items-center rounded-full bg-aurora/30 font-display text-sm text-white">{user.name[0]}</span>}
            <div className="min-w-0"><p className="truncate text-sm font-medium text-white">{user.name}</p><p className="truncate text-xs text-slate-400">{user.email}</p></div>
          </div>
          <select aria-label="Currency" className="input !py-2" value={user.currency} onChange={(e) => setCurrency(e.target.value)}>
            {CURRENCIES.map((c) => <option key={c}>{c}</option>)}
          </select>
          <button onClick={logout} className="btn-ghost w-full !py-2">Sign out</button>
        </div>
      </aside>

      <main className="min-w-0 flex-1 px-4 pb-28 pt-5 md:px-8 md:pb-10 md:pt-8">
        <div className="mb-5 flex items-center justify-between md:hidden">
          <Logo size={32} />
          <div className="flex items-center gap-2">
            <select aria-label="Currency" className="input !w-auto !py-1.5" value={user.currency} onChange={(e) => setCurrency(e.target.value)}>
              {CURRENCIES.map((c) => <option key={c}>{c}</option>)}
            </select>
            <button onClick={logout} className="btn-ghost !px-3 !py-1.5">Sign out</button>
          </div>
        </div>
        <Outlet />
      </main>

      <nav className="glass fixed inset-x-3 bottom-3 z-30 flex justify-around p-1.5 pb-[calc(0.375rem+env(safe-area-inset-bottom))] md:hidden">
        {NAV.map(([to, label, d]) => (
          <NavLink key={to} to={to} end={to === '/'}
            className={({ isActive }) => `flex flex-1 flex-col items-center gap-0.5 rounded-xl py-2 text-[11px] font-medium ${isActive ? 'bg-white/10 text-ion' : 'text-slate-400'}`}>
            <Icon d={d} />{label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
