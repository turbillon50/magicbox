import Link from "next/link";
import { Sparkles } from "lucide-react";
import { appConfig } from "@/config/app.config";
import { brandingConfig } from "@/config/branding.config";

const productLinks = [
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
];

const supportLinks = [
  { label: "Support", href: "/support" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
  { label: "Knowledge", href: "/knowledge" },
  { label: "Status", href: "/status" },
  { label: "Press", href: "/press" },
];

const legalLinks = [
  { label: "Terms", href: "/terms" },
  { label: "Privacy", href: "/privacy" },
  { label: "Cookies", href: "/cookies" },
  { label: "Delete account", href: "/delete-account" },
];

export function MarketingFooter() {
  return (
    <footer className="border-t border-border/70 bg-surface/40">
      <div className="container py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent-violet/15 text-accent-violet">
                <Sparkles className="h-4 w-4" />
              </span>
              <span className="text-base font-semibold">{appConfig.name}</span>
            </div>
            <p className="max-w-xs text-sm text-on-surface-variant">
              {brandingConfig.tagline.en}
            </p>
          </div>

          {[
            { title: "Product", links: productLinks },
            { title: "Support", links: supportLinks },
            { title: "Legal", links: legalLinks },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant">
                {col.title}
              </h4>
              <ul className="mt-3 space-y-2 text-sm">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-on-surface-variant hover:text-foreground"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-xs text-on-surface-variant sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {appConfig.company.legalName}. All rights reserved.
          </p>
          <p>
            v{appConfig.version} · {appConfig.env}
          </p>
        </div>
      </div>
    </footer>
  );
}
