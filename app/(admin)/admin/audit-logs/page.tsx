import { AdminStubPage } from "@/components/admin/AdminStubPage";
import { Card, CardContent } from "@/components/ui/card";

export default function AuditLogsAdminPage() {
  return (
    <AdminStubPage
      title="Audit Logs"
      description="Append-only log of sensitive actions. Who did what, when, from where."
      capabilities={[
        "Logins + impersonation",
        "Role / permission changes",
        "Payment + refund operations",
        "Integration key rotations",
        "Export to SIEM via webhook",
      ]}
    >
      <Card>
        <CardContent className="p-10 text-center text-sm text-on-surface-variant">
          No events captured yet. Logs populate as the app is used.
        </CardContent>
      </Card>
    </AdminStubPage>
  );
}
