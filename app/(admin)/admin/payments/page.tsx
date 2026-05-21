import { AdminStubPage } from "@/components/admin/AdminStubPage";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { isIntegrationConfigured } from "@/config/integrations.config";

export default function PaymentsAdminPage() {
  const stripeOn = isIntegrationConfigured("stripe");
  const mpOn = isIntegrationConfigured("mercadopago");

  return (
    <AdminStubPage
      title="Payments"
      description="Stripe + Mercado Pago unified payment operations."
      capabilities={["Charges, refunds and payouts", "Subscriptions", "Webhook router", "Per-tenant accounts"]}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-headline-sm">Stripe</h3>
              {stripeOn ? <Badge variant="emerald">connected</Badge> : <Badge variant="amber">demo</Badge>}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-headline-sm">Mercado Pago</h3>
              {mpOn ? <Badge variant="emerald">connected</Badge> : <Badge variant="amber">demo</Badge>}
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminStubPage>
  );
}
