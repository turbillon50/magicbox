import { isIntegrationConfigured } from "@/config/integrations.config";

const ID = "google-maps" as const;

export const google_mapsIntegration = {
  id: ID,
  isConfigured: () => isIntegrationConfigured(ID),
};
