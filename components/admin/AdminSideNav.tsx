"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  ShieldCheck,
  Lock,
  FileText,
  BookOpen,
  ScrollText,
  Newspaper,
  Image as ImageIcon,
  MessagesSquare,
  BarChart3,
  CreditCard,
  Plug,
  KeyRound,
  Activity,
  Workflow,
  Settings,
  History,
  Brush,
  Boxes,
} from "lucide-react";
import { cn } from "@/lib/utils";

const sections = [
  {
    title: "Core",
    items: [
      { href: "/admin", icon: LayoutDashboard, label: "Overview" },
      { href: "/admin/users", icon: Users, label: "Users" },
      { href: "/admin/roles", icon: ShieldCheck, label: "Roles" },
      { href: "/admin/permissions", icon: Lock, label: "Permissions" },
    ],
  },
  {
    title: "Content",
    items: [
      { href: "/admin/content", icon: FileText, label: "Content" },
      { href: "/admin/knowledge", icon: BookOpen, label: "Knowledge" },
      { href: "/admin/legal", icon: ScrollText, label: "Legal" },
      { href: "/admin/press", icon: Newspaper, label: "Press" },
      { href: "/admin/media", icon: ImageIcon, label: "Media" },
    ],
  },
  {
    title: "Ops",
    items: [
      { href: "/admin/communications", icon: MessagesSquare, label: "Communications" },
      { href: "/admin/automations", icon: Workflow, label: "Automations" },
    ],
  },
  {
    title: "Growth",
    items: [
      { href: "/admin/analytics", icon: BarChart3, label: "Analytics" },
      { href: "/admin/payments", icon: CreditCard, label: "Payments" },
      { href: "/admin/api-center", icon: KeyRound, label: "API Center" },
      { href: "/admin/usage", icon: Activity, label: "Usage" },
    ],
  },
  {
    title: "System",
    items: [
      { href: "/admin/integrations", icon: Plug, label: "Integrations" },
      { href: "/admin/industry", icon: Boxes, label: "Industry" },
      { href: "/admin/ui-mode", icon: Brush, label: "UI Mode" },
      { href: "/admin/audit-logs", icon: History, label: "Audit Logs" },
      { href: "/admin/settings", icon: Settings, label: "Settings" },
    ],
  },
];

export function AdminSideNav() {
  const pathname = usePathname();
  return (
    <aside className="hidden w-64 shrink-0 border-r border-border/60 px-3 py-6 md:block">
      <nav className="flex flex-col gap-4">
        {sections.map((section) => (
          <div key={section.title}>
            <p className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-widest text-on-surface-variant">
              {section.title}
            </p>
            <div className="flex flex-col">
              {section.items.map((item) => {
                const active =
                  item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
                      active
                        ? "bg-surface-high text-foreground"
                        : "text-on-surface-variant hover:bg-surface-high hover:text-foreground",
                    )}
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  );
}
