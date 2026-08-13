/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          50: "#f2f6f3",
          100: "#dfe9e1",
          200: "#b9cebd",
          300: "#8fae95",
          400: "#5f8768",
          500: "#3d6647",
          600: "#2a4e34",
          700: "#1f3d2b", // primary brand
          800: "#193021",
          900: "#122318",
        },
        gold: {
          50: "#fbf7ea",
          100: "#f3e8c3",
          200: "#e8d091",
          300: "#dcb75f",
          400: "#cfa53b",
          500: "#c9a227", // accent
          600: "#a67f1d",
          700: "#7d5f17",
          800: "#544011",
          900: "#2c210a",
        },
        ivory: "#fbf8f1",
        sage: "#e8e2d0",
        charcoal: "#22201b",
      },
      fontFamily: {
        display: ["'Cormorant Garamond'", "Georgia", "serif"],
        body: ["'Manrope'", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(31, 61, 43, 0.25)",
      },
    },
  },
  plugins: [],
};
