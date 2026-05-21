import { AdminStubPage } from "@/components/admin/AdminStubPage";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { INTEGRATION_LIST, isIntegrationConfigured } from "@/config/integrations.config";
import { ExternalLink } from "lucide-react";

export default function IntegrationsAdminPage() {
  return (
    <AdminStubPage
      title="Integrations"
      description="Status of every external provider. Required vars are pulled from each integration definition."
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {INTEGRATION_LIST.map((i) => {
          const ok = isIntegrationConfigured(i.id);
          return (
            <Card key={i.id}>
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-headline-sm">{i.name}</h3>
                    <p className="text-[10px] uppercase tracking-widest text-on-surface-variant">
                      {i.category} {i.required ? " · required" : ""}
                    </p>
                  </div>
                  {ok ? (
                    <Badge variant="emerald">connected</Badge>
                  ) : (
                    <Badge variant="amber">missing env</Badge>
                  )}
                </div>
                <p className="mt-2 text-xs text-on-surface-variant">{i.description}</p>
                <div className="mt-3 flex flex-wrap gap-1">
                  {i.envVars.map((v) => (
                    <Badge key={v} variant="neutral">
                      <span className="font-mono text-[10px]">{v}</span>
                    </Badge>
                  ))}
                </div>
                <Button asChild size="sm" variant="outline" className="mt-4 w-full">
                  <a href={i.docsUrl} target="_blank" rel="noreferrer">
                    Docs <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </AdminStubPage>
  );
}
