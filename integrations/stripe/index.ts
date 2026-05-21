import { isIntegrationConfigured } from "@/config/integrations.config";

const ID = "stripe" as const;

export const stripeIntegration = {
  id: ID,
  isConfigured: () => isIntegrationConfigured(ID),
};
