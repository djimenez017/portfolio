module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      black: "#000000",
      grey: "#1d1d1d",
      lightGrey: "#52575A",
      white: "#f4f4f4",
      orange: "#ed6f07",
      muted: "#b9b9b9",
      surface: "#2a2a2a",
    },
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-source-sans)", "sans-serif"],
        blackhawk: ['"Blackhawk"', "sans-serif"],
      },
    },
  },
  plugins: [],
};
