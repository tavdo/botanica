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
        cream: "#FBF8F3",
        paper: "#FFFFFF",
        ink: {
          DEFAULT: "#2C3A2E",
          soft: "#5C6B5E",
        },
        sage: {
          DEFAULT: "#7E9377",
          deep: "#4F6349",
          mist: "#E8EEE4",
        },
        rose: {
          DEFAULT: "#C98F94",
          deep: "#A5626C",
          mist: "#F6EAEA",
        },
        gold: "#C2A05A",
      },
      fontFamily: {
        sans: ["var(--font-noto-georgian)", "sans-serif"],
        serif: ["var(--font-noto-serif)", "var(--font-noto-georgian)", "serif"],
      },
      boxShadow: {
        card: "0 10px 30px rgba(44, 58, 46, 0.08)",
        lift: "0 18px 44px rgba(44, 58, 46, 0.14)",
      },
      borderRadius: {
        card: "20px",
      },
      maxWidth: {
        site: "1180px",
      },
    },
  },
  plugins: [],
};
export default config;
