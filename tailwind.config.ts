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
        espresso: "#24140E",
        coffee: "#3B2418",
        "coffee-light": "#563827",
        cream: "#F5EBDD",
        "cream-soft": "#FAF6F0",
        "cream-dark": "#E8D9C5",
        caramel: "#B87942",
        "caramel-dark": "#9C6130",
        "caramel-light": "#D49B65",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        luxury: "0 20px 50px -15px rgba(36, 20, 14, 0.16)",
        "luxury-lg": "0 30px 70px -20px rgba(36, 20, 14, 0.25)",
        card: "0 10px 30px -10px rgba(59, 36, 24, 0.10)",
        "card-hover": "0 22px 44px -14px rgba(36, 20, 14, 0.20)",
      },
      backgroundImage: {
        "espresso-gradient":
          "linear-gradient(135deg, #24140E 0%, #3B2418 55%, #2B1810 100%)",
        "caramel-gradient":
          "linear-gradient(135deg, #C78952 0%, #B87942 50%, #9E6330 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
