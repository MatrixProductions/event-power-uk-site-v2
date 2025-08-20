import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          900: "#081B2E",
          800: "#0A2540",
          700: "#12385F"
        },
        accent: {
          500: "#FFD100",
          600: "#E5BC00"
        }
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.1)"
      },
      fontFamily: {
        sans: ["var(--font-inter)"]
      }
    }
  },
  plugins: []
};

export default config;
