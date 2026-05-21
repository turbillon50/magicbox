import type { Metadata } from "next";
import { LegalShell } from "@/components/legal/LegalShell";

export const metadata: Metadata = { title: "Cookie Policy" };

export default function CookiesPage() {
  return (
    <LegalShell title="Cookie policy" lead={`Last updated ${new Date().toLocaleDateString()}.`}>
      <p>
        We use cookies for authentication (Clerk), preferences (theme, UI archetype) and basic
        analytics. You can opt out of non-essential cookies from the cookie banner.
      </p>
      <h2>Essential cookies</h2>
      <ul>
        <li>Authentication session (Clerk)</li>
        <li>Theme preference</li>
        <li>UI archetype preference</li>
      </ul>
      <h2>Optional cookies</h2>
      <ul>
        <li>Analytics (when enabled)</li>
        <li>Marketing (when enabled)</li>
      </ul>
    </LegalShell>
  );
}
