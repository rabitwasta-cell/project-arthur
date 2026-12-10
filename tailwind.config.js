/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        arthur: {
          black: '#09090b',
          dark: '#100d11',
          darker: '#0d0c0f',
          cyan: '#e32d49',
          gray: '#85818a',
          'gray-dark': '#29272d',
          silver: '#e9e7e8',
          crimson: '#e32d49',
          border: '#302b32',
        },
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
        body: ['Manrope', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
