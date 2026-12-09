import { Link } from 'react-router-dom';
import Logo from '../components/Logo';
import ThemeToggle from '../components/ThemeToggle';
import BudgetBar from '../components/BudgetBar';
import { DEV } from '../lib';

const DEMO = [
  { category: 'Food & Dining', limit: 2000, spent: 1000 },
  { category: 'Groceries', limit: 3000, spent: 2550 },
  { category: 'Transport', limit: 800, spent: 1050 },
];
const WEEK = [38, 62, 45, 80, 55, 92, 40];

const FEATURES = [
  { t: 'Currencies', d: 'Fifteen currencies, formatted the way each one is written.', i: '🌍' },
  { t: 'Sign in your way', d: 'Continue with Google or use an email and password.', i: '🔑' },
  { t: 'Export anything', d: 'Download your activity as a CSV for tax time or a spreadsheet.', i: '📤' },
  { t: 'Every screen', d: 'A sidebar on desktop, a thumb-friendly dock on your phone.', i: '📱' },
];
const STEPS = [
  ['Log it', 'Add an expense or income in a few taps. Pick a category, an amount, done.'],
  ['Set limits', 'Give each category a monthly limit, like 2,000 for food.'],
  ['See what is left', 'Fynix subtracts as you spend and shows the remainder, even when it is below zero.'],
];

function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link to="/" aria-label="Fynix home"><Logo /></Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-muted md:flex" aria-label="Sections">
          <a href="#features" className="hover:text-fg">Features</a>
          <a href="#how" className="hover:text-fg">How it works</a>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link to="/login" className="btn-ghost hidden sm:inline-flex">Sign in</Link>
          <Link to="/signup" className="btn-primary">Get started</Link>
        </div>
      </div>
    </header>
  );
}

