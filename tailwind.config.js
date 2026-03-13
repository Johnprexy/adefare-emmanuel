/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f4ff',
          100: '#e0e8ff',
          400: '#6b85c8',
          600: '#2d4a8a',
          700: '#1e3470',
          800: '#152860',
          900: '#0d1e4a',
          950: '#080f2e',
        },
        gold: {
          300: '#f5d87a',
          400: '#e8c84a',
          500: '#c9a227',
          600: '#a07d10',
        },
        ivory: '#faf8f3',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['"Lato"', 'sans-serif'],
        scripture: ['"EB Garamond"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
