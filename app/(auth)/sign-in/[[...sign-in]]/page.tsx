import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { IS_CLERK_CONFIGURED } from "@/lib/auth";

export default async function SignInPage() {
  if (IS_CLERK_CONFIGURED) {
    const { SignIn } = await import("@clerk/nextjs");
    return <SignIn />;
  }
  return (
    <Card>
      <CardContent className="space-y-4 p-8 text-center">
        <h1 className="text-headline-lg">Sign in</h1>
        <p className="text-sm text-on-surface-variant">
          The app is running in demo mode. Add Clerk env vars to enable real authentication.
          For now, continue as a demo super-admin.
        </p>
        <Button asChild className="w-full">
          <Link href="/dashboard">Continue as demo user</Link>
        </Button>
        <p className="text-xs text-on-surface-variant">
          Don't have an account? <Link href="/sign-up" className="underline">Sign up</Link>
        </p>
      </CardContent>
    </Card>
  );
}
