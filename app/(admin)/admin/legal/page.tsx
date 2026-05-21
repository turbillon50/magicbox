import { AdminStubPage } from "@/components/admin/AdminStubPage";

export default function LegalAdminPage() {
  return (
    <AdminStubPage
      title="Legal"
      description="Terms, privacy, cookies, deletion and regional addenda."
      capabilities={["Markdown editor", "Versioned for compliance", "Per-locale variants"]}
    />
  );
}
