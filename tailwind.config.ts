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
        cream: "var(--color-cream)",
        espresso: "var(--color-espresso)",
        caramel: "var(--color-caramel)",
        golden: "var(--color-golden)",
        coconut: "var(--color-coconut)",
        peanut: "var(--color-peanut)",
        cardamom: "var(--color-cardamom)",
        butter: "var(--color-butter)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 12px 32px -12px rgba(43, 27, 18, 0.12)",
        card: "0 18px 40px -18px rgba(43, 27, 18, 0.16)",
      },
    },
  },
  plugins: [],
};

export default config;
