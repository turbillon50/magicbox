import { AdminStubPage } from "@/components/admin/AdminStubPage";

export default function SettingsAdminPage() {
  return (
    <AdminStubPage
      title="Platform settings"
      description="Branding, locales, feature flags, domains."
      capabilities={[
        "Branding (logo, palette, typography)",
        "Default locale + timezone",
        "Custom domain configuration",
        "Feature flags",
      ]}
    />
  );
}
