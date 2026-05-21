import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { AppTopBar } from "./AppTopBar";
import { AppSideNav } from "./AppSideNav";
import { AppBottomNav } from "./AppBottomNav";

export async function AppShell({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  if (!user) redirect("/sign-in");

  return (
    <div className="flex min-h-dvh flex-col">
      <AppTopBar user={user} />
      <div className="flex flex-1">
        <AppSideNav />
        <main className="flex-1 pb-24 md:pb-10">
          <div className="container py-6 md:py-8">{children}</div>
        </main>
      </div>
      <AppBottomNav />
    </div>
  );
}
