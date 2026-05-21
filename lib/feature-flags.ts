import { getFlagDefault } from "@/config/feature-flags.config";

/**
 * Server-side flag check. Reads DB overrides when DATABASE_URL is set,
 * otherwise falls back to declared defaults.
 */
export async function isFeatureEnabled(key: string): Promise<boolean> {
  // TODO: read from `feature_flags` table when DB is configured.
  return getFlagDefault(key);
}
