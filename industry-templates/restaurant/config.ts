import type { IndustryTemplate } from "@/config/industry.config";

export const restaurantTemplate: IndustryTemplate = {
  id: "restaurant",
  name: { en: "Restaurant", es: "Restaurante" },
  tagline: {
    en: "Menu, orders, kitchen and delivery — branded for one venue or a chain.",
    es: "Menú, pedidos, cocina y delivery — para un local o cadena.",
  },
  description: {
    en: "Online menu, product catalog with categories, cart and checkout, kitchen-side order management, WhatsApp pickup/delivery notifications.",
    es: "Menú online, catálogo, carrito y checkout, gestión de pedidos en cocina, notificaciones WhatsApp para pickup/delivery.",
  },
  icon: "UtensilsCrossed",
  recommendedArchetype: "marketplace",
  modules: [
    "payments",
    "communication-center",
    "notifications",
    "users",
    "analytics",
    "dynamic-content",
    "media-manager",
  ],
  roles: [
    { key: "owner", label: { en: "Owner", es: "Dueño" }, description: { en: "Top-level account holder.", es: "Titular de la cuenta." } },
    { key: "admin", label: { en: "Manager", es: "Encargado" }, description: { en: "Manages one venue.", es: "Gestiona una sucursal." } },
    { key: "kitchen", label: { en: "Kitchen", es: "Cocina" }, description: { en: "Updates order prep status.", es: "Actualiza estado de preparación." } },
    { key: "delivery", label: { en: "Delivery", es: "Repartidor" }, description: { en: "Picks up and delivers orders.", es: "Recoge y entrega pedidos." } },
    { key: "customer", label: { en: "Customer", es: "Cliente" }, description: { en: "Browses menu, places orders.", es: "Ve el menú, hace pedidos." } },
  ],
  dashboardSections: [
    { key: "menu", label: { en: "Menu", es: "Menú" }, href: "/dashboard", icon: "Menu" },
    { key: "orders", label: { en: "Orders", es: "Pedidos" }, href: "/dashboard", icon: "Receipt" },
    { key: "profile", label: { en: "Profile", es: "Perfil" }, href: "/dashboard/profile", icon: "UserCog" },
    { key: "inbox", label: { en: "Messages", es: "Mensajes" }, href: "/dashboard/messages", icon: "MessagesSquare" },
  ],
  adminSections: [
    { key: "menu", label: { en: "Menu manager", es: "Editor de menú" }, href: "/admin/content", icon: "FileText" },
    { key: "orders", label: { en: "Order operations", es: "Operación de pedidos" }, href: "/admin/payments", icon: "Receipt" },
    { key: "staff", label: { en: "Staff", es: "Personal" }, href: "/admin/users", icon: "Users" },
    { key: "comms", label: { en: "WhatsApp / SMS", es: "WhatsApp / SMS" }, href: "/admin/communications", icon: "MessagesSquare" },
  ],
  dataModels: [
    { name: "MenuCategory", fields: [{ name: "id", type: "uuid", required: true }, { name: "name", type: "string", required: true }, { name: "sortOrder", type: "int" }] },
    {
      name: "Product",
      fields: [
        { name: "id", type: "uuid", required: true },
        { name: "categoryId", type: "uuid", required: true },
        { name: "name", type: "string", required: true },
        { name: "description", type: "text" },
        { name: "price", type: "decimal", required: true },
        { name: "available", type: "boolean", required: true },
        { name: "imageUrl", type: "string" },
      ],
    },
    {
      name: "Order",
      fields: [
        { name: "id", type: "uuid", required: true },
        { name: "customerId", type: "uuid", required: true },
        { name: "status", type: "enum:received|preparing|ready|out_for_delivery|delivered|cancelled", required: true },
        { name: "total", type: "decimal", required: true },
        { name: "channel", type: "enum:pickup|delivery|dine_in" },
        { name: "createdAt", type: "timestamp", required: true },
      ],
    },
  ],
  communicationFlows: [
    { id: "order-confirmation", label: { en: "Order confirmation", es: "Confirmación de pedido" }, steps: ["customer.places_order", "whatsapp.send_receipt", "email.send_receipt"] },
    { id: "order-status-update", label: { en: "Order status update", es: "Cambio de estado de pedido" }, steps: ["kitchen.updates_status", "whatsapp.notify_customer"] },
  ],
  paymentFlows: [
    { id: "checkout", label: { en: "Online checkout", es: "Checkout online" }, steps: ["cart.review", "payment.method_select", "payment.confirm", "order.create"] },
  ],
  notificationFlows: [
    { id: "kitchen-ticket", label: { en: "Kitchen ticket", es: "Comanda" }, steps: ["order.created", "kitchen.in_app_notification"] },
  ],
  requiredIntegrations: ["clerk", "neon"],
  optionalIntegrations: ["stripe", "mercadopago", "twilio", "resend", "google-maps"],
};
