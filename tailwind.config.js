/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'green-primary': '#059669',
        'green-secondary': '#047857',
        'green-light': '#10b981',
      }
    },
  },
  plugins: [],
}
