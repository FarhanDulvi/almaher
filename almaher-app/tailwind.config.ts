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
        background: "#FAFAF7",
        foreground: "#1B1410",
        "deep-oud": "#1B1410",
        "desert-gold": "#C9A96E",
        "ivory-sand": "#F5F0E8",
        "warm-white": "#FAFAF7",
        taupe: "#8C7A6B",
        emerald: "#2D6A4F",
      },
      fontFamily: {
        heading: ["var(--font-playfair)", "Georgia", "serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "4xl": "1.5rem",
      },
      keyframes: {
        "blur-in": {
          "0%": {
            filter: "blur(12px)",
            opacity: "0",
            transform: "translateY(8px)",
          },
          "100%": {
            filter: "blur(0)",
            opacity: "1",
            transform: "translateY(0)",
          },
        },
        "scroll-down": {
          "0%": { transform: "translateY(0)" },
          "100%": { transform: "translateY(-50%)" },
        },
        "scroll-up": {
          "0%": { transform: "translateY(-50%)" },
          "100%": { transform: "translateY(0)" },
        },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(16px) scale(0.95)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        "pulse-line": {
          "0%, 100%": { opacity: "1", transform: "scaleY(1)" },
          "50%": { opacity: "0.5", transform: "scaleY(0.6)" },
        },
        "slide-down": {
          "0%": { maxHeight: "0", opacity: "0" },
          "100%": { maxHeight: "16rem", opacity: "1" },
        },
      },
      animation: {
        "blur-in": "blur-in 0.8s ease-out forwards",
        "scroll-down": "scroll-down 30s linear infinite",
        "scroll-up": "scroll-up 30s linear infinite",
        "fade-in-up": "fade-in-up 0.7s ease-out forwards",
        "pulse-line": "pulse-line 2s ease-in-out infinite",
        "slide-down": "slide-down 0.3s ease-out forwards",
      },
      boxShadow: {
        layered:
          "rgba(14, 63, 126, 0.04) 0px 0px 0px 1px, rgba(42, 51, 69, 0.04) 0px 1px 1px -0.5px, rgba(42, 51, 70, 0.04) 0px 3px 3px -1.5px, rgba(42, 51, 70, 0.04) 0px 6px 6px -3px, rgba(14, 63, 126, 0.04) 0px 12px 12px -6px, rgba(14, 63, 126, 0.04) 0px 24px 24px -12px",
      },
    },
  },
  plugins: [],
};
export default config;
