import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0A0A0A",
        surface: "#131313",
        "surface-container": "#201F1F",
        primary: "#00F5FF",
        "primary-dim": "#00B8D9",
        secondary: "#E8001A",
        "text-high": "#F6F6FC",
        "text-muted": "#AAABB0",
        border: "#353534",
        "ghost-border": "rgba(70, 72, 77, 0.2)",
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      borderRadius: {
        none: "0px",
      },
    },
  },
  plugins: [],
};
export default config;
