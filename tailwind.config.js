/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,js,jsx,ts,tsx}",
    "./node_modules/react-tailwindcss-datepicker/dist/index.esm.js",
  ],
  theme: {
    extend: {
      fontFamily: {
        JosefinSansThin: ["JosefinSans-Thin", "sans-serif"],
        JosefinSansRegular: ["JosefinSans-Regular", "sans"],
        JosefinSansBoldItalic: ["JosefinSans-BoldItalic", "sans"],
      },
    },
  },
  plugins: [],
};
