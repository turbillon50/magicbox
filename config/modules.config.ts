/**
 * Module registry — declarative list of feature modules available to mount.
 * Each module owns its own routes, nav items, admin pages and schema. Toggle
 * `enabled` to turn modules on/off without rewriting code. Per-tenant DB
 * overrides win at runtime.
 */

export type ModuleId =
  | "auth"
  | "users"
  | "roles"
  | "permissions"
  | "admin"
  | "analytics"
  | "payments"
  | "notifications"
  | "communication-center"
  | "knowledge-center"
  | "legal-center"
  | "press-room"
  | "media-manager"
  | "dynamic-content"
  | "api-center"
  | "usage-billing"
  | "automation-engine"
  | "webhook-center"
  | "social-engine"
  | "maps"
  | "ai-actions"
  | "audit-logs"
  | "feature-flags"
  | "ui-archetypes";

export type ModuleCategory = "core" | "ops" | "growth" | "ai" | "system";

export interface ModuleEntry {
  id: ModuleId;
  enabled: boolean;
  category: ModuleCategory;
  name: { en: string; es: string };
  description: { en: string; es: string };
  icon: string;
  routes: string[];
  navItems: Array<{
    label: { en: string; es: string };
    href: string;
    icon: string;
    surface: "dashboard" | "admin";
  }>;
  permissions: string[];
}

