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
        cream: "#faf8f5",
        sage: {
          DEFAULT: "#8fa68a",
          dark: "#6b8266",
          light: "#b5c9b0",
        },
        "dusty-rose": "#c9a89a",
        charcoal: "#2d2a26",
      },
      fontFamily: {
        sans: ["var(--font-noto-georgian)", "sans-serif"],
        serif: ["var(--font-noto-georgian)", "serif"],
      },
      boxShadow: {
        soft: "0 2px 15px -3px rgba(107, 130, 102, 0.1)",
      },
    },
  },
  plugins: [],
};
export default config;
