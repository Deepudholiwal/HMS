/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#eff8ff",
          100: "#dceefe",
          200: "#c0e0fd",
          300: "#94cbfb",
          400: "#61adf7",
          500: "#3b8df1",
          600: "#236fe6",
          700: "#1d59d3",
          800: "#1e49ab",
          900: "#1d4187",
        },
      },
      boxShadow: {
        soft: "0 20px 60px -20px rgba(15, 23, 42, 0.15)",
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        grid: "radial-gradient(circle at 1px 1px, rgba(148,163,184,0.18) 1px, transparent 0)",
      },
    },
  },
  plugins: [],
};
