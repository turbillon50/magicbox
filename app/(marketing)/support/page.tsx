import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { PageHero } from "@/components/marketing/PageHero";
import { Mail, MessageSquare, BookOpen, LifeBuoy } from "lucide-react";

export const metadata: Metadata = { title: "Support" };

const entries = [
  { icon: BookOpen, title: "Knowledge", description: "Guides, tutorials and onboarding.", href: "/knowledge" },
  { icon: LifeBuoy, title: "FAQ", description: "Common questions, organized by topic.", href: "/faq" },
  { icon: MessageSquare, title: "Chat with us", description: "Start an in-app conversation after login.", href: "/sign-in" },
  { icon: Mail, title: "Email support", description: "Reach the team directly.", href: "/contact" },
];

export default function SupportPage() {
  return (
    <>
      <PageHero title="Support" lead="We're here to help. Pick the channel that fits." />
      <section className="container pb-20">
        <div className="grid gap-4 sm:grid-cols-2">
          {entries.map((e) => (
            <Link key={e.title} href={e.href}>
              <Card className="transition-colors hover:bg-surface-high">
                <CardContent className="flex items-start gap-3 p-5">
                  <div className="grid h-10 w-10 place-items-center rounded-lg bg-accent-violet/15 text-accent-violet">
                    <e.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-headline-sm">{e.title}</h3>
                    <p className="mt-1 text-xs text-on-surface-variant">{e.description}</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
