/**
 * Global application configuration. Edit to brand and configure a new client app
 * generated from this template. Public-safe — every value is exposed to the client.
 */

export const appConfig = {
  name: process.env.NEXT_PUBLIC_APP_NAME ?? "VForge",
  shortName: process.env.NEXT_PUBLIC_APP_NAME ?? "VForge",
  description:
    "Universal PWA application factory — modular, multi-tenant, enterprise-grade foundation for real client apps.",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  env: (process.env.NEXT_PUBLIC_APP_ENV ?? process.env.NODE_ENV ?? "development") as
    | "development"
    | "staging"
    | "production",
  version: "0.1.0",

  defaultLocale: (process.env.NEXT_PUBLIC_DEFAULT_LOCALE ?? "en") as "en" | "es",
  defaultTheme: (process.env.NEXT_PUBLIC_DEFAULT_THEME ?? "dark") as "light" | "dark" | "system",
  supportedLocales: ["en", "es"] as const,

  company: {
    name: process.env.NEXT_PUBLIC_COMPANY_NAME ?? "Your Company",
    legalName: process.env.NEXT_PUBLIC_COMPANY_LEGAL_NAME ?? "Your Company, Inc.",
    supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL ?? "support@example.com",
    country: "MX",
    foundedYear: new Date().getFullYear(),
  },

  pwa: {
    backgroundColor: "#0a0a0f",
    themeColor: "#0a0a0f",
    display: "standalone" as const,
    orientation: "portrait" as const,
    startUrl: "/dashboard",
    scope: "/",
  },
} as const;

export type AppConfig = typeof appConfig;
