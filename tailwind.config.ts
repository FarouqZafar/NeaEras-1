import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./i18n/**/*.ts"],
  theme: {
    extend: {
      colors: {
        paper: "#F7F6F3",
        warm: "#F2ECE7",
        clay: "#DAD5CE",
        blush: "#FFD9CC",
        ink: "#151515",
        smoke: "#1E1E1E",
        accent: "#FF5A36",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-space-mono)", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.045em",
      },
    },
  },
  plugins: [],
};

export default config;
