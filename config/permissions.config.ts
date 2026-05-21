/**
 * Granular permission catalog. Permissions are atomic. Roles are permission groups.
 * Per-user overrides live in DB `user_permissions`. Add new keys here when a feature
 * needs gating.
 */

export const PERMISSIONS = {
  // Users
  USERS_VIEW: "users.view",
  USERS_MANAGE: "users.manage",
  USERS_DELETE: "users.delete",
  USERS_IMPERSONATE: "users.impersonate",

  // Roles & permissions
  ROLES_VIEW: "roles.view",
  ROLES_MANAGE: "roles.manage",
  PERMISSIONS_MANAGE: "permissions.manage",

  // Content
  CONTENT_VIEW: "content.view",
  CONTENT_EDIT: "content.edit",
  CONTENT_PUBLISH: "content.publish",

  // Legal / Knowledge / Press
  LEGAL_EDIT: "legal.edit",
  KNOWLEDGE_EDIT: "knowledge.edit",
  PRESS_EDIT: "press.edit",
  FAQ_EDIT: "faq.edit",

  // Media
  MEDIA_VIEW: "media.view",
  MEDIA_UPLOAD: "media.upload",
  MEDIA_DELETE: "media.delete",

  // Communication
  COMMUNICATION_VIEW: "communication.view",
  COMMUNICATION_SEND: "communication.send",
  COMMUNICATION_BROADCAST: "communication.broadcast",

  // Notifications
  NOTIFICATIONS_VIEW: "notifications.view",
  NOTIFICATIONS_SEND: "notifications.send",

  // Records (generic CRUD on industry models)
  RECORDS_VIEW: "records.view",
  RECORDS_CREATE: "records.create",
  RECORDS_EDIT: "records.edit",
  RECORDS_DELETE: "records.delete",

  // Analytics
  ANALYTICS_VIEW: "analytics.view",
  ANALYTICS_EXPORT: "analytics.export",

  // Payments
  PAYMENTS_VIEW: "payments.view",
  PAYMENTS_REFUND: "payments.refund",
  PAYMENTS_PAYOUT: "payments.payout",

  // API center
  API_KEYS_VIEW: "api.keys.view",
  API_KEYS_MANAGE: "api.keys.manage",
  API_USAGE_VIEW: "api.usage.view",

  // Automation
  AUTOMATION_VIEW: "automation.view",
  AUTOMATION_EDIT: "automation.edit",

  // Audit logs
  AUDIT_LOGS_VIEW: "audit.view",

  // Feature flags
  FEATURE_FLAGS_MANAGE: "feature_flags.manage",

  // Integrations
  INTEGRATIONS_MANAGE: "integrations.manage",

  // Support
  SUPPORT_VIEW: "support.view",
  SUPPORT_REPLY: "support.reply",
} as const;

export type PermissionKey = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];

export const ALL_PERMISSIONS = Object.values(PERMISSIONS) as PermissionKey[];

export function groupPermissionsByNamespace(): Record<string, PermissionKey[]> {
  return ALL_PERMISSIONS.reduce<Record<string, PermissionKey[]>>((acc, p) => {
    const ns = p.split(".")[0] ?? "other";
    (acc[ns] ||= []).push(p);
    return acc;
  }, {});
}
