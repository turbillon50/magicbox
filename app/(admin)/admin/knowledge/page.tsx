import { AdminStubPage } from "@/components/admin/AdminStubPage";

export default function KnowledgeAdminPage() {
  return (
    <AdminStubPage
      title="Knowledge Center"
      description="Articles, tutorials and onboarding."
      capabilities={[
        "Rich-text articles with categories",
        "Onboarding flows + tooltips",
        "Search-indexed in-app help",
        "Public surface at /knowledge",
      ]}
    />
  );
}
