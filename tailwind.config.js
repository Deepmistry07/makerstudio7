/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', "ui-sans-serif", "sans-serif"],
        sans: ['"Inter"', "-apple-system", "ui-sans-serif", "sans-serif"],
      },
      colors: {
        ink: {
          950: "#05070d",
          900: "#0b0f19",
          800: "#121729",
          700: "#1b2138",
        },
        signal: {
          400: "#7c8bff",
          500: "#5b6cff",
          600: "#4453e6",
        },
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(91,108,255,0.15), 0 8px 30px -8px rgba(91,108,255,0.35)",
        "glow-lg": "0 0 0 1px rgba(91,108,255,0.2), 0 20px 60px -12px rgba(91,108,255,0.45)",
        soft: "0 2px 10px -2px rgba(15,23,42,0.08), 0 8px 24px -8px rgba(15,23,42,0.10)",
        "soft-lg": "0 8px 24px -6px rgba(15,23,42,0.10), 0 20px 48px -12px rgba(15,23,42,0.16)",
        card: "0 1px 2px rgba(15,23,42,0.04), 0 12px 28px -12px rgba(15,23,42,0.14)",
      },
      keyframes: {
        drift: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(3%, -4%) scale(1.08)" },
        },
        "fade-up": {
          from: { opacity: 0, transform: "translateY(8px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
        "fade-in": {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },
        "scale-in": {
          from: { opacity: 0, transform: "scale(0.94)" },
          to: { opacity: 1, transform: "scale(1)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-500px 0" },
          "100%": { backgroundPosition: "500px 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        "glow-pulse": {
          "0%, 100%": { opacity: 0.55, transform: "scale(1)" },
          "50%": { opacity: 1, transform: "scale(1.05)" },
        },
        "gradient-shift": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        "underline-in": {
          from: { transform: "scaleX(0)" },
          to: { transform: "scaleX(1)" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
      },
      animation: {
        drift: "drift 14s ease-in-out infinite",
        "fade-up": "fade-up 0.5s ease both",
        "fade-in": "fade-in 0.4s ease both",
        "scale-in": "scale-in 0.35s cubic-bezier(0.16, 1, 0.3, 1) both",
        shimmer: "shimmer 2.2s linear infinite",
        float: "float 5s ease-in-out infinite",
        "glow-pulse": "glow-pulse 2.4s ease-in-out infinite",
        "gradient-shift": "gradient-shift 6s ease infinite",
        "underline-in": "underline-in 0.25s ease both",
        wiggle: "wiggle 0.4s ease-in-out",
      },
      backgroundSize: {
        "gradient-size": "200% 200%",
      },
    },
  },
  plugins: [],
};
