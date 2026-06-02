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
        ink: "#10231f",
        field: "#eef3ee",
        line: "#d7e0d8",
        turf: "#1f7a4d",
        sun: "#f5b841",
        clay: "#c7502d",
        ocean: "#1f6f8b"
      },
      boxShadow: {
        soft: "0 18px 45px rgba(16, 35, 31, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
