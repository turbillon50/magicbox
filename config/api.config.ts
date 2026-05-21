/**
 * API Center configuration — meter, price and resell usage of underlying providers.
 */

export const USAGE_CONCEPTS = [
  "ai_completion",
  "embedding_generation",
  "image_generation",
  "whatsapp_message",
  "sms_message",
  "email_batch",
  "api_call",
  "automation_run",
  "webhook_delivery",
] as const;

export type UsageConcept = (typeof USAGE_CONCEPTS)[number];

export interface ServicePricing {
  unitCost: number; // What we pay the upstream provider
  salePrice: number; // What we charge the customer
  unit: string;
  description: string;
}

export const SERVICE_PRICING: Record<UsageConcept, ServicePricing> = {
  ai_completion: {
    unitCost: 0.0006,
    salePrice: 0.002,
    unit: "1K tokens",
    description: "LLM chat completion via OpenRouter.",
  },
  embedding_generation: {
    unitCost: 0.0001,
    salePrice: 0.0005,
    unit: "1K tokens",
    description: "Vector embedding generation.",
  },
  image_generation: {
    unitCost: 0.02,
    salePrice: 0.05,
    unit: "image",
    description: "Image generation.",
  },
  whatsapp_message: {
    unitCost: 0.005,
    salePrice: 0.015,
    unit: "message",
    description: "WhatsApp send via Twilio.",
  },
  sms_message: {
    unitCost: 0.0075,
    salePrice: 0.02,
    unit: "message",
    description: "SMS send via Twilio.",
  },
  email_batch: {
    unitCost: 0.0001,
    salePrice: 0.001,
    unit: "email",
    description: "Transactional email via Resend.",
  },
  api_call: {
    unitCost: 0.0,
    salePrice: 0.0002,
    unit: "request",
    description: "Generic platform API call.",
  },
  automation_run: {
    unitCost: 0.0,
    salePrice: 0.001,
    unit: "run",
    description: "Automation workflow execution.",
  },
  webhook_delivery: {
    unitCost: 0.0,
    salePrice: 0.0001,
    unit: "delivery",
    description: "Outbound webhook delivery.",
  },
};

export const AI_PROVIDERS = ["openrouter", "openai", "anthropic", "google", "groq"] as const;
export type AIProvider = (typeof AI_PROVIDERS)[number];

export const RATE_LIMITS = {
  free: { requestsPerMinute: 30, aiCompletionsPerDay: 200 },
  pro: { requestsPerMinute: 300, aiCompletionsPerDay: 10_000 },
  enterprise: { requestsPerMinute: 3_000, aiCompletionsPerDay: 1_000_000 },
} as const;
