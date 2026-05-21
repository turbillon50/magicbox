import { isIntegrationConfigured } from "@/config/integrations.config";

const ID = "twilio" as const;

export const twilioIntegration = {
  id: ID,
  isConfigured: () => isIntegrationConfigured(ID),
};
