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
        primary: {
          DEFAULT: "#73391c",
          dark: "#592b14",
          light: "#8e4a28",
        },
        secondary: {
          DEFAULT: "#d1a47a",
          light: "#e5c7a8",
          soft: "#f7efe6",
        },
        background: "#fefefe",
        cream: "#faf6f1",
        ink: "#2c1810",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-dm-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px -10px rgba(115, 57, 28, 0.08)",
        card: "0 16px 40px -15px rgba(115, 57, 28, 0.12)",
      },
    },
  },
  plugins: [],
};
export default config;
