import { isIntegrationConfigured } from "@/config/integrations.config";

const ID = "neon" as const;

export const neonIntegration = {
  id: ID,
  isConfigured: () => isIntegrationConfigured(ID),
};
