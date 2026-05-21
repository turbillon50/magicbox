import type { Metadata } from "next";
import { LegalShell } from "@/components/legal/LegalShell";
import { appConfig } from "@/config/app.config";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <LegalShell title="Privacy policy" lead={`Last updated ${new Date().toLocaleDateString()}.`}>
      <p>
        {appConfig.company.legalName} respects your privacy. This template ships a placeholder
        policy — replace it from <strong>Admin → Legal</strong> with the policy reviewed by your counsel.
      </p>
      <h2>Data we collect</h2>
      <p>Account info via Clerk, operational records you create, and basic usage telemetry.</p>
      <h2>How we use data</h2>
      <p>To deliver the service, provide support and improve product quality.</p>
      <h2>Your rights</h2>
      <p>Request deletion or export from <a href="/delete-account">/delete-account</a> or by emailing {appConfig.company.supportEmail}.</p>
    </LegalShell>
  );
}
