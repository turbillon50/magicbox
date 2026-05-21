/**
 * Drizzle + Neon client. Lazily initializes; safe to import without DATABASE_URL —
 * calls that touch the DB return empty in demo mode.
 */

import { drizzle } from "drizzle-orm/neon-http";
import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

let client: ReturnType<typeof drizzle> | null = null;

export function db() {
  if (client) return client;
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL is not configured. The app is running in demo mode.");
  }
  const sql: NeonQueryFunction<boolean, boolean> = neon(url);
  client = drizzle(sql);
  return client;
}

export const IS_DB_CONFIGURED = Boolean(process.env.DATABASE_URL);
