import { AdminStubPage } from "@/components/admin/AdminStubPage";
import { Card, CardContent } from "@/components/ui/card";

export default function UsersAdminPage() {
  return (
    <AdminStubPage
      title="Users"
      description="Application user records (separate from Clerk identities)."
      capabilities={[
        "Search + filter by role / status",
        "Impersonate (super-admin only)",
        "Suspend / restore",
        "Per-user permission overrides",
      ]}
    >
      <Card>
        <CardContent className="p-10 text-center text-sm text-on-surface-variant">
          No users yet. They appear here as they sign up.
        </CardContent>
      </Card>
    </AdminStubPage>
  );
}
