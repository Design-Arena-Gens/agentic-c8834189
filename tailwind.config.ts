import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f5f8ff",
          100: "#dfe7ff",
          200: "#bfcdff",
          300: "#94a9ff",
          400: "#6f83ff",
          500: "#4352ff",
          600: "#3640db",
          700: "#2b31b2",
          800: "#22278c",
          900: "#1a1d6c"
        }
      },
      boxShadow: {
        glow: "0 20px 45px -12px rgba(68, 97, 255, 0.35)"
      }
    }
  },
  plugins: []
};

export default config;
