/**
 * Auth wrapper. When Clerk is configured (publishable + secret keys present)
 * it delegates to `@clerk/nextjs`. Otherwise it returns a demo super-admin
 * so every screen renders without authentication during showcases.
 */

import { rolePermissions, type Role } from "@/config/roles.config";
import type { PermissionKey } from "@/config/permissions.config";

export const IS_CLERK_CONFIGURED = Boolean(
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY && process.env.CLERK_SECRET_KEY,
);

export const IS_DEMO_MODE = !IS_CLERK_CONFIGURED;

export interface AuthUser {
  id: string;
  email: string;
  fullName: string | null;
  imageUrl: string | null;
  role: Role;
  permissions: PermissionKey[];
  isDemo: boolean;
}

const DEMO_USER: AuthUser = {
  id: "demo-user",
  email: "demo@vforge.app",
  fullName: "Demo User",
  imageUrl: null,
  role: "super_admin",
  permissions: rolePermissions.super_admin,
  isDemo: true,
};

export async function getCurrentUser(): Promise<AuthUser | null> {
  if (IS_DEMO_MODE) return DEMO_USER;

  try {
    const { currentUser } = await import("@clerk/nextjs/server");
    const u = await currentUser();
    if (!u) return null;

    const meta = (u.publicMetadata ?? {}) as { role?: Role };
    const role: Role = meta.role ?? "customer";

    return {
      id: u.id,
      email: u.primaryEmailAddress?.emailAddress ?? "",
      fullName: u.fullName,
      imageUrl: u.imageUrl ?? null,
      role,
      permissions: rolePermissions[role] ?? [],
      isDemo: false,
    };
  } catch {
    return null;
  }
}

export function hasPermission(user: AuthUser | null, perm: PermissionKey): boolean {
  if (!user) return false;
  return user.permissions.includes(perm);
}
