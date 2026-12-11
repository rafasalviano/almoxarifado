import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
],
  theme: {
    borderRadius: {
      DEFAULT: "10px"
    },
    colors: {
      white: "#ffffff", 
      primary: {
        200: "#efeffc",
        300: "#cfd0f6",
        400: "#7f81e8",
        DEFAULT: "#5f62e2",
        600: "#5658cb",
      },
      secondary: {
        200: "#eaf8f4",
        300: "#bfe9de",
        400: "#56c4a7",
        DEFAULT: "#2ab691",
        600: "#26a482",
      },

      gray: {
        300: "#fafafafa",
        400: "#f2f2f2",
        500: "#e5e5e5",
        600: "#b2b2b2",
        700: "#808080",
        800: "#333333",
        DEFAULT: "#1d1d1d",
      },

      alert: {
        warning: "#FEB72F",
        danger: "#FF4444",
        success: "#90DA91"

      },
    },
    fontSize: {
      "8xl": ["120px", {lineHeight: "120px", letterSpacing: "-6px", fontWeight: "500",}],
      "7xl": ["72px", {lineHeight: "80px", letterSpacing: "-4.5px", fontWeight: "600",}],
      "6xl": ["55px", {lineHeight: "60px", letterSpacing: "-2.5px", fontWeight: "500",}],
      "5xl": ["48px", {lineHeight: "54px", letterSpacing: "-1.6px", fontWeight: "500",}],
      "4xl": ["36px", {lineHeight: "44px", letterSpacing: "-1.2px", fontWeight: "500",}],
      "3xl": ["28px", {lineHeight: "34px", letterSpacing: "-0.8px", fontWeight: "500",}],
      "2xl": ["24px", {lineHeight: "30px", letterSpacing: "-1px", fontWeight: "400",}],
      "xl": ["24px", {lineHeight: "30px", letterSpacing: "-1px", fontWeight: "500",}],
      "lg": ["21px", {lineHeight: "30px", letterSpacing: "-0.8px", fontWeight: "400",}],
      "base": ["17px", {lineHeight: "25px", letterSpacing: "-0.7px", fontWeight: "400",}],
      "sm": ["15px", {lineHeight: "23px", letterSpacing: "-0.6px", fontWeight: "400",}],
      "caption1": ["20px", {lineHeight: "24px", letterSpacing: "-0.6px", fontWeight: "400",}],
      "caption2": ["18px", {lineHeight: "20px", letterSpacing: "-0.3px", fontWeight: "400",}],
      "caption3": ["16px", {lineHeight: "18px", letterSpacing: "-0.5px", fontWeight: "400",}],
      "caption4": ["13px", {lineHeight: "15px", letterSpacing: "-0.2px", fontWeight: "400",}],
    },
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
export default config;