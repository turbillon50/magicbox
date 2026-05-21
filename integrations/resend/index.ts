import { isIntegrationConfigured } from "@/config/integrations.config";

const ID = "resend" as const;

export const resendIntegration = {
  id: ID,
  isConfigured: () => isIntegrationConfigured(ID),
};
