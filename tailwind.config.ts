import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        nunito: ["var(--font-nunito)", "sans-serif"],
      },
      colors: {
        cream: "#FFF8F0",
        pawpink: "#FFB5C8",
        goldenpaw: "#E8A84E",
      },
      keyframes: {
        tailwag: {
          "0%,100%": { transform: "rotate(-22deg)" },
          "50%": { transform: "rotate(22deg)" },
        },
        tailwagSlow: {
          "0%,100%": { transform: "rotate(-10deg)" },
          "50%": { transform: "rotate(10deg)" },
        },
        breathe: {
          "0%,100%": { transform: "scaleY(1) scaleX(1)" },
          "50%": { transform: "scaleY(1.03) scaleX(1.01)" },
        },
        bounce: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        wiggle: {
          "0%,100%": { transform: "rotate(0deg)" },
          "20%": { transform: "rotate(-6deg)" },
          "60%": { transform: "rotate(6deg)" },
        },
        floatup: {
          "0%": { opacity: "0", transform: "translateY(0px)" },
          "20%": { opacity: "1" },
          "80%": { opacity: "1" },
          "100%": { opacity: "0", transform: "translateY(-40px)" },
        },
        earflap: {
          "0%,100%": { transform: "rotate(0deg)" },
          "30%": { transform: "rotate(-15deg)" },
          "70%": { transform: "rotate(8deg)" },
        },
        snowfall: {
          "0%": { transform: "translateY(-20px) rotate(0deg)", opacity: "0" },
          "10%": { opacity: "1" },
          "90%": { opacity: "0.8" },
          "100%": { transform: "translateY(100vh) rotate(360deg)", opacity: "0" },
        },
        petalfall: {
          "0%": { transform: "translateY(-20px) rotate(0deg) translateX(0px)", opacity: "0" },
          "10%": { opacity: "0.9" },
          "90%": { opacity: "0.7" },
          "100%": { transform: "translateY(100vh) rotate(180deg) translateX(30px)", opacity: "0" },
        },
        leaffall: {
          "0%": { transform: "translateY(-20px) rotate(0deg) translateX(0px)", opacity: "0" },
          "10%": { opacity: "1" },
          "100%": { transform: "translateY(100vh) rotate(270deg) translateX(-40px)", opacity: "0" },
        },
        shimmer: {
          "0%,100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        popIn: {
          "0%": { transform: "scale(0) rotate(-10deg)", opacity: "0" },
          "70%": { transform: "scale(1.1) rotate(3deg)" },
          "100%": { transform: "scale(1) rotate(0deg)", opacity: "1" },
        },
        treatfly: {
          "0%": { transform: "translate(0,0) scale(1)", opacity: "1" },
          "100%": { transform: "translate(var(--tx),var(--ty)) scale(0.3)", opacity: "0" },
        },
      },
      animation: {
        tailwag: "tailwag 0.4s ease-in-out infinite",
        tailwagSlow: "tailwagSlow 1.8s ease-in-out infinite",
        breathe: "breathe 3s ease-in-out infinite",
        bounce: "bounce 0.6s ease-in-out infinite",
        wiggle: "wiggle 0.5s ease-in-out infinite",
        floatup: "floatup 2s ease-in-out forwards",
        earflap: "earflap 0.5s ease-in-out",
        shimmer: "shimmer 2s ease-in-out infinite",
        popIn: "popIn 0.5s cubic-bezier(0.175,0.885,0.32,1.275) forwards",
      },
    },
  },
  plugins: [],
};

export default config;
