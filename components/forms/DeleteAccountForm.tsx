"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { AlertTriangle } from "lucide-react";

export function DeleteAccountForm() {
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    await new Promise((r) => setTimeout(r, 600));
    toast.success("Deletion request submitted. We'll confirm by email.");
    setPending(false);
    (e.target as HTMLFormElement).reset();
  }

  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <div className="flex items-start gap-3 rounded-md border border-accent-amber/30 bg-accent-amber/10 p-3 text-xs text-on-surface-variant">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-accent-amber" />
        <p>
          Deletion is permanent. Operational records you own may also be removed depending on
          retention policy.
        </p>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="email">Account email</Label>
        <Input id="email" name="email" type="email" required />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="reason">Reason (optional)</Label>
        <Textarea id="reason" name="reason" rows={4} />
      </div>
      <Button type="submit" variant="destructive" disabled={pending} className="w-full">
        {pending ? "Submitting…" : "Request account deletion"}
      </Button>
    </form>
  );
}
