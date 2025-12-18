/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#e11d48", // Rose-600 (Dating app brand color)
        secondary: "#db2777", // Pink-600
        background: "#f8fafc",
        surface: "#ffffff",
      }
    },
  },
  plugins: [],
}