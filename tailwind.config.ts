import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#fbf3df",
        parchment: "#f2dfb6",
        saffron: "#d9a441",
        bronze: "#8b5a2b",
        umber: "#3c2415",
        cinnabar: "#9d2f1f"
      },
      boxShadow: {
        temple: "0 24px 70px rgba(60, 36, 21, 0.18)"
      }
    }
  },
  plugins: []
};

export default config;
