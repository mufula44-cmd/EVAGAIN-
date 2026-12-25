/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f0f5fa',
          100: '#dce7f2',
          200: '#bdd3e6',
          300: '#8fb5d3',
          400: '#5c92bb',
          500: '#3a75a3',
          600: '#2b5d88',
          700: '#1f4063',
          800: '#15304c',
          900: '#0b2545',
          950: '#071a33',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
