import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { KeyRound, BarChart3, Coins, BookOpen, History } from "lucide-react";
import { SERVICE_PRICING } from "@/config/api.config";

export default function APICenterPage() {
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant">
          Developer
        </p>
        <h1 className="text-headline-xl">API Center</h1>
        <p className="text-sm text-on-surface-variant">
          API keys, usage telemetry, prepaid credits and resale-ready ledger.
        </p>
      </header>

      <Tabs defaultValue="keys">
        <TabsList>
          <TabsTrigger value="keys">
            <KeyRound className="h-3.5 w-3.5" /> Keys
          </TabsTrigger>
          <TabsTrigger value="usage">
            <BarChart3 className="h-3.5 w-3.5" /> Usage
          </TabsTrigger>
          <TabsTrigger value="credits">
            <Coins className="h-3.5 w-3.5" /> Credits
          </TabsTrigger>
          <TabsTrigger value="docs">
            <BookOpen className="h-3.5 w-3.5" /> Docs
          </TabsTrigger>
          <TabsTrigger value="history">
            <History className="h-3.5 w-3.5" /> History
          </TabsTrigger>
        </TabsList>

        <TabsContent value="keys">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-headline-sm">Your API keys</h3>
                  <p className="text-xs text-on-surface-variant">Generate, view and revoke keys.</p>
                </div>
                <Button>Generate key</Button>
              </div>
              <p className="mt-6 text-sm text-on-surface-variant">No keys yet.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="usage">
          <Card>
            <CardContent className="p-6">
              <h3 className="text-headline-sm">Service catalog</h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {Object.entries(SERVICE_PRICING).map(([k, v]) => (
                  <Card key={k}>
                    <CardContent className="p-4">
                      <p className="font-mono text-xs">{k}</p>
                      <p className="mt-1 text-xs text-on-surface-variant">{v.description}</p>
                      <div className="mt-3 flex items-center gap-2 text-[11px]">
                        <Badge variant="violet">${v.salePrice}/{v.unit}</Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="credits">
          <Card>
            <CardContent className="p-6 text-sm text-on-surface-variant">
              Prepaid balance: <span className="font-mono">$0.00</span>. Top up to enable AI and metered services.
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="docs">
          <Card>
            <CardContent className="p-6 text-sm text-on-surface-variant">
              API documentation lives at <code className="font-mono">/api/docs</code> once you publish it.
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history">
          <Card>
            <CardContent className="p-6 text-sm text-on-surface-variant">
              Consumption history will appear here as your keys are used.
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
