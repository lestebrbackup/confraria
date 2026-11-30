/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#F7F3E9',
        'cream-dark': '#ECE1C8',
        'navy': '#0B2545',
        'navy-light': '#143C6B',
        gold: '#C9A227',
        'gold-light': '#E8D68B',
      },
    },
  },
  plugins: [],
}