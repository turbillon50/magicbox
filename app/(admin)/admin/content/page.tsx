import { AdminStubPage } from "@/components/admin/AdminStubPage";

export default function ContentAdminPage() {
  return (
    <AdminStubPage
      title="Dynamic Content"
      description="Editable content blocks across the app."
      capabilities={["Page blocks", "Per-locale variants", "Drafts + publishing"]}
    />
  );
}
