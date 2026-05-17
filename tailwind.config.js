/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        institutional: {
          ink: '#152033',
          muted: '#68758a',
          panel: '#ffffff',
          bg: '#f4f7fb',
          line: '#dbe4f0',
        },
      },
      boxShadow: {
        card: '0 18px 45px -30px rgba(21, 32, 51, 0.45)',
      },
    },
  },
  plugins: [],
};
