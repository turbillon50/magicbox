import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const config: Config = {
  darkMode: ["class", "[data-theme='dark']"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./modules/**/*.{ts,tsx}",
    "./industry-templates/**/*.{ts,tsx}",
    "./ui-archetypes/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1rem", md: "2rem" },
      screens: { "2xl": "1280px" },
    },
    extend: {
      colors: {
        background: "hsl(var(--background) / <alpha-value>)",
        foreground: "hsl(var(--foreground) / <alpha-value>)",
        surface: {
          DEFAULT: "hsl(var(--surface) / <alpha-value>)",
          high: "hsl(var(--surface-high) / <alpha-value>)",
          low: "hsl(var(--surface-low) / <alpha-value>)",
        },
        border: "hsl(var(--border) / <alpha-value>)",
        ring: "hsl(var(--ring) / <alpha-value>)",
        muted: {
          DEFAULT: "hsl(var(--muted) / <alpha-value>)",
          foreground: "hsl(var(--muted-foreground) / <alpha-value>)",
        },
        "on-surface": "hsl(var(--foreground) / <alpha-value>)",
        "on-surface-variant": "hsl(var(--muted-foreground) / <alpha-value>)",
        accent: {
          violet: "hsl(263 80% 65% / <alpha-value>)",
          cyan: "hsl(190 90% 55% / <alpha-value>)",
          emerald: "hsl(160 70% 50% / <alpha-value>)",
          amber: "hsl(40 95% 60% / <alpha-value>)",
          crimson: "hsl(350 80% 60% / <alpha-value>)",
        },
        primary: {
          DEFAULT: "hsl(var(--primary) / <alpha-value>)",
          foreground: "hsl(var(--primary-foreground) / <alpha-value>)",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary) / <alpha-value>)",
          foreground: "hsl(var(--secondary-foreground) / <alpha-value>)",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive) / <alpha-value>)",
          foreground: "hsl(var(--destructive-foreground) / <alpha-value>)",
        },
      },
      borderRadius: {
        lg: "var(--radius-lg, 14px)",
        md: "var(--radius-md, 10px)",
        sm: "var(--radius-sm, 6px)",
      },
      fontSize: {
        "display-1": ["3.25rem", { lineHeight: "1.05", letterSpacing: "-0.03em", fontWeight: "700" }],
        "headline-xl": ["2.25rem", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700" }],
        "headline-lg": ["1.75rem", { lineHeight: "1.15", letterSpacing: "-0.01em", fontWeight: "600" }],
        "headline-md": ["1.375rem", { lineHeight: "1.2", letterSpacing: "-0.01em", fontWeight: "600" }],
        "headline-sm": ["1.0625rem", { lineHeight: "1.3", fontWeight: "600" }],
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        breathe: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
        breathe: "breathe 2.4s ease-in-out infinite",
      },
      boxShadow: {
        "glow-sm": "0 0 24px -8px hsl(263 80% 65% / 0.4)",
        glow: "0 0 60px -20px hsl(263 80% 65% / 0.6)",
      },
    },
  },
  plugins: [animate],
};

export default config;
