import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./data/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1f2933",
        slateText: "#46515f",
        executiveBlue: "#123f73",
        alpineBlue: "#0f5f8f",
        mist: "#eef3f7",
        line: "#d9e2ec",
        signal: "#6f8f72"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Arial", "Helvetica", "sans-serif"],
        serif: ["var(--font-merriweather)", "Georgia", "serif"]
      },
      boxShadow: {
        soft: "0 16px 40px rgba(31, 41, 51, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
