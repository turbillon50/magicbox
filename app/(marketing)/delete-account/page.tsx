import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/PageHero";
import { Card, CardContent } from "@/components/ui/card";
import { DeleteAccountForm } from "@/components/forms/DeleteAccountForm";

export const metadata: Metadata = { title: "Delete Account" };

export default function DeleteAccountPage() {
  return (
    <>
      <PageHero
        title="Delete account"
        lead="Request deletion of your account and associated data."
      />
      <section className="container pb-20">
        <div className="mx-auto max-w-2xl">
          <Card>
            <CardContent className="p-6">
              <DeleteAccountForm />
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