function Preview() {
  return (
    <div className="card relative space-y-5 p-5 shadow-pop sm:p-6" aria-label="Product preview">
      <div className="flex items-center justify-between">
        <div><p className="text-xs text-muted">Balance this month</p><p className="num font-display text-3xl font-bold text-fg">$1,400.00</p></div>
        <span className="rounded-full bg-pos/10 px-3 py-1 text-xs font-semibold text-pos">23% saved</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-sunken p-3"><p className="text-xs text-muted">Income</p><p className="num font-semibold text-pos">$6,000</p></div>
        <div className="rounded-xl bg-sunken p-3"><p className="text-xs text-muted">Spent</p><p className="num font-semibold text-neg">$4,600</p></div>
      </div>
      <div className="flex h-16 items-end gap-2" aria-hidden="true">
        {WEEK.map((h, i) => <div key={i} className="flex-1 rounded-t-md bg-brand" style={{ height: `${h}%`, opacity: i === 5 ? 1 : 0.3 }} />)}
      </div>
      <div className="space-y-4 border-t border-line pt-4">
        <p className="text-sm font-semibold text-fg">Budgets</p>
        {DEMO.map((b) => <BudgetBar key={b.category} b={b} currency="USD" compact />)}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main>
        <section className="hero-glow">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-14 lg:grid-cols-[1.05fr_1fr] lg:pb-28 lg:pt-20">
            <div className="space-y-7">
              <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-semibold text-muted shadow-card">
                <span className="h-2 w-2 rounded-full bg-pos" aria-hidden="true" /> Expense and income tracking with category budgets
              </p>
              <h1 className="text-balance text-[2.6rem] font-bold leading-[1.04] text-fg sm:text-6xl">Know what is left <span className="text-brand">before you spend it.</span></h1>
              <p className="max-w-lg text-lg leading-relaxed text-muted">Track income and spending, give every category a monthly limit, and see exactly how much remains. Go over, and you will see that too, in red.</p>
              <div className="flex flex-wrap gap-3">
                <Link to="/signup" className="btn-primary !px-6 !py-3.5 text-base">Create free account</Link>
                <Link to="/login" className="btn-outline !px-6 !py-3.5 text-base">Sign in</Link>
              </div>
              <p className="text-sm text-muted">Works with Google sign-in · 15 currencies · Daily to yearly insights</p>
            </div>
            <Preview />
          </div>
        </section>

        <section id="features" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-semibold text-brand">Features</p>
            <h2 className="text-3xl font-bold text-fg sm:text-4xl">Everything a monthly budget needs, nothing it does not.</h2>
          </div>
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            <div className="card space-y-5 p-7 lg:col-span-2">
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-fg">A limit for every category</h3>
                <p className="max-w-xl text-muted">Set 2,000 for Food. Spend 1,000 and Fynix shows 1,000 left. Spend 2,300 and it shows −300, so a small overshoot is never a surprise at month end.</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {[['On track', '$1,000.00', 'text-pos bg-pos/10'], ['Near limit', '$150.00', 'text-warn bg-warn/10'], ['Over budget', '−$300.00', 'text-neg bg-neg/10']].map(([l, v, c]) => (
                  <div key={l} className={`rounded-xl p-4 ${c}`}><p className="text-xs font-semibold">{l}</p><p className="num mt-1 font-display text-2xl font-bold">{v}</p></div>
                ))}
              </div>
            </div>
            <div className="card space-y-4 p-7">
              <h3 className="text-xl font-bold text-fg">Insights, daily to yearly</h3>
              <p className="text-sm text-muted">Switch between day, week, month and year to see where your money actually goes.</p>
              <svg viewBox="0 0 200 70" className="w-full" role="img" aria-label="Sample spending chart">
                {[18, 34, 26, 48, 38, 60, 44, 66].map((h, i) => <rect key={i} x={i * 25 + 4} y={70 - h} width="16" height={h} rx="4" fill="rgb(var(--brand))" opacity={i === 7 ? 1 : 0.3} />)}
              </svg>
            </div>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((f) => (
              <div key={f.t} className="card space-y-2 p-6">
                <span className="text-2xl" aria-hidden="true">{f.i}</span>
                <h3 className="text-lg font-bold text-fg">{f.t}</h3>
                <p className="text-sm text-muted">{f.d}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="how" className="scroll-mt-20 border-y border-line bg-surface">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <h2 className="max-w-xl text-3xl font-bold text-fg sm:text-4xl">Three steps to a calmer month.</h2>
            <ol className="mt-10 grid gap-6 md:grid-cols-3">
              {STEPS.map(([t, d], i) => (
                <li key={t} className="space-y-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-brand font-display text-lg font-bold text-on-brand">{i + 1}</span>
                  <h3 className="text-xl font-bold text-fg">{t}</h3>
                  <p className="text-muted">{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-20">
          <div className="relative overflow-hidden rounded-3xl bg-[#161A5E] px-6 py-14 text-center text-white sm:px-12">
            <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#4B52FF]/40 blur-3xl" aria-hidden="true" />
            <div className="relative mx-auto max-w-xl space-y-5">
              <h2 className="text-3xl font-bold sm:text-4xl">Start with this month.</h2>
              <p className="text-white/75">Create an account, set a couple of limits, and let Fynix keep the count.</p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link to="/signup" className="btn bg-white !px-6 !py-3.5 text-base text-[#161A5E] hover:bg-white/90">Create free account</Link>
                <Link to="/login" className="btn border border-white/30 !px-6 !py-3.5 text-base text-white hover:bg-white/10">Sign in</Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-muted">
          <div className="flex items-center gap-4"><Logo size={26} /><span>© {new Date().getFullYear()} Fynix</span></div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {DEV.name && <span>Built by <span className="font-medium text-fg">{DEV.name}</span></span>}
            {DEV.github && <a className="hover:text-fg" href={DEV.github} target="_blank" rel="noopener noreferrer">GitHub</a>}
            {DEV.linkedin && <a className="hover:text-fg" href={DEV.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>}
            {DEV.email && <a className="hover:text-fg" href={`mailto:${DEV.email}`}>{DEV.email}</a>}
          </div>
        </div>
      </footer>
    </div>
  );
}
