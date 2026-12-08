export const CATEGORIES = {
  expense: [
    ['Food & Dining', '🍜', '#FF6B81'], ['Groceries', '🛒', '#FFB547'], ['Transport', '🚌', '#2DE2E6'],
    ['Housing', '🏠', '#7C5CFF'], ['Utilities', '💡', '#5BA8FF'], ['Health', '💊', '#3EF2A8'],
    ['Shopping', '🛍️', '#FF8AD8'], ['Entertainment', '🎬', '#B28CFF'], ['Education', '📚', '#6EE7F9'],
    ['Travel', '✈️', '#FFD36E'], ['Subscriptions', '🔁', '#9AA5FF'], ['Personal Care', '🧴', '#FF9F7A'], ['Other', '✨', '#8892B0'],
  ],
  income: [
    ['Salary', '💼', '#3EF2A8'], ['Business', '🏪', '#2DE2E6'], ['Freelance', '💻', '#7C5CFF'],
    ['Investments', '📈', '#FFB547'], ['Gift', '🎁', '#FF8AD8'], ['Other', '✨', '#8892B0'],
  ],
};
const ALL = [...CATEGORIES.expense, ...CATEGORIES.income];
export const catMeta = (name) => { const c = ALL.find((x) => x[0] === name); return { icon: c?.[1] || '✨', color: c?.[2] || '#8892B0' }; };

export const CURRENCIES = ['USD', 'EUR', 'GBP', 'INR', 'JPY', 'AUD', 'CAD', 'SGD', 'AED', 'BRL', 'MXN', 'ZAR', 'NGN', 'CNY', 'CHF'];
export const money = (n, cur = 'USD') =>
  new Intl.NumberFormat(undefined, { style: 'currency', currency: cur, maximumFractionDigits: 2 }).format(n || 0);

export const iso = (d) => new Date(d).toISOString();
export const dayInput = (d = new Date()) => new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);

// Period presets -> date range + chart granularity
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
