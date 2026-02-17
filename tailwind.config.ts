import type { Config } from "tailwindcss";
import forms from "@tailwindcss/forms";
import containerQueries from "@tailwindcss/container-queries";

export default {
  darkMode: ["class", '[data-theme="dark"]'],

  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],

  theme: {
    extend: {
      colors: {
        // Tokens(스케일)
        primary: {
          DEFAULT: "#196ee6",
          50: "#eef6ff",
          100: "#d9eaff",
          200: "#bcdaff",
          300: "#8ec3ff",
          400: "#59a1ff",
          500: "#196ee6", // Base Primary
          600: "#155acb",
          700: "#1248a6",
          800: "#143d85",
          900: "#16356a",
          950: "#112240",
        },

        // Design System(단일/호버) - 별칭으로 같이 지원
        "primary-solid": "#196ee6",
        "primary-hover": "#1661cb",

        "background-light": "#f6f7f8",
        "background-dark": "#111821",
        "surface-dark": "#1a2332",
        "surface-dark-hover": "#243042",
        "border-dark": "#2e3b52",
      },

      fontFamily: {
        display: ["Inter", "sans-serif"],
      },

      borderRadius: {
        DEFAULT: "0.5rem",
        lg: "0.75rem",
        xl: "1rem",
        "2xl": "1.5rem",
        full: "9999px",
      },

      boxShadow: {
        subtle: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
        glow: "0 0 0 4px rgba(25, 110, 230, 0.15)",
        card: "0 4px 6px -1px rgba(0, 0, 0, 0.3), 0 2px 4px -1px rgba(0, 0, 0, 0.15)",
      },
    },
  },

  plugins: [forms, containerQueries],
} satisfies Config;
