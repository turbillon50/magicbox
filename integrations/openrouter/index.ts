import { isIntegrationConfigured } from "@/config/integrations.config";

const ID = "openrouter" as const;

export const openrouterIntegration = {
  id: ID,
  isConfigured: () => isIntegrationConfigured(ID),
};
