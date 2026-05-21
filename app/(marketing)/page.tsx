import Link from "next/link";
import { ArrowRight, Layers, Smartphone, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const highlights = [
  {
    icon: Layers,
    title: "Modular by design",
    description: "Toggle ecommerce, booking, marketplace, rides, CRM and more without rewriting the app.",
  },
  {
    icon: Smartphone,
    title: "Premium mobile experience",
    description: "Installable PWA with bottom nav, gestures and offline-ready foundations.",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise foundations",
    description: "Granular permissions, audit logs, feature flags, media manager and a status system.",
  },
];

export default function LandingPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 mesh-bg opacity-80" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-radial from-transparent via-background/30 to-background" />
        <div className="container relative pt-20 pb-20 md:pt-28 md:pb-28">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3 py-1 text-xs text-on-surface-variant">
              <Sparkles className="h-3 w-3 text-accent-violet" />
              Universal PWA Factory
            </span>
            <h1 className="text-balance text-headline-xl text-foreground sm:text-display-1">
              <span className="text-gradient">One foundation. Every application.</span>
            </h1>
            <p className="max-w-2xl text-pretty text-base text-on-surface-variant sm:text-lg">
              Modular, mobile-first, enterprise-grade. Generate restaurant, real-estate, school,
              business-network, security-inspection and SaaS apps from a single codebase.
            </p>
            <div className="mt-2 flex flex-col items-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="shadow-glow-sm">
                <Link href="/sign-up">
                  Get started
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/features">Browse features</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-16">
        <div className="grid gap-4 md:grid-cols-3">
          {highlights.map((h) => (
            <Card key={h.title} className="glass">
              <CardContent className="flex flex-col gap-3 p-6">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-accent-violet/15 text-accent-violet">
                  <h.icon className="h-5 w-5" />
                </div>
                <h3 className="text-headline-sm">{h.title}</h3>
                <p className="text-sm text-on-surface-variant">{h.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="container py-10">
        <p className="text-center text-xs font-medium uppercase tracking-widest text-on-surface-variant">
          Built on the modern stack
        </p>
        <p className="mt-3 text-center text-sm text-on-surface-variant">
          Next.js · TypeScript · Clerk · Neon · Stripe · Mercado Pago · Resend · Twilio · Google Maps · OpenRouter
        </p>
      </section>

      <section className="container pb-24 pt-10">
        <Card className="overflow-hidden border-border bg-gradient-to-br from-surface to-surface-low">
          <CardContent className="flex flex-col items-center gap-4 px-6 py-12 text-center sm:px-12">
            <h2 className="text-headline-lg sm:text-headline-xl">Stop rebuilding. Start shipping.</h2>
            <p className="max-w-xl text-sm text-on-surface-variant sm:text-base">
              Pick modules. Pick industry. Brand the app. Deploy to Vercel.
            </p>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="shadow-glow-sm">
                <Link href="/sign-up">Sign up free</Link>
              </Button>
              <Button asChild size="lg" variant="ghost">
                <Link href="/pricing">See pricing</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </>
  );
}
