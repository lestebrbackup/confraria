/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#F5F1E8',
        'navy': '#1A2B4C',
        gold: '#C9A227',
      },
    },
  },
  plugins: [],
}