/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{js,jsx}'],
  corePlugins: { preflight: false },
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#d4af37',
          light: '#f0d78c',
          dark: '#a67c00',
        },
        cafe: {
          black: '#0a0a0a',
          card: '#141414',
          border: 'rgba(212, 175, 55, 0.25)',
          glass: 'rgba(20, 20, 20, 0.75)',
        },
      },
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        display: ['Forum', 'serif'],
      },
      boxShadow: {
        gold: '0 0 24px rgba(212, 175, 55, 0.15)',
        card: '0 8px 32px rgba(0, 0, 0, 0.45)',
      },
    },
  },
  plugins: [],
};