export const modulesConfig: Record<ModuleId, ModuleEntry> = {
  auth: {
    id: "auth",
    enabled: true,
    category: "core",
    name: { en: "Auth", es: "Auth" },
    description: {
      en: "Clerk-backed authentication with demo-mode fallback.",
      es: "Autenticación con Clerk + fallback en modo demo.",
    },
    icon: "Key",
    routes: ["/sign-in", "/sign-up"],
    navItems: [],
    permissions: [],
  },
  users: {
    id: "users",
    enabled: true,
    category: "core",
    name: { en: "Users", es: "Usuarios" },
    description: {
      en: "Application user profiles separate from Clerk identities.",
      es: "Perfiles de usuario operativos separados de la identidad de Clerk.",
    },
    icon: "Users",
    routes: ["/dashboard/profile", "/admin/users"],
    navItems: [
      {
        label: { en: "Profile", es: "Perfil" },
        href: "/dashboard/profile",
        icon: "UserCog",
        surface: "dashboard",
      },
    ],
    permissions: [],
  },
  roles: {
    id: "roles",
    enabled: true,
    category: "core",
    name: { en: "Roles", es: "Roles" },
    description: {
      en: "Permission groups assigned to users.",
      es: "Grupos de permisos asignados a usuarios.",
    },
    icon: "ShieldCheck",
    routes: ["/admin/roles"],
    navItems: [],
    permissions: ["roles.view"],
  },
  permissions: {
    id: "permissions",
    enabled: true,
    category: "core",
    name: { en: "Permissions", es: "Permisos" },
    description: {
      en: "Atomic permission catalog and per-user overrides.",
      es: "Catálogo de permisos atómicos y overrides por usuario.",
    },
    icon: "Lock",
    routes: ["/admin/permissions"],
    navItems: [],
    permissions: ["roles.view"],
  },
  admin: {
    id: "admin",
    enabled: true,
    category: "system",
    name: { en: "Admin", es: "Admin" },
    description: {
      en: "Enterprise admin dashboard shell.",
      es: "Shell del dashboard de administración enterprise.",
    },
    icon: "LayoutDashboard",
    routes: ["/admin"],
    navItems: [],
    permissions: [],
  },
  analytics: {
    id: "analytics",
    enabled: true,
    category: "core",
    name: { en: "Analytics", es: "Analítica" },
    description: { en: "KPIs and platform-wide telemetry.", es: "KPIs y telemetría general." },
    icon: "BarChart3",
    routes: ["/admin/analytics"],
    navItems: [],
    permissions: ["analytics.view"],
  },
  payments: {
    id: "payments",
    enabled: true,
    category: "core",
    name: { en: "Payments", es: "Pagos" },
    description: {
      en: "Stripe + Mercado Pago unified payment flows.",
      es: "Flujos de pago unificados con Stripe + Mercado Pago.",
    },
    icon: "CreditCard",
    routes: ["/admin/payments", "/dashboard/billing"],
    navItems: [
      {
        label: { en: "Billing", es: "Facturación" },
        href: "/dashboard/billing",
        icon: "CreditCard",
        surface: "dashboard",
      },
    ],
    permissions: [],
  },
  notifications: {
    id: "notifications",
    enabled: true,
    category: "core",
    name: { en: "Notifications", es: "Notificaciones" },
    description: {
      en: "Low-level notification delivery (email, SMS, WhatsApp, push).",
      es: "Entrega de notificaciones de bajo nivel (email, SMS, WhatsApp, push).",
    },
    icon: "Bell",
    routes: ["/dashboard/notifications"],
    navItems: [
      {
        label: { en: "Notifications", es: "Notificaciones" },
        href: "/dashboard/notifications",
        icon: "Bell",
        surface: "dashboard",
      },
    ],
    permissions: [],
  },
  "communication-center": {
    id: "communication-center",
    enabled: true,
    category: "core",
    name: { en: "Communication Center", es: "Centro de Comunicación" },
    description: {
      en: "Universal multi-channel inbox: in-app, email, WhatsApp, SMS, push.",
      es: "Bandeja multi-canal universal: in-app, email, WhatsApp, SMS, push.",
    },
    icon: "MessagesSquare",
    routes: ["/dashboard/messages", "/admin/communications"],
    navItems: [
      {
        label: { en: "Messages", es: "Mensajes" },
        href: "/dashboard/messages",
        icon: "MessagesSquare",
        surface: "dashboard",
      },
    ],
    permissions: [],
  },
  "knowledge-center": {
    id: "knowledge-center",
    enabled: true,
    category: "ops",
    name: { en: "Knowledge Center", es: "Centro de Conocimiento" },
    description: {
      en: "Articles, tutorials and onboarding library.",
      es: "Librería de artículos, tutoriales y onboarding.",
    },
    icon: "BookOpen",
    routes: ["/knowledge", "/admin/knowledge"],
    navItems: [],
    permissions: [],
  },
  "legal-center": {
    id: "legal-center",
    enabled: true,
    category: "ops",
    name: { en: "Legal Center", es: "Centro Legal" },
    description: {
      en: "Terms, privacy, cookies, deletion and regional addenda.",
      es: "Términos, privacidad, cookies, eliminación y addenda regional.",
    },
    icon: "ScrollText",
    routes: ["/terms", "/privacy", "/cookies", "/delete-account", "/admin/legal"],
    navItems: [],
    permissions: [],
  },
  "press-room": {
    id: "press-room",
    enabled: true,
    category: "ops",
    name: { en: "Press Room", es: "Sala de Prensa" },
    description: {
      en: "Brand kit, releases and media contact.",
      es: "Kit de marca, comunicados y contacto a medios.",
    },
    icon: "Newspaper",
    routes: ["/press", "/admin/press"],
    navItems: [],
    permissions: [],
  },
  "media-manager": {
    id: "media-manager",
    enabled: true,
    category: "ops",
    name: { en: "Media Manager", es: "Manager de Medios" },
    description: {
      en: "Folder-based media library shared across modules.",
      es: "Librería de medios por carpetas compartida entre módulos.",
    },
    icon: "Image",
    routes: ["/admin/media"],
    navItems: [],
    permissions: ["media.view"],
  },
  "dynamic-content": {
    id: "dynamic-content",
    enabled: true,
    category: "ops",
    name: { en: "Dynamic Content", es: "Contenido Dinámico" },
    description: {
      en: "Editable content blocks across the app.",
      es: "Bloques de contenido editables en toda la app.",
    },
    icon: "FileText",
    routes: ["/admin/content"],
    navItems: [],
    permissions: ["content.view"],
  },
  "api-center": {
    id: "api-center",
    enabled: true,
    category: "growth",
    name: { en: "API Center", es: "Centro API" },
    description: {
      en: "API keys, docs, usage and credits for resale.",
      es: "API keys, docs, uso y créditos para reventa.",
    },
    icon: "KeyRound",
    routes: ["/dashboard/api-center", "/admin/api-center"],
    navItems: [
      {
        label: { en: "API", es: "API" },
        href: "/dashboard/api-center",
        icon: "KeyRound",
        surface: "dashboard",
      },
    ],
    permissions: [],
  },
  "usage-billing": {
    id: "usage-billing",
    enabled: true,
    category: "growth",
    name: { en: "Usage & Billing", es: "Uso y Facturación" },
    description: {
      en: "Metered usage, AI/API resale ledger and margin tracking.",
      es: "Uso medido, ledger de reventa de AI/API y márgenes.",
    },
    icon: "Coins",
    routes: ["/admin/usage"],
    navItems: [],
    permissions: ["api.usage.view"],
  },
  "automation-engine": {
    id: "automation-engine",
    enabled: false,
    category: "growth",
    name: { en: "Automation Engine", es: "Motor de Automatización" },
    description: {
      en: "Event-driven workflows: when X happens, do Y.",
      es: "Workflows event-driven: cuando ocurre X, hace Y.",
    },
    icon: "Workflow",
    routes: ["/admin/automations"],
    navItems: [],
    permissions: ["automation.view"],
  },
  "webhook-center": {
    id: "webhook-center",
    enabled: true,
    category: "system",
    name: { en: "Webhook Center", es: "Centro de Webhooks" },
    description: {
      en: "Inbound + outbound webhooks with retry and DLQ.",
      es: "Webhooks entrantes y salientes con reintento y DLQ.",
    },
    icon: "Webhook",
    routes: ["/admin/integrations"],
    navItems: [],
    permissions: ["integrations.manage"],
  },
  "social-engine": {
    id: "social-engine",
    enabled: true,
    category: "ops",
    name: { en: "Social Engine", es: "Motor Social" },
    description: {
      en: "Social links, OG cards and optional auto-post.",
      es: "Enlaces sociales, OG cards y auto-post opcional.",
    },
    icon: "Share2",
    routes: ["/admin/settings"],
    navItems: [],
    permissions: [],
  },
  maps: {
    id: "maps",
    enabled: true,
    category: "core",
    name: { en: "Maps", es: "Mapas" },
    description: {
      en: "Google Maps wrapper with demo fallback.",
      es: "Wrapper de Google Maps con fallback demo.",
    },
    icon: "MapPin",
    routes: [],
    navItems: [],
    permissions: [],
  },
  "ai-actions": {
    id: "ai-actions",
    enabled: true,
    category: "ai",
    name: { en: "AI Actions", es: "Acciones AI" },
    description: {
      en: "OpenRouter-backed AI runner used across modules.",
      es: "Runner AI sobre OpenRouter usado por todos los módulos.",
    },
    icon: "Sparkles",
    routes: [],
    navItems: [],
    permissions: [],
  },
  "audit-logs": {
    id: "audit-logs",
    enabled: true,
    category: "system",
    name: { en: "Audit Logs", es: "Audit Logs" },
    description: {
      en: "Append-only log of sensitive actions.",
      es: "Log append-only de acciones sensibles.",
    },
    icon: "History",
    routes: ["/admin/audit-logs"],
    navItems: [],
    permissions: ["audit.view"],
  },
  "feature-flags": {
    id: "feature-flags",
    enabled: true,
    category: "system",
    name: { en: "Feature Flags", es: "Feature Flags" },
    description: {
      en: "Runtime feature switches with per-tenant overrides.",
      es: "Switches de features en runtime con overrides por tenant.",
    },
    icon: "Flag",
    routes: [],
    navItems: [],
    permissions: ["feature_flags.manage"],
  },
  "ui-archetypes": {
    id: "ui-archetypes",
    enabled: true,
    category: "system",
    name: { en: "UI Archetypes", es: "Arquetipos UI" },
    description: {
      en: "Visual operating modes — same logic, different presentation.",
      es: "Modos visuales — misma lógica, distinta presentación.",
    },
    icon: "Brush",
    routes: ["/admin/ui-mode"],
    navItems: [],
    permissions: [],
  },
};

export const MODULE_LIST = Object.values(modulesConfig);

export function getEnabledModules(): ModuleEntry[] {
  return MODULE_LIST.filter((m) => m.enabled);
}

export function isModuleEnabled(id: ModuleId): boolean {
  return modulesConfig[id]?.enabled ?? false;
}
