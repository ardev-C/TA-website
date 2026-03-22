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
        "primary-container": "#0beae0",
        "on-primary-container": "#006560",
        "outline-variant": "#3b4a48",
        "surface-container-lowest": "#08100f",
        "surface-container-low": "#151d1c",
        "on-surface-variant": "#b9cac7",
        "surface-container": "#192120",
        surface: "#0d1514",
        "on-surface": "#dce4e2",
        background: "#0d1514",
        "on-background": "#dce4e2",
        primary: "#0beae0",
        "primary-dim": "#00B8D9",
        secondary: "#E8001A",
        "text-high": "#dce4e2",
        "text-muted": "#b9cac7",
        border: "#3b4a48",
        "ghost-border": "rgba(59, 74, 72, 0.2)",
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
