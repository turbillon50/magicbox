import type { IndustryTemplate } from "@/config/industry.config";

export const businessNetworkTemplate: IndustryTemplate = {
  id: "business-network",
  name: { en: "Business Network", es: "Red de Negocios" },
  tagline: {
    en: "Local business directory with memberships, referrals and a community feed.",
    es: "Directorio local con membresías, referidos y feed comunitario.",
  },
  description: {
    en: "Multi-tenant directory: business profiles, categories, memberships, referrals, internal messaging, promotions, admin approval flow, community feed shell.",
    es: "Directorio multi-tenant: perfiles, categorías, membresías, referidos, mensajería interna, promociones, aprobación admin, feed comunitario.",
  },
  icon: "Network",
  recommendedArchetype: "marketplace",
  modules: ["communication-center", "users", "notifications", "analytics", "dynamic-content", "media-manager"],
  roles: [
    { key: "network_admin", label: { en: "Network admin", es: "Admin de la red" }, description: { en: "Curates the directory and community.", es: "Cura el directorio y la comunidad." } },
    { key: "business_owner", label: { en: "Business owner", es: "Dueño de negocio" }, description: { en: "Manages their business profile.", es: "Gestiona su perfil de negocio." } },
    { key: "member", label: { en: "Member", es: "Miembro" }, description: { en: "Belongs to the community.", es: "Pertenece a la comunidad." } },
    { key: "guest", label: { en: "Guest", es: "Invitado" }, description: { en: "Browses the public directory.", es: "Explora el directorio público." } },
  ],
  dashboardSections: [
    { key: "directory", label: { en: "Directory", es: "Directorio" }, href: "/dashboard", icon: "Network" },
    { key: "messages", label: { en: "Messages", es: "Mensajes" }, href: "/dashboard/messages", icon: "MessagesSquare" },
    { key: "membership", label: { en: "Membership", es: "Membresía" }, href: "/dashboard/billing", icon: "BadgeCheck" },
    { key: "profile", label: { en: "Profile", es: "Perfil" }, href: "/dashboard/profile", icon: "UserCog" },
  ],
  adminSections: [
    { key: "businesses", label: { en: "Businesses", es: "Negocios" }, href: "/admin/content", icon: "Network" },
    { key: "members", label: { en: "Members", es: "Miembros" }, href: "/admin/users", icon: "Users" },
    { key: "announcements", label: { en: "Announcements", es: "Anuncios" }, href: "/admin/communications", icon: "Megaphone" },
  ],
  dataModels: [
    {
      name: "Business",
      fields: [
        { name: "id", type: "uuid", required: true },
        { name: "ownerId", type: "uuid", required: true },
        { name: "name", type: "string", required: true },
        { name: "categoryId", type: "uuid" },
        { name: "status", type: "enum:pending|approved|suspended|rejected", required: true },
        { name: "verified", type: "boolean" },
      ],
    },
    {
      name: "Membership",
      fields: [
        { name: "id", type: "uuid", required: true },
        { name: "userId", type: "uuid", required: true },
        { name: "tier", type: "enum:free|business|premium" },
        { name: "status", type: "enum:active|past_due|cancelled" },
      ],
    },
  ],
  communicationFlows: [
    { id: "business-approval", label: { en: "Business approval", es: "Aprobación de negocio" }, steps: ["owner.submits", "admin.reviews", "email.notify_decision"] },
    { id: "network-announcement", label: { en: "Network announcement", es: "Anuncio de la red" }, steps: ["admin.composes", "broadcast.send_all_members"] },
  ],
  paymentFlows: [
    { id: "membership-subscription", label: { en: "Membership subscription", es: "Suscripción de membresía" }, steps: ["user.picks_tier", "payment.confirm", "membership.activate"] },
  ],
  notificationFlows: [
    { id: "new-business", label: { en: "New business", es: "Nuevo negocio" }, steps: ["business.approved", "members.notify_by_geo"] },
  ],
  requiredIntegrations: ["clerk", "neon"],
  optionalIntegrations: ["stripe", "mercadopago", "twilio", "resend", "google-maps"],
};
