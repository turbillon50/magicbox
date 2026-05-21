"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { uiModes, type UIArchetype } from "@/config/ui-mode.config";

export async function changeArchetype(value: UIArchetype) {
  if (!(value in uiModes)) return { error: "invalid archetype" } as const;
  const store = await cookies();
  store.set("vforge-archetype", value, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });
  revalidatePath("/", "layout");
  return { ok: true } as const;
}
