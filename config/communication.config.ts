/**
 * Communication Center configuration. Channels, templates, fan-out targets and
 * default routing rules.
 */

export const COMMUNICATION_CHANNELS = [
  "in_app",
  "email",
  "sms",
  "whatsapp",
  "push",
] as const;

export type CommunicationChannel = (typeof COMMUNICATION_CHANNELS)[number];

export interface ChannelDefinition {
  id: CommunicationChannel;
  label: { en: string; es: string };
  icon: string;
  requiresIntegration: string | null;
  description: { en: string; es: string };
}

export const channels: Record<CommunicationChannel, ChannelDefinition> = {
  in_app: {
    id: "in_app",
    label: { en: "In-app", es: "In-app" },
    icon: "Bell",
    requiresIntegration: null,
    description: {
      en: "Real-time notifications inside the dashboard.",
      es: "Notificaciones en tiempo real dentro del dashboard.",
    },
  },
  email: {
    id: "email",
    label: { en: "Email", es: "Email" },
    icon: "Mail",
    requiresIntegration: "resend",
    description: {
      en: "Receipts, security and product updates via Resend.",
      es: "Recibos, seguridad y updates de producto vía Resend.",
    },
  },
  sms: {
    id: "sms",
    label: { en: "SMS", es: "SMS" },
    icon: "MessageSquare",
    requiresIntegration: "twilio",
    description: {
      en: "High-delivery SMS via Twilio.",
      es: "SMS con alta entrega vía Twilio.",
    },
  },
  whatsapp: {
    id: "whatsapp",
    label: { en: "WhatsApp", es: "WhatsApp" },
    icon: "MessagesSquare",
    requiresIntegration: "twilio",
    description: {
      en: "Operational WhatsApp via Twilio.",
      es: "WhatsApp operativo vía Twilio.",
    },
  },
  push: {
    id: "push",
    label: { en: "Push", es: "Push" },
    icon: "Smartphone",
    requiresIntegration: null,
    description: {
      en: "PWA push notifications.",
      es: "Notificaciones push del PWA.",
    },
  },
};

export const AUDIENCE_SELECTORS = [
  "role",
  "group",
  "status",
  "location",
  "module",
  "tag",
  "individual",
] as const;

export type AudienceSelector = (typeof AUDIENCE_SELECTORS)[number];

export const channelLabels = COMMUNICATION_CHANNELS.map((c) => channels[c]);
