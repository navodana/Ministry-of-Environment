/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'green-primary': '#166534',
        'green-secondary': '#15803d',
        'green-light': '#86efac',
      }
    },
  },
  plugins: [],
}
