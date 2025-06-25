/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#FF0000",
        secondary: "#00FF00",
        tertiary: "#0000FF",
      },
      keyframes: {
        slideInZoom: {
          "0%": { transform: "translateX(-100%) scale(0.5)", opacity: "0" },
          "50%": { opacity: "0.6" },
          "100%": { transform: "translateX(0) scale(1)", opacity: "1" },
        },
        slideInZoomFlip: {
          "0%": {
            transform: "translateX(-100%) scale(0.5) scaleX(1)",
            opacity: "0",
          },
          "50%": {
            transform: "translateX(-50%) scale(0.75) scaleX(-1)",
            opacity: "0.6",
          },
          "100%": {
            transform: "translateX(0) scale(1) scaleX(1)",
            opacity: "1",
          },
        },
        slideInRotate: {
          "0%": {
            transform: "translateX(-100%) rotateY(90deg) scale(0.5)",
            opacity: "0",
          },
          "50%": {
            transform: "translateX(-50%) rotateY(45deg) scale(0.75)",
            opacity: "0.6",
          },
          "100%": {
            transform: "translateX(0) rotateY(0deg) scale(1)",
            opacity: "1",
          },
        },
        rotateYFlipIn: {
          "0%": {
            transform: "rotateY(90deg)",
            opacity: "0",
          },
          "100%": {
            transform: "rotateY(0deg)",
            opacity: "1",
          },
        },
      },
      animation: {
        slideInZoom: "slideInZoom 0.8s ease-out forwards",
        slideInZoomFlip: "slideInZoomFlip 0.8s ease-out forwards",
        slideInRotate: "slideInRotate 1s ease-out forwards",
        rotateYFlipIn: "rotateYFlipIn 1.5s ease-out forwards",
      },
    },
  },
  plugins: [],
};
