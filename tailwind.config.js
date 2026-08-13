/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F6F3EC",
        ink: "#253430",
        sage: {
          DEFAULT: "#6E8F73",
          light: "#9AB89E",
          dark: "#4C6B51",
        },
        blush: {
          DEFAULT: "#E8C6BA",
          dark: "#D9A597",
        },
        night: {
          DEFAULT: "#1D2B26",
          light: "#2B3D37",
        },
        gold: "#C9A15A",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Sora", "sans-serif"],
      },
      keyframes: {
        breathe: {
          "0%, 100%": { transform: "scale(0.92)", opacity: "0.55" },
          "50%": { transform: "scale(1.06)", opacity: "0.9" },
        },
        breatheSlow: {
          "0%, 100%": { transform: "scale(1)", opacity: "0.35" },
          "50%": { transform: "scale(1.12)", opacity: "0.6" },
        },
      },
      animation: {
        breathe: "breathe 6s ease-in-out infinite",
        "breathe-slow": "breatheSlow 8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
