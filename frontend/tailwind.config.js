const c = (v) => `rgb(var(--${v}) / <alpha-value>)`;
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        bg: c('bg'), surface: c('surface'), sunken: c('sunken'), line: c('line'),
        fg: c('fg'), muted: c('muted'), brand: c('brand'), 'on-brand': c('on-brand'),
        pos: c('pos'), neg: c('neg'), warn: c('warn'),
      },
      boxShadow: { card: 'var(--shadow)', pop: 'var(--shadow-pop)' },
    },
  },
  plugins: [],
};
