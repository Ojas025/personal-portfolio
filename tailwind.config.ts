/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'], // <- array format recommended in v4
  content: [
    './app/**/*.{js,ts,jsx,tsx}',       // if using App Router
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
