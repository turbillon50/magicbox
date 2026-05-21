import type { Metadata } from "next";
import { Card, CardContent } from "@/components/ui/card";
import { PageHero } from "@/components/marketing/PageHero";
import { MODULE_LIST } from "@/config/modules.config";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Sparkles } from "lucide-react";

export const metadata: Metadata = { title: "Features" };

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        title="Features"
        lead="Everything you need to ship a premium app — and nothing you don't."
      />
      <section className="container pb-20">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {MODULE_LIST.map((m) => {
            const Icon = ((Icons as unknown as Record<string, LucideIcon>)[m.icon] ?? Sparkles);
            return (
              <Card key={m.id}>
                <CardContent className="p-5">
                  <div className="flex items-center gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-lg bg-accent-violet/15 text-accent-violet">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-headline-sm">{m.name.en}</h3>
                  </div>
                  <p className="mt-3 text-xs text-on-surface-variant">{m.description.en}</p>
                  <p className="mt-3 text-[10px] uppercase tracking-widest text-on-surface-variant">
                    {m.category}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>
    </>
  );
}
