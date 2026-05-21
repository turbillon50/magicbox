import type { Metadata } from "next";
import { Card, CardContent } from "@/components/ui/card";
import { PageHero } from "@/components/marketing/PageHero";

export const metadata: Metadata = { title: "FAQ" };

const faqs = [
  {
    q: "What is this template?",
    a: "A production-ready, forkable foundation for building client apps quickly — restaurant, real-estate, school, business-network, security-inspections and more.",
  },
  {
    q: "Can I deploy it without any API keys?",
    a: "Yes. The app boots in demo mode. Every screen renders. Integrations show as 'setup required' until you add the corresponding env vars.",
  },
  {
    q: "Which auth provider is wired in?",
    a: "Clerk. Without Clerk env vars, the app uses a demo super-admin so every screen is browseable.",
  },
  {
    q: "Can I switch the UI visually?",
    a: "Yes — six UI archetypes (fintech, cinematic, operations, productivity, marketplace, messaging). Toggle from /admin/ui-mode.",
  },
  {
    q: "Can I add another industry template?",
    a: "Drop a new folder under /industry-templates and register it in /config/industry.config.ts.",
  },
  {
    q: "Where do I edit legal pages?",
    a: "From /admin/legal. Defaults ship in /config and persist to DB once you wire one up.",
  },
];

export default function FAQPage() {
  return (
    <>
      <PageHero
        title="Frequently asked questions"
        lead="Browse answers organized by topic. Can't find what you need? Contact support."
      />
      <section className="container pb-24">
        <div className="grid gap-3 md:grid-cols-2">
          {faqs.map((f) => (
            <Card key={f.q}>
              <CardContent className="p-6">
                <h3 className="text-headline-sm">{f.q}</h3>
                <p className="mt-2 text-sm text-on-surface-variant">{f.a}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}
