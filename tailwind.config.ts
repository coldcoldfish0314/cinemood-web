import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        paper: "rgb(var(--paper-rgb) / <alpha-value>)",
        ink: "rgb(var(--ink-rgb) / <alpha-value>)",
        line: "rgb(var(--line-rgb) / <alpha-value>)",
        accent: "rgb(var(--accent-rgb) / <alpha-value>)"
      },
      fontFamily: {
        serif: ["var(--font-display)", "Iowan Old Style", "Palatino Linotype", "Book Antiqua", "Georgia", "serif"],
        sans: ["Avenir Next", "Helvetica Neue", "Arial", "sans-serif"]
      },
      boxShadow: {
        curator: "0 20px 60px rgba(0, 0, 0, 0.28)",
        velvet: "0 12px 30px rgba(17, 12, 10, 0.22)"
      },
      borderRadius: {
        frame: "28px"
      },
      backgroundImage: {
        grain:
          "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.06), transparent 28%), radial-gradient(circle at 80% 0%, rgba(255,214,170,0.08), transparent 22%), linear-gradient(135deg, rgba(255,255,255,0.03), transparent)"
      }
    }
  },
  plugins: []
};

export default config;
