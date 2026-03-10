import type { Config } from "tailwindcss"

const config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "./node_modules/@shadcn/ui/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0077B5",
          foreground: "#FFFFFF",
        },
        secondary: {
          DEFAULT: "#00A0DC",
          foreground: "#FFFFFF",
        },
        accent: {
          DEFAULT: "#057642",
          foreground: "#FFFFFF",
        },
        error: {
          DEFAULT: "#D0021B",
          foreground: "#FFFFFF",
        },
        warning: {
          DEFAULT: "#F6B93B",
          foreground: "#FFFFFF",
        },
        success: {
          DEFAULT: "#057642",
          foreground: "#FFFFFF",
        },
        background: "#F4F5F7",
        foreground: "#1A1A1A",
        ring: "#0077B5",
        border: "#E0E0E0",
        input: "#CCCCCC",
        muted: {
          DEFAULT: "#A0A0A0",
          foreground: "#606060",
        },
        popover: {
          DEFAULT: "#FFFFFF",
          foreground: "#1A1A1A",
        },
        card: {
          DEFAULT: "#FFFFFF",
          foreground: "#1A1A1A",
        },
      },
      borderRadius: {
        lg: "0.5rem",
        md: "calc(0.5rem - 2px)",
        sm: "calc(0.5rem - 4px)",
      },
      fontFamily: {
        sans: [
          "Inter",
          "system-ui",
          "Avenir",
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;

export default config;
