import { AdminStubPage } from "@/components/admin/AdminStubPage";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ROLES, roleLabels, rolePermissions } from "@/config/roles.config";

export default function RolesAdminPage() {
  return (
    <AdminStubPage
      title="Roles"
      description="Permission groups assigned to users."
      capabilities={["Edit role permissions", "Create custom roles", "Assign roles to users"]}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {ROLES.map((r) => (
          <Card key={r}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <h3 className="text-headline-sm">{roleLabels[r].en}</h3>
                <Badge variant="violet">{rolePermissions[r].length} perms</Badge>
              </div>
              <p className="mt-1 font-mono text-xs text-on-surface-variant">{r}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </AdminStubPage>
  );
}
