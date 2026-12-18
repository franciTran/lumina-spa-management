/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', '"Be Vietnam Pro"', 'system-ui', 'sans-serif'],
        display: ['"Inter"', '"Be Vietnam Pro"', 'system-ui', 'sans-serif'],
      },
      colors: {
        auralis: {
          bg: '#fdf8f8',
          surface: '#fdf8f8',
          surfaceLow: '#f7f3f2',
          surfaceContainer: '#f1edec',
          surfaceHigh: '#ebe7e6',
          surfaceHighest: '#e5e2e1',
          border: '#e5e2e1',
          outline: '#747878',
          outlineVariant: '#c4c7c7',
          primary: '#000000',
          primaryContainer: '#1c1b1b',
          onSurface: '#1c1b1b',
          muted: '#444748',
          secondary: '#5e5e5e',
          error: '#ba1a1a',
        },
        spa: {
          bg: '#fdf8f8',
          surface: '#f7f3f2',
          border: '#e5e2e1',
          primary: '#000000',
          primaryHover: '#1c1b1b',
          dark: '#000000',
          darkSoft: '#1c1b1b',
          gold: '#C89D66',
          accent: '#1c1b1b',
          sage: '#444748',
          text: '#1c1b1b',
          muted: '#5e5e5e',
        },
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '1.75rem',
      },
      boxShadow: {
        luxe: '0 24px 60px -15px rgba(0, 0, 0, 0.06)',
        card: '0 0 40px rgba(0, 0, 0, 0.025)',
        glass: '0 8px 32px rgba(0, 0, 0, 0.04)',
      },
    },
  },
  plugins: [],
};
