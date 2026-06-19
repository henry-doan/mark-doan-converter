import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'warm-bg': '#f3f2ee',
        'warm-panel': '#fbfaf7',
        'warm-ink': '#1f1d1a',
        'warm-dim': '#6a655c',
        'warm-faint': '#9c968a',
        'warm-line': '#e2ded4',
        'warm-line2': '#d2cdbf',
        'dark-bg': '#0f1117',
        'dark-panel': '#15171a',
        'dark-text': '#d4d0c8',
        'dark-heading': '#f0ede6',
        'dark-border': '#2c2f34',
        'dark-dim': '#9c968a',
        'dark-link': '#7aa2ff',
        accent: {
          DEFAULT: '#2f5fd0',
          hover: '#234bb0',
        },
      },
      fontFamily: {
        display: ['"Albert Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Source Serif 4"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [typography],
};
