/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: "#07110E",
          soft: "#0C1815",
          card: "#10231D",
          hover: "#143026",
        },
        emerald: {
          primary: "#10B981",
          accent: "#34D399",
        },
        state: {
          success: "#22C55E",
          warning: "#F59E0B",
          danger: "#EF4444",
        },
        ink: {
          DEFAULT: "#F8FAFC",
          soft: "#94A3B8",
          faint: "#64748B",
        },
        line: "rgba(255,255,255,0.08)",
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
      },
      borderRadius: {
        xl: "18px",
        "2xl": "22px",
        "3xl": "26px",
      },
      boxShadow: {
        glass: "0 1px 0 0 rgba(255,255,255,0.04) inset, 0 20px 60px -24px rgba(0,0,0,0.7)",
        card: "0 24px 60px -30px rgba(0,0,0,0.85)",
        glow: "0 0 0 1px rgba(16,185,129,0.25), 0 12px 40px -12px rgba(16,185,129,0.45)",
        "glow-lg": "0 0 60px -12px rgba(16,185,129,0.55)",
      },
      backgroundImage: {
        "emerald-gradient": "linear-gradient(135deg, #34D399 0%, #10B981 45%, #059669 100%)",
        "glass-sheen": "linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0) 100%)",
      },
      keyframes: {
        "gradient-pan": {
          "0%,100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        },
      },
      animation: {
        "gradient-pan": "gradient-pan 6s ease infinite",
        shimmer: "shimmer 1.6s infinite",
        float: "float 6s ease-in-out infinite",
        "pulse-ring": "pulse-ring 1.8s cubic-bezier(0.4,0,0.2,1) infinite",
      },
    },
  },
  plugins: [],
};
