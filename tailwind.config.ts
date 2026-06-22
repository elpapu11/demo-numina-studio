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
        "soft-black": "#111111",
        "deep-brown": "#1A1613",
        cream: "#F3EDE3",
        ivory: "#F8F3E8",
        "warm-brown": "#4A3326",
        "warm-gray": "#B8AEA4",
        champagne: "#C8B89B",
        "body-text": "#2C2824",
        "light-text": "#F3EDE3",
      },
      fontFamily: {
        cinzel: ["var(--font-cinzel)", "serif"],
        cormorant: ["var(--font-cormorant)", "serif"],
        manrope: ["var(--font-manrope)", "sans-serif"],
      },
      borderRadius: {
        editorial: "2px",
      },
      animation: {
        "pulse-line": "pulseLine 2s ease-in-out infinite",
      },
      keyframes: {
        pulseLine: {
          "0%, 100%": { opacity: "0.3" },
          "50%": { opacity: "0.7" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
