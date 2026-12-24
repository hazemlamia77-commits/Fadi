import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0A0A0B",
          950: "#060607",
          900: "#0C0C0E",
          850: "#111113",
          800: "#161618",
          700: "#1D1D20",
          600: "#26262A",
          500: "#33333A",
        },
        gold: {
          DEFAULT: "#D4AF37",
          50: "#FBF6E7",
          100: "#F5EAC5",
          200: "#EEDCA0",
          300: "#E5CB75",
          400: "#DCBA52",
          500: "#D4AF37",
          600: "#B8942A",
          700: "#927421",
          800: "#6E571B",
          900: "#4A3B14",
        },
      },
      fontFamily: {
        sans: ["Tajawal", "system-ui", "sans-serif"],
        display: ["'Playfair Display'", "Tajawal", "serif"],
        kufi: ["'Reem Kufi'", "Tajawal", "sans-serif"],
      },
      boxShadow: {
        gold: "0 0 0 1px rgba(212,175,55,.35), 0 8px 30px -8px rgba(212,175,55,.25)",
        card: "0 20px 50px -20px rgba(0,0,0,.6)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
      },
      animation: {
        "fade-up": "fade-up .7s cubic-bezier(.2,.7,.2,1) both",
        "fade-in": "fade-in .6s ease both",
        shimmer: "shimmer 3s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
