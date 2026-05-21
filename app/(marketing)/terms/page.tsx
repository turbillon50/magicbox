import type { Metadata } from "next";
import { LegalShell } from "@/components/legal/LegalShell";
import { appConfig } from "@/config/app.config";

export const metadata: Metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <LegalShell title="Terms of service" lead={`Last updated ${new Date().toLocaleDateString()}.`}>
      <p>
        These terms govern your use of {appConfig.company.legalName}. By using the service you
        agree to them. Replace this default text with your operational terms from
        <strong> Admin → Legal</strong>.
      </p>
      <h2>Use of the service</h2>
      <p>
        You agree not to misuse the service or use it in ways that violate applicable laws or
        infringe other parties' rights.
      </p>
      <h2>Account</h2>
      <p>
        You are responsible for the activity on your account. Contact {appConfig.company.supportEmail} for
        questions.
      </p>
      <h2>Liability</h2>
      <p>
        The service is provided "as is" without warranties of any kind. Operational warranties
        and limits of liability are described in your customer agreement.
      </p>
    </LegalShell>
  );
}
