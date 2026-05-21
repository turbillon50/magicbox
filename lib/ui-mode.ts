/**
 * UI Archetype resolver — reads cookie and provides helpers for server components.
 */

import { cookies } from "next/headers";
import { DEFAULT_ARCHETYPE, uiModes, type UIArchetype } from "@/config/ui-mode.config";

const COOKIE = "vforge-archetype";

export async function getArchetype(): Promise<UIArchetype> {
  const store = await cookies();
  const raw = store.get(COOKIE)?.value;
  if (raw && raw in uiModes) return raw as UIArchetype;
  return DEFAULT_ARCHETYPE;
}

export function archetypeTokenStyle(archetype: UIArchetype): React.CSSProperties {
  return uiModes[archetype].tokens as unknown as React.CSSProperties;
}
