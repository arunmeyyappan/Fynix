import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../auth';
import GoogleButton from '../components/GoogleButton';
import Logo from '../components/Logo';
import ThemeToggle from '../components/ThemeToggle';
import BudgetBar from '../components/BudgetBar';
import { ErrorNote } from '../components/ui';
import { CURRENCIES, guessCurrency } from '../lib';

export default function Auth({ mode }) {
  const { login, register } = useAuth();
  const signup = mode === 'signup';
  const [f, setF] = useState({ name: '', email: '', password: '', currency: guessCurrency() });
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault(); setBusy(true); setErr('');
    try { await (signup ? register(f) : login(f)); } catch (x) { setErr(x.message); setBusy(false); }
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-[1fr_1.05fr]">
      <aside className="relative hidden overflow-hidden bg-[#161A5E] p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#4B52FF]/40 blur-3xl" aria-hidden="true" />
        <Link to="/" className="relative inline-flex items-center gap-2.5">
          <img src="/logo.svg" width="34" height="34" alt="" /><span className="font-display text-xl font-bold">Fynix</span>
        </Link>
        <div className="relative max-w-md space-y-8">
          <h2 className="text-4xl font-bold leading-[1.1]">Set a limit. Spend. See what is left.</h2>
          <div className="space-y-5 rounded-2xl bg-white p-5 text-slate-900 shadow-2xl">
            <p className="text-sm font-semibold">Budgets this month</p>
            <BudgetBar compact currency="USD" b={{ category: 'Food & Dining', limit: 2000, spent: 1000 }} />
            <BudgetBar compact currency="USD" b={{ category: 'Transport', limit: 800, spent: 1050 }} />
          </div>
          <p className="text-sm text-white/70">Green while you are within the limit, red with a minus sign once you pass it.</p>
        </div>
        <p className="relative text-xs text-white/50">© {new Date().getFullYear()} Fynix</p>
      </aside>

      <main className="flex flex-col px-5 py-6 sm:px-10">
        <div className="flex items-center justify-between">
          <Link to="/" className="lg:invisible"><Logo size={30} /></Link>
          <ThemeToggle />
        </div>
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center gap-5 py-8">
          <div>
            <h1 className="text-3xl font-bold text-fg">{signup ? 'Create your account' : 'Welcome back'}</h1>
            <p className="mt-1 text-sm text-muted">{signup ? 'Start tracking in under a minute.' : 'Sign in to pick up where you left off.'}</p>
          </div>
          <GoogleButton mode={mode} onError={setErr} />
          <div className="flex items-center gap-3 text-xs text-muted"><span className="h-px flex-1 bg-line" />or with email<span className="h-px flex-1 bg-line" /></div>
          <form onSubmit={submit} className="space-y-3">
            {signup && <input className="input" placeholder="Full name" required value={f.name} onChange={set('name')} autoComplete="name" aria-label="Full name" />}
            <input className="input" type="email" placeholder="Email address" required value={f.email} onChange={set('email')} autoComplete="email" aria-label="Email" />
            <input className="input" type="password" placeholder={signup ? 'Password (8+ characters)' : 'Password'} required minLength={signup ? 8 : undefined} value={f.password} onChange={set('password')} autoComplete={signup ? 'new-password' : 'current-password'} aria-label="Password" />
            {signup && (
              <label className="block text-sm text-muted">Your currency
                <select className="input mt-1" value={f.currency} onChange={set('currency')}>{CURRENCIES.map((c) => <option key={c}>{c}</option>)}</select>
              </label>
            )}
            <ErrorNote msg={err} />
            <button className="btn-primary w-full !py-3" disabled={busy}>{busy ? 'Please wait…' : signup ? 'Create account' : 'Sign in'}</button>
          </form>
          <p className="text-center text-sm text-muted">
            {signup ? 'Already have an account?' : 'New to Fynix?'}{' '}
            <Link to={signup ? '/login' : '/signup'} className="font-semibold text-brand hover:underline">{signup ? 'Sign in' : 'Create an account'}</Link>
          </p>
        </div>
      </main>
    </div>
  );
}
