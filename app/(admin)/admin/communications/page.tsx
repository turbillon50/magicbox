import { AdminStubPage } from "@/components/admin/AdminStubPage";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { channelLabels } from "@/config/communication.config";
import { AUDIENCE_SELECTORS } from "@/config/communication.config";

export default function CommunicationsAdminPage() {
  return (
    <AdminStubPage
      title="Communications"
      description="Multi-channel router: in-app, email, WhatsApp, SMS, push."
      capabilities={[
        "Compose announcements by role / group / status / location / module / tag / individual",
        "Templates with variables",
        "Scheduled + recurring broadcasts",
        "Read receipts + delivery status",
        "Support conversations",
      ]}
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {channelLabels.map((c) => (
          <Card key={c.id}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <h3 className="text-headline-sm">{c.label.en}</h3>
                <Badge variant={c.requiresIntegration ? "amber" : "emerald"}>
                  {c.requiresIntegration ?? "always on"}
                </Badge>
              </div>
              <p className="mt-1 text-xs text-on-surface-variant">{c.description.en}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="mt-4">
        <CardContent className="p-6">
          <h3 className="text-headline-sm">Audience selectors</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {AUDIENCE_SELECTORS.map((a) => (
              <Badge key={a} variant="neutral">
                <span className="font-mono text-[10px]">{a}</span>
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </AdminStubPage>
  );
}
