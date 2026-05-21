import { isIntegrationConfigured } from "@/config/integrations.config";

const ID = "mercadopago" as const;

export const mercadopagoIntegration = {
  id: ID,
  isConfigured: () => isIntegrationConfigured(ID),
};
