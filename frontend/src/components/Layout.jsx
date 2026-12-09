import { NavLink, Outlet } from 'react-router-dom';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';
import { useAuth } from '../auth';
import { CURRENCIES, DEV } from '../lib';

const NAV = [
  ['/dashboard', 'Overview', 'M3 12 12 3l9 9M5 10v10h14V10'],
  ['/transactions', 'Activity', 'M4 6h16M4 12h16M4 18h10'],
  ['/budgets', 'Budgets', 'M12 3v9l6.4 3.7M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0'],
  ['/analytics', 'Insights', 'M4 20V10M10 20V4M16 20v-7M22 20H2'],
];
const Icon = ({ d }) => (
  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);

export default function Layout() {
  const { user, logout, setCurrency } = useAuth();
  const link = ({ isActive }) =>
    `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${isActive ? 'bg-brand/10 text-brand' : 'text-muted hover:bg-sunken hover:text-fg'}`;
  const Currency = ({ className = '' }) => (
    <select aria-label="Currency" className={`input ${className}`} value={user.currency} onChange={(e) => setCurrency(e.target.value)}>
      {CURRENCIES.map((c) => <option key={c}>{c}</option>)}
    </select>
  );

  return (
    <div className="min-h-screen md:flex">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col justify-between border-r border-line bg-surface p-5 md:flex">
        <div className="space-y-8">
          <Logo />
          <nav className="space-y-1" aria-label="Main">
            {NAV.map(([to, label, d]) => <NavLink key={to} to={to} className={link}><Icon d={d} />{label}</NavLink>)}
          </nav>
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-2"><Currency className="!py-2" /><ThemeToggle /></div>
          <div className="flex items-center gap-3 rounded-xl bg-sunken p-3">
            {user.avatar ? <img src={user.avatar} alt="" className="h-9 w-9 rounded-full" referrerPolicy="no-referrer" />
              : <span className="grid h-9 w-9 place-items-center rounded-full bg-brand/15 font-display text-sm font-bold text-brand">{user.name[0]}</span>}
            <div className="min-w-0"><p className="truncate text-sm font-semibold text-fg">{user.name}</p><p className="truncate text-xs text-muted">{user.email}</p></div>
          </div>
          <button onClick={logout} className="btn-outline w-full !py-2">Sign out</button>
          {DEV.name && <p className="text-center text-xs text-muted">Built by {DEV.name}</p>}
        </div>
      </aside>

      <main className="min-w-0 flex-1 px-4 pb-28 pt-4 md:px-8 md:pb-10 md:pt-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-5 flex items-center justify-between md:hidden">
            <Logo size={30} />
            <div className="flex items-center gap-2">
              <Currency className="!w-auto !py-2" />
              <ThemeToggle className="!h-10" />
              <button onClick={logout} className="btn-outline !px-3 !py-2">Sign out</button>
            </div>
          </div>
          <Outlet />
        </div>
      </main>

      <nav aria-label="Main" className="card fixed inset-x-3 bottom-3 z-30 flex justify-around p-1.5 pb-[calc(0.375rem+env(safe-area-inset-bottom))] shadow-pop md:hidden">
        {NAV.map(([to, label, d]) => (
          <NavLink key={to} to={to}
            className={({ isActive }) => `flex flex-1 flex-col items-center gap-0.5 rounded-xl py-2 text-[11px] font-medium ${isActive ? 'bg-brand/10 text-brand' : 'text-muted'}`}>
            <Icon d={d} />{label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
