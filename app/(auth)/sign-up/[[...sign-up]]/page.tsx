import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { IS_CLERK_CONFIGURED } from "@/lib/auth";

export default async function SignUpPage() {
  if (IS_CLERK_CONFIGURED) {
    const { SignUp } = await import("@clerk/nextjs");
    return <SignUp />;
  }
  return (
    <Card>
      <CardContent className="space-y-4 p-8 text-center">
        <h1 className="text-headline-lg">Create account</h1>
        <p className="text-sm text-on-surface-variant">
          Demo mode is active. Configure Clerk to enable real sign-up.
        </p>
        <Button asChild className="w-full">
          <Link href="/dashboard">Continue as demo user</Link>
        </Button>
        <p className="text-xs text-on-surface-variant">
          Already have an account? <Link href="/sign-in" className="underline">Sign in</Link>
        </p>
      </CardContent>
    </Card>
  );
}
