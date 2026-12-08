export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { display: ['Sora', 'sans-serif'], sans: ['Figtree', 'system-ui', 'sans-serif'] },
      colors: {
        ink: { 950: '#080A1C', 900: '#0C0F28', 800: '#131738', 700: '#1C2147' },
        aurora: '#7C5CFF', ion: '#2DE2E6', mint: '#3EF2A8', coral: '#FF6B81', amber: '#FFB547',
      },
    },
  },
  plugins: [],
};
