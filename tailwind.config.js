import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'ink': '#09090B',
        'ink-muted': '#52525B',
        'paper': '#FFFFFF',
        'paper-subtle': '#FAFAFA',
        'paper-muted': '#F4F4F5',
        'hairline': '#E4E4E7',
        'hairline-dark': '#27272A',
      },
      fontFamily: {
        display: ['"Manrope"', 'system-ui', '-apple-system', 'sans-serif'],
        body: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [forms],
};
