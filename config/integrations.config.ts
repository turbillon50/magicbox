/**
 * Integration registry. Each integration self-reports its configuration state
 * by checking env vars. /admin/integrations renders the resulting health board.
 */

export type IntegrationId =
  | "clerk"
  | "neon"
  | "stripe"
  | "mercadopago"
  | "resend"
  | "twilio"
  | "google-maps"
  | "openrouter"
  | "vercel";

export interface IntegrationEntry {
  id: IntegrationId;
  name: string;
  category:
    | "auth"
    | "database"
    | "payments"
    | "email"
    | "sms"
    | "maps"
    | "ai"
    | "deployment";
  required: boolean;
  description: string;
  docsUrl: string;
  envVars: string[];
}

export const integrationsConfig: Record<IntegrationId, IntegrationEntry> = {
  clerk: {
    id: "clerk",
    name: "Clerk",
    category: "auth",
    required: true,
    description: "Authentication, user management and sessions.",
    docsUrl: "https://clerk.com/docs",
    envVars: ["NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY", "CLERK_SECRET_KEY"],
  },
  neon: {
    id: "neon",
    name: "Neon Postgres",
    category: "database",
    required: true,
    description: "Serverless Postgres database for application data.",
    docsUrl: "https://neon.tech/docs",
    envVars: ["DATABASE_URL"],
  },
  stripe: {
    id: "stripe",
    name: "Stripe",
    category: "payments",
    required: false,
    description: "Payments, subscriptions and billing portal.",
    docsUrl: "https://stripe.com/docs",
    envVars: ["STRIPE_SECRET_KEY", "NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY"],
  },
  mercadopago: {
    id: "mercadopago",
    name: "Mercado Pago",
    category: "payments",
    required: false,
    description: "LATAM payments and checkout.",
    docsUrl: "https://www.mercadopago.com.mx/developers/en",
    envVars: ["MERCADOPAGO_ACCESS_TOKEN", "NEXT_PUBLIC_MERCADOPAGO_PUBLIC_KEY"],
  },
  resend: {
    id: "resend",
    name: "Resend",
    category: "email",
    required: false,
    description: "Transactional and broadcast email.",
    docsUrl: "https://resend.com/docs",
    envVars: ["RESEND_API_KEY", "RESEND_FROM_EMAIL"],
  },
  twilio: {
    id: "twilio",
    name: "Twilio",
    category: "sms",
    required: false,
    description: "SMS and WhatsApp messaging.",
    docsUrl: "https://www.twilio.com/docs",
    envVars: ["TWILIO_ACCOUNT_SID", "TWILIO_AUTH_TOKEN"],
  },
  "google-maps": {
    id: "google-maps",
    name: "Google Maps",
    category: "maps",
    required: false,
    description: "Maps, geocoding and places autocomplete.",
    docsUrl: "https://developers.google.com/maps",
    envVars: ["NEXT_PUBLIC_GOOGLE_MAPS_API_KEY"],
  },
  openrouter: {
    id: "openrouter",
    name: "OpenRouter",
    category: "ai",
    required: false,
    description: "Unified LLM gateway (Claude, GPT, Llama, etc.).",
    docsUrl: "https://openrouter.ai/docs",
    envVars: ["OPENROUTER_API_KEY"],
  },
  vercel: {
    id: "vercel",
    name: "Vercel",
    category: "deployment",
    required: false,
    description: "Hosting, edge runtime and preview deployments.",
    docsUrl: "https://vercel.com/docs",
    envVars: ["VERCEL_PROJECT_ID"],
  },
};

export function isIntegrationConfigured(id: IntegrationId): boolean {
  const entry = integrationsConfig[id];
  if (!entry) return false;
  return entry.envVars.every((v) => Boolean(process.env[v]));
}

export const INTEGRATION_LIST = Object.values(integrationsConfig);
