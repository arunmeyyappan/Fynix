import { useEffect, useRef, useState } from 'react';
import { useAuth } from '../auth';
import Logo from '../components/Logo';
import { ErrorNote } from '../components/ui';

const GID = import.meta.env.VITE_GOOGLE_CLIENT_ID;

export default function Login() {
  const { login, register, google } = useAuth();
  const [mode, setMode] = useState('login');
  const [f, setF] = useState({ name: '', email: '', password: '' });
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const btn = useRef(null);

  useEffect(() => {
    if (!GID) return;
    const s = document.createElement('script');
    s.src = 'https://accounts.google.com/gsi/client';
    s.async = true;
    s.onload = () => {
      window.google.accounts.id.initialize({ client_id: GID, callback: (r) => google(r.credential).catch((e) => setErr(e.message)) });
      window.google.accounts.id.renderButton(btn.current, { theme: 'filled_black', size: 'large', shape: 'pill', width: 320, text: 'continue_with' });
    };
    document.body.appendChild(s);
    return () => s.remove();
  }, []);

  const submit = async (e) => {
    e.preventDefault(); setBusy(true); setErr('');
    try { await (mode === 'login' ? login(f) : register(f)); } catch (x) { setErr(x.message); setBusy(false); }
  };
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  return (
    <div className="mx-auto grid min-h-screen max-w-6xl items-center gap-10 px-5 py-10 lg:grid-cols-[1.1fr_1fr]">
      <section className="space-y-6">
        <Logo size={44} />
        <h1 className="max-w-lg text-4xl font-bold leading-[1.1] text-white sm:text-5xl">Every rupee, dollar and euro, in orbit.</h1>
        <p className="max-w-md text-slate-400">Log spending in seconds, see it by day, week, month and year, and keep each category inside the budget you set.</p>
        <ul className="grid max-w-md gap-2 text-sm text-slate-300 sm:grid-cols-2">
          {['15 currencies', 'Category budgets', 'Day to year insights', 'CSV export'].map((t) => (
            <li key={t} className="glass px-3.5 py-2.5">{t}</li>
          ))}
        </ul>
      </section>

      <section className="glass mx-auto w-full max-w-md space-y-4 p-6">
        <h2 className="text-xl font-semibold text-white">{mode === 'login' ? 'Welcome back' : 'Create your account'}</h2>
        {GID && <><div ref={btn} className="flex justify-center" /><p className="text-center text-xs text-slate-500">or use your email</p></>}
        <form onSubmit={submit} className="space-y-3">
          {mode === 'register' && <input className="input" placeholder="Your name" required value={f.name} onChange={set('name')} autoComplete="name" />}
          <input className="input" type="email" placeholder="Email" required value={f.email} onChange={set('email')} autoComplete="email" />
          <input className="input" type="password" placeholder="Password (8+ characters)" required minLength={8} value={f.password} onChange={set('password')} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} />
          <ErrorNote msg={err} />
          <button className="btn-primary w-full" disabled={busy}>{busy ? 'Please wait…' : mode === 'login' ? 'Sign in' : 'Create account'}</button>
        </form>
        <button className="w-full text-center text-sm text-slate-400 hover:text-white" onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setErr(''); }}>
          {mode === 'login' ? 'New here? Create an account' : 'Already have an account? Sign in'}
        </button>
      </section>
    </div>
  );
}
