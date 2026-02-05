import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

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
          accent: "#8b7a1a",
          light: "#d4af37",
          dark: "#6b5d14",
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
        display: ["var(--font-display)", "Playfair Display", "serif"],
        body: ["var(--font-body)", "Crimson Text", "serif"],
        sans: ["var(--font-sans)", "Inter", "sans-serif"],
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
        "flip-in": "flip-in 0.4s ease-out",
        "flip-out": "flip-out 0.4s ease-in",
        "card-shake": "card-shake 0.5s ease-in-out",
        "train-move": "train-move 2s linear infinite",
        "badge-pop": "badge-pop 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)",
        "slide-in-right": "slide-in-right 0.3s ease-out",
        "slide-in-left": "slide-in-left 0.3s ease-out",
        "confetti": "confetti 1s ease-out forwards",
        "progress-fill": "progress-fill 0.5s ease-out",
        "bounce-in": "bounce-in 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)",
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
        "flip-in": {
          "0%": { transform: "rotateY(90deg)", opacity: "0" },
          "100%": { transform: "rotateY(0deg)", opacity: "1" },
        },
        "flip-out": {
          "0%": { transform: "rotateY(0deg)", opacity: "1" },
          "100%": { transform: "rotateY(-90deg)", opacity: "0" },
        },
        "card-shake": {
          "0%, 100%": { transform: "translateX(0)" },
          "10%, 30%, 50%, 70%, 90%": { transform: "translateX(-5px)" },
          "20%, 40%, 60%, 80%": { transform: "translateX(5px)" },
        },
        "train-move": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(10px)" },
        },
        "badge-pop": {
          "0%": { transform: "scale(0)", opacity: "0" },
          "50%": { transform: "scale(1.2)" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        "slide-in-right": {
          "0%": { transform: "translateX(100%)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
        "slide-in-left": {
          "0%": { transform: "translateX(-100%)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
        "confetti": {
          "0%": { transform: "translateY(0) rotate(0deg)", opacity: "1" },
          "100%": { transform: "translateY(100vh) rotate(720deg)", opacity: "0" },
        },
        "progress-fill": {
          "0%": { width: "0%" },
          "100%": { width: "var(--progress-width)" },
        },
        "bounce-in": {
          "0%": { transform: "scale(0)", opacity: "0" },
          "50%": { transform: "scale(1.1)" },
          "70%": { transform: "scale(0.95)" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
      },
    },
  },
  plugins: [typography],
};

export default config;
