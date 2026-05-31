import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#F5F0E8",
        burgundy: "#6B2737",
        honey: "#D4A574",
        charcoal: "#2B2B2B",
      },
      fontFamily: {
        display: ["var(--font-cormorant)", "Georgia", "serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        luxe: "0.18em",
        wide2: "0.32em",
      },
      boxShadow: {
        burgundy: "0 20px 60px -15px rgba(107, 39, 55, 0.45)",
      },
    },
  },
  plugins: [],
};

export default config;
