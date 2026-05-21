/**
 * Feature flag defaults. Per-tenant overrides live in DB.
 */

export type FeatureFlagCategory =
  | "industry"
  | "ui"
  | "communication"
  | "payments"
  | "ai"
  | "api"
  | "content"
  | "social"
  | "automation"
  | "maps";

export interface FeatureFlagDefinition {
  key: string;
  category: FeatureFlagCategory;
  defaultEnabled: boolean;
  description: string;
}

export const featureFlagDefaults: FeatureFlagDefinition[] = [
  { key: "industry.restaurant", category: "industry", defaultEnabled: false, description: "Activate restaurant template." },
  { key: "industry.real_estate", category: "industry", defaultEnabled: false, description: "Activate real estate template." },
  { key: "industry.business_network", category: "industry", defaultEnabled: false, description: "Activate business-network template." },
  { key: "industry.school", category: "industry", defaultEnabled: false, description: "Activate school template." },
  { key: "industry.security_inspections", category: "industry", defaultEnabled: false, description: "Activate security-inspections template." },

  { key: "ui.archetype_switcher", category: "ui", defaultEnabled: true, description: "Expose UI mode switcher in admin." },

  { key: "communication.center", category: "communication", defaultEnabled: true, description: "Communication Center inbox." },
  { key: "communication.whatsapp", category: "communication", defaultEnabled: false, description: "WhatsApp channel via Twilio." },
  { key: "communication.sms", category: "communication", defaultEnabled: false, description: "SMS channel via Twilio." },
  { key: "communication.push", category: "communication", defaultEnabled: false, description: "PWA push notifications." },

  { key: "payments.stripe", category: "payments", defaultEnabled: false, description: "Stripe checkout + billing." },
  { key: "payments.mercadopago", category: "payments", defaultEnabled: false, description: "Mercado Pago checkout." },

  { key: "ai.copilot", category: "ai", defaultEnabled: false, description: "AI Copilot via OpenRouter." },
  { key: "ai.resale", category: "ai", defaultEnabled: false, description: "Prepaid AI resale ledger." },

  { key: "api.center", category: "api", defaultEnabled: true, description: "User-facing API Center." },
  { key: "api.usage_metering", category: "api", defaultEnabled: true, description: "Metered API usage tracking." },

  { key: "content.knowledge_center", category: "content", defaultEnabled: true, description: "Public knowledge center." },
  { key: "content.press_room", category: "content", defaultEnabled: true, description: "Public press room." },

  { key: "social.auto_post", category: "social", defaultEnabled: false, description: "Auto-post to LinkedIn / X." },

  { key: "automation.engine", category: "automation", defaultEnabled: false, description: "Event-driven automations." },

  { key: "maps.google", category: "maps", defaultEnabled: false, description: "Google Maps integration." },
];

export const flagsByKey = featureFlagDefaults.reduce<Record<string, FeatureFlagDefinition>>(
  (acc, f) => {
    acc[f.key] = f;
    return acc;
  },
  {},
);

export function getFlagDefault(key: string): boolean {
  return flagsByKey[key]?.defaultEnabled ?? false;
}
