import Link from "next/link";
import { Sparkles, Search } from "lucide-react";
import { appConfig } from "@/config/app.config";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import type { AuthUser } from "@/lib/auth";

export function AppTopBar({ user }: { user: AuthUser }) {
  const initials = (user.fullName ?? user.email ?? "U").slice(0, 1).toUpperCase();
  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-background/70 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link href="/dashboard" className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent-violet/15 text-accent-violet">
            <Sparkles className="h-4 w-4" />
          </span>
          <span className="text-base font-semibold tracking-tight">{appConfig.name}</span>
        </Link>

        <div className="hidden flex-1 max-w-md md:flex">
          <div className="flex h-9 w-full items-center gap-2 rounded-md border border-border bg-surface-low px-3 text-sm text-on-surface-variant">
            <Search className="h-4 w-4" />
            <span>Search…</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden text-xs text-on-surface-variant md:inline">{user.email}</span>
          <Avatar className="h-8 w-8">
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
