export const CATEGORIES = {
  expense: [
    ['Food & Dining', '🍜', '#F2735B'], ['Groceries', '🛒', '#E8A317'], ['Transport', '🚌', '#14A3C7'],
    ['Housing', '🏠', '#6A5CF0'], ['Utilities', '💡', '#3B82F6'], ['Health', '💊', '#10B981'],
    ['Shopping', '🛍️', '#E0559F'], ['Entertainment', '🎬', '#9B6BFF'], ['Education', '📚', '#0EA5B7'],
    ['Travel', '✈️', '#F59E0B'], ['Subscriptions', '🔁', '#7C86FF'], ['Personal Care', '🧴', '#F08A5D'], ['Other', '✨', '#8892B0'],
  ],
  income: [
    ['Salary', '💼', '#10B981'], ['Business', '🏪', '#14A3C7'], ['Freelance', '💻', '#6A5CF0'],
    ['Investments', '📈', '#E8A317'], ['Gift', '🎁', '#E0559F'], ['Other', '✨', '#8892B0'],
  ],
};
const ALL = [...CATEGORIES.expense, ...CATEGORIES.income];
export const catMeta = (name) => { const c = ALL.find((x) => x[0] === name); return { icon: c?.[1] || '✨', color: c?.[2] || '#8892B0' }; };

export const CURRENCIES = ['USD', 'EUR', 'GBP', 'INR', 'JPY', 'AUD', 'CAD', 'SGD', 'AED', 'BRL', 'MXN', 'ZAR', 'NGN', 'CNY', 'CHF'];
export const money = (n, cur = 'USD') =>
  new Intl.NumberFormat(undefined, { style: 'currency', currency: cur, maximumFractionDigits: 2 }).format(n || 0);
// Keeps the sign visible: 1000 -> "$1,000.00", -250 -> "−$250.00"
export const signedMoney = (n, cur = 'USD') => (n < 0 ? '−' : '') + money(Math.abs(n), cur);

const REGION_CUR = { IN: 'INR', US: 'USD', GB: 'GBP', AU: 'AUD', CA: 'CAD', JP: 'JPY', SG: 'SGD', AE: 'AED', BR: 'BRL', MX: 'MXN', ZA: 'ZAR', NG: 'NGN', CN: 'CNY', CH: 'CHF', DE: 'EUR', FR: 'EUR', ES: 'EUR', IT: 'EUR', NL: 'EUR', IE: 'EUR' };
export const guessCurrency = () => REGION_CUR[(navigator.language || '').split('-')[1]?.toUpperCase()] || 'USD';

export const iso = (d) => new Date(d).toISOString();
export const dayInput = (d = new Date()) => new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
export const daysLeftInMonth = () => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth() + 1, 0).getDate() - n.getDate(); };

export const PERIODS = {
  week:  { label: 'Week',  gran: 'day',   range: () => { const f = new Date(); f.setDate(f.getDate() - 6); f.setHours(0, 0, 0, 0); return [f, new Date()]; } },
  month: { label: 'Month', gran: 'day',   range: () => { const n = new Date(); return [new Date(n.getFullYear(), n.getMonth(), 1), n]; } },
  year:  { label: 'Year',  gran: 'month', range: () => { const n = new Date(); return [new Date(n.getFullYear(), 0, 1), n]; } },
  all:   { label: 'All',   gran: 'year',  range: () => [new Date(2000, 0, 1), new Date()] },
};

export const fmtTick = (d, gran) => {
  const x = new Date(d);
  if (gran === 'year') return String(x.getFullYear());
  if (gran === 'month') return x.toLocaleDateString(undefined, { month: 'short' });
  return x.toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
};

// Colours for SVG charts (CSS variables don't reach recharts props reliably)
export const PAL = {
  light: { grid: '#E6E9F2', axis: '#6B7390', pos: '#0E9464', neg: '#DE3A46', tipBg: '#FFFFFF', tipBorder: '#E2E5F0', tipText: '#0F172A' },
  dark:  { grid: '#252B46', axis: '#8D96B1', pos: '#34D399', neg: '#FF6B7A', tipBg: '#111528', tipBorder: '#252B46', tipText: '#ECEFF8' },
};

export const DEV = {
  name: import.meta.env.VITE_DEV_NAME, github: import.meta.env.VITE_DEV_GITHUB,
  linkedin: import.meta.env.VITE_DEV_LINKEDIN, email: import.meta.env.VITE_DEV_EMAIL,
};
