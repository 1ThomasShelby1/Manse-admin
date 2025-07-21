// tailwind.config.js
const defaultTheme = require("tailwindcss/defaultTheme");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        dm: ["'DM Sans'", ...defaultTheme.fontFamily.sans],
        tiro: ["'Tiro Devanagari Marathi'", ...defaultTheme.fontFamily.serif],
      },
    },
  },
  plugins: [],
};
