import { isIntegrationConfigured } from "@/config/integrations.config";

const ID = "vercel" as const;

export const vercelIntegration = {
  id: ID,
  isConfigured: () => isIntegrationConfigured(ID),
};
