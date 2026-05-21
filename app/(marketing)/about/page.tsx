import type { Metadata } from "next";
import { Card, CardContent } from "@/components/ui/card";
import { PageHero } from "@/components/marketing/PageHero";
import { appConfig } from "@/config/app.config";
import { Building2, Mail, Globe } from "lucide-react";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  const cards = [
    { icon: Building2, title: "Company", value: appConfig.company.legalName, color: "violet" },
    { icon: Mail, title: "Support", value: appConfig.company.supportEmail, color: "cyan" },
    { icon: Globe, title: "Web", value: appConfig.url, color: "emerald" },
  ];

  return (
    <>
      <PageHero
        title="About"
        lead="We build the universal foundation that powers modern products."
      />
      <section className="container pb-20">
        <div className="grid gap-4 md:grid-cols-3">
          {cards.map((c) => (
            <Card key={c.title}>
              <CardContent className="p-6">
                <c.icon className={`h-5 w-5 text-accent-${c.color}`} />
                <h3 className="mt-2 text-headline-sm">{c.title}</h3>
                <p className="mt-1 text-sm text-on-surface-variant break-all">{c.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}
