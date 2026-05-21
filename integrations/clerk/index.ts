import { isIntegrationConfigured } from "@/config/integrations.config";

const ID = "clerk" as const;

export const clerkIntegration = {
  id: ID,
  isConfigured: () => isIntegrationConfigured(ID),
};
