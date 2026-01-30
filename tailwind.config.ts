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
        sepia: {
          light: "#f5f0e1",
          DEFAULT: "#e8dcc4",
          dark: "#3d3229",
        },
        parchment: "#e8dcc4",
        gold: {
          accent: "#c9a227",
          light: "#d4af37",
          dark: "#a67c00",
        },
        burgundy: {
          DEFAULT: "#722f37",
          light: "#8b3a44",
          dark: "#5a252c",
        },
        ink: {
          black: "#1a1a1a",
          gray: "#2d2d2d",
        },
      },
      fontFamily: {
        display: ["Playfair Display", "serif"],
        body: ["Crimson Text", "serif"],
        sans: ["Inter", "sans-serif"],
      },
      backgroundImage: {
        "paper-texture": "url('/images/paper-texture.png')",
        "vintage-border": "url('/images/vintage-border.png')",
      },
      boxShadow: {
        vintage: "0 4px 14px 0 rgba(61, 50, 41, 0.25)",
        "vintage-lg": "0 10px 40px 0 rgba(61, 50, 41, 0.3)",
        glow: "0 0 20px rgba(201, 162, 39, 0.5)",
        "glow-lg": "0 0 40px rgba(201, 162, 39, 0.6)",
      },
      animation: {
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
        "fade-in": "fade-in 0.5s ease-out",
        "slide-up": "slide-up 0.5s ease-out",
        float: "float 3s ease-in-out infinite",
      },
      keyframes: {
        "pulse-glow": {
          "0%, 100%": {
            boxShadow: "0 0 10px rgba(201, 162, 39, 0.4)",
            transform: "scale(1)",
          },
          "50%": {
            boxShadow: "0 0 25px rgba(201, 162, 39, 0.7)",
            transform: "scale(1.05)",
          },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "slide-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
