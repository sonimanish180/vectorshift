/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1C2536',
        panel: '#29354d',
        surface: '#F4F5FB',
        brand: {
          DEFAULT: '#6366F1',
          dark: '#4F46E5',
        },
      },
      boxShadow: {
        node: '0 6px 20px rgba(28,37,54,0.10)',
        'node-hover': '0 10px 28px rgba(28,37,54,0.16)',
        chip: '0 2px 6px rgba(28,37,54,0.08)',
        'chip-hover': '0 6px 16px rgba(28,37,54,0.16)',
        panel: '0 4px 16px rgba(28,37,54,0.06)',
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
