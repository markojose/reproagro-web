import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        campo: {
          DEFAULT: "#1E7A3C",
          dark: "#155C2C",
          light: "#E7F3EA",
        },
        sol: {
          DEFAULT: "#F5A623",
          dark: "#D98C10",
          light: "#FEF3E0",
        },
        tierra: {
          DEFAULT: "#2B2F2C",
          soft: "#5B615C",
        },
        hueso: "#F8F9F5",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
      },
      borderRadius: {
        badge: "999px",
      },
    },
  },
  plugins: [],
};

export default config;
