/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./src/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        brandAmber: "#FABE4C",
        brandOlive: "#A4BC46",
        brandNavy: "#363958",
      },
    },
  },
  plugins: [],
};
