import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Petrol: calm, technical tone for planning and surveying
        brand: {
          50: "#eefbfd",
          100: "#d4f2f7",
          200: "#aee5ef",
          300: "#76d1e3",
          400: "#37b3cd",
          500: "#1b97b3",
          600: "#187996",
          700: "#0f5f73",
          800: "#134e5f",
          900: "#144251",
          950: "#072a36",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
