import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#171717",
        graphite: "#2c2a29",
        mist: "#f7f5f1",
        paper: "#fffdfa",
        line: "#e7e0d6",
        muted: "#7a746b",
        gold: "#b9914c",
        night: "#10100f"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"]
      },
      boxShadow: {
        soft: "0 18px 60px rgba(23, 23, 23, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
