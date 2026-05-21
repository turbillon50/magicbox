import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, MessagesSquare, Bell, KeyRound, CreditCard, UserCog, Settings, LifeBuoy } from "lucide-react";

const shortcuts = [
  { icon: MessagesSquare, title: "Messages", description: "Multi-channel inbox.", href: "/dashboard/messages" },
  { icon: Bell, title: "Notifications", description: "Manage delivery preferences.", href: "/dashboard/notifications" },
  { icon: KeyRound, title: "API Center", description: "Keys, usage and credits.", href: "/dashboard/api-center" },
  { icon: CreditCard, title: "Billing", description: "Plan, methods and invoices.", href: "/dashboard/billing" },
  { icon: UserCog, title: "Profile", description: "Personal details and prefs.", href: "/dashboard/profile" },
  { icon: Settings, title: "Settings", description: "Appearance, security, devices.", href: "/dashboard/settings" },
  { icon: LifeBuoy, title: "Help", description: "Knowledge and support.", href: "/dashboard/help" },
];

export default async function DashboardHome() {
  const user = await getCurrentUser();
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-on-surface-variant">
          Dashboard
        </p>
        <h1 className="text-headline-xl">
          <span className="text-gradient">Hi, {user?.fullName ?? user?.email}</span>
        </h1>
        <Badge variant="violet">{user?.role}</Badge>
      </header>

      <section>
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-on-surface-variant">
          Quick access
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {shortcuts.map((s) => (
            <Link key={s.title} href={s.href}>
              <Card className="group transition-colors hover:bg-surface-high">
                <CardContent className="flex items-start gap-3 p-5">
                  <div className="grid h-10 w-10 place-items-center rounded-lg bg-accent-violet/15 text-accent-violet">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="text-headline-sm">{s.title}</h3>
                      <ArrowUpRight className="h-4 w-4 text-on-surface-variant transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </div>
                    <p className="mt-1 text-xs text-on-surface-variant">{s.description}</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
