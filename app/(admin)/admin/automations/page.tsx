import { AdminStubPage } from "@/components/admin/AdminStubPage";

export default function AutomationsAdminPage() {
  return (
    <AdminStubPage
      title="Automation Engine"
      description="Event-driven workflows. When X happens, do Y."
      capabilities={[
        "Triggers: any platform event",
        "Actions: WhatsApp / email / SMS / push / webhook / AI run",
        "Conditional branches + delays",
        "Per-tenant rule library",
      ]}
    />
  );
}
