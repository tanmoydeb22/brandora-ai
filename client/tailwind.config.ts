import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#F8F7FC",
          dark: "#11101C",
          deep: "#171329",
          primary: "#635BFF",
          violet: "#8B5CF6",
          magenta: "#D946EF",
          text: "#242137",
          muted: "#77738B",
          border: "#E9E6F1",
          success: "#16A34A",
          warning: "#F59E0B",
          error: "#EF4444",
        },
      },
      fontFamily: {
        sans: ['"Inter"', '"Noto Sans Bengali"', "system-ui", "-apple-system", "sans-serif"],
      },
      borderRadius: {
        control: "8px",
        card: "12px",
        feature: "16px",
        hero: "20px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(23, 19, 41, 0.04), 0 4px 16px rgba(99, 91, 255, 0.04)",
        "card-hover": "0 4px 12px rgba(23, 19, 41, 0.06), 0 12px 28px rgba(99, 91, 255, 0.09)",
        aura: "0 10px 30px -6px rgba(99, 91, 255, 0.28)",
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #635BFF 0%, #8B5CF6 100%)",
        "aura-gradient": "linear-gradient(135deg, #635BFF 0%, #8B5CF6 55%, #D946EF 100%)",
        "deep-gradient": "linear-gradient(160deg, #171329 0%, #11101C 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
