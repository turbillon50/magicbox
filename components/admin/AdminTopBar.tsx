import Link from "next/link";
import { Sparkles } from "lucide-react";
import { appConfig } from "@/config/app.config";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import type { AuthUser } from "@/lib/auth";

export function AdminTopBar({ user }: { user: AuthUser }) {
  const initials = (user.fullName ?? user.email ?? "A").slice(0, 1).toUpperCase();
  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-background/70 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link href="/admin" className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent-violet/15 text-accent-violet">
              <Sparkles className="h-4 w-4" />
            </span>
            <span className="text-base font-semibold tracking-tight">{appConfig.name}</span>
          </Link>
          <Badge variant="violet">admin</Badge>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/dashboard" className="text-xs text-on-surface-variant hover:text-foreground">
            ← Back to app
          </Link>
          <Avatar className="h-8 w-8">
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
