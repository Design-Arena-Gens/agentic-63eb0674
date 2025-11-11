import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        "ranu-ink": "#131218",
        "ranu-rose": "#fcd8d4",
        "ranu-gold": "#d8a25d",
        "ranu-cloud": "#f5f4f7",
      },
      backgroundImage: {
        "ranu-radial":
          "radial-gradient(circle at top right, rgba(248, 216, 212, 0.55), transparent 45%), radial-gradient(circle at bottom left, rgba(216, 162, 93, 0.45), transparent 40%)",
      },
      fontFamily: {
        display: ["var(--font-geist-sans)", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      boxShadow: {
        "ranu-card": "0 25px 55px -20px rgba(19, 18, 24, 0.35)",
      },
    },
  },
  plugins: [],
};
export default config;
