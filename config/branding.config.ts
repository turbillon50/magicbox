/**
 * Brand identity — logos, palette, typography, social handles.
 * Override these from /admin/branding without touching code (persists in DB).
 */

export const brandingConfig = {
  palette: {
    primary: "263 80% 65%", // violet
    secondary: "190 90% 55%", // cyan
    accent: "160 70% 50%", // emerald
    warn: "40 95% 60%", // amber
    danger: "350 80% 60%", // crimson
  },
  logo: {
    mark: "/brand/mark.svg",
    full: "/brand/full.svg",
    favicon: "/favicon.ico",
  },
  typography: {
    sans: "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
    mono: "ui-monospace, 'SF Mono', Menlo, Monaco, Consolas, monospace",
  },
  social: {
    twitter: "@vforge",
    github: "vforge",
    linkedin: "vforge",
    instagram: "vforge",
  },
  tagline: {
    en: "One foundation. Every application.",
    es: "Una fundación. Toda aplicación.",
  },
} as const;

export type BrandingConfig = typeof brandingConfig;
