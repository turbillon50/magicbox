import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/marketing/PageHero";
import { Check } from "lucide-react";

export const metadata: Metadata = { title: "Pricing" };

const plans = [
  {
    name: "Free",
    price: "$0",
    cadence: "forever",
    features: ["1 workspace", "Demo mode", "Public landing + admin", "Community support"],
    cta: { label: "Start free", href: "/sign-up" },
    highlight: false,
  },
  {
    name: "Pro",
    price: "$29",
    cadence: "per month",
    features: [
      "All free features",
      "Clerk auth + Neon DB",
      "Stripe / Mercado Pago payments",
      "WhatsApp + email channels",
      "10K AI completions / month",
    ],
    cta: { label: "Upgrade to Pro", href: "/contact" },
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    cadence: "annual",
    features: [
      "All Pro features",
      "Higher rate limits",
      "Dedicated support",
      "Custom domain + SSO",
      "Prepaid AI resale",
    ],
    cta: { label: "Talk to sales", href: "/contact" },
    highlight: false,
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHero title="Pricing" lead="Simple, predictable pricing. Edit plans from admin." />
      <section className="container pb-20">
        <div className="grid gap-4 md:grid-cols-3">
          {plans.map((p) => (
            <Card
              key={p.name}
              className={p.highlight ? "border-accent-violet/60 shadow-glow-sm" : ""}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-headline-md">{p.name}</h3>
                  {p.highlight && <Badge variant="violet">popular</Badge>}
                </div>
                <p className="mt-3">
                  <span className="text-3xl font-bold">{p.price}</span>
                  <span className="ml-1 text-xs text-on-surface-variant">{p.cadence}</span>
                </p>
                <ul className="mt-5 space-y-2 text-sm text-on-surface-variant">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 text-accent-emerald shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild className="mt-6 w-full" variant={p.highlight ? "default" : "outline"}>
                  <Link href={p.cta.href}>{p.cta.label}</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}
