/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./data/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#F7F4EE",
        beige: "#E9E1D5",
        sand: "#D2C3AE",
        terracotta: "#A77C5B",
        "terracotta-dark": "#8E6649",
        charcoal: "#282720",
        "charcoal-light": "#3E3C33",
        taupe: "#777365",
        "taupe-light": "#9D9889",
        olive: "#5C6149",
        umber: "#5C4738",
        cream: "#FBF9F5",
        border: "#DFD7C9",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        editorial: "0.14em",
        wide2: "0.2em",
      },
      transitionTimingFunction: {
        luxury: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      boxShadow: {
        subtle: "0 2px 16px rgba(40, 39, 32, 0.05)",
        elevated: "0 12px 40px rgba(40, 39, 32, 0.10)",
        drawer: "-8px 0 40px rgba(40, 39, 32, 0.12)",
      },
    },
  },
  plugins: [],
};
