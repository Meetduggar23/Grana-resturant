/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#f7f0dd",
        burgundy: "#6e1b1b",
        wine: "#7a2020",
        gold: "#c9a227",
      },
      fontFamily: {
        serif: ["Georgia", "Playfair Display", "serif"],
      },
    },
  },
  plugins: [],
};
