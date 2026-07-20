/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      // Semantic tokens — resolved from CSS variables so they switch
      // automatically between light and dark themes (see index.css).
      colors: {
        canvas: 'var(--canvas)',
        surface: 'var(--surface)',
        elevated: 'var(--elevated)',
        content: 'var(--content)',
        muted: 'var(--muted)',
        line: 'var(--line)',
        brand: 'var(--brand)',
        'brand-strong': 'var(--brand-strong)',
      },
      boxShadow: {
        node: '0 6px 20px var(--shadow)',
        'node-hover': '0 12px 30px var(--shadow-strong)',
        panel: '0 4px 16px var(--shadow)',
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
};
