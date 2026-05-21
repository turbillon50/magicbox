import { AdminStubPage } from "@/components/admin/AdminStubPage";

export default function PressAdminPage() {
  return (
    <AdminStubPage
      title="Press"
      description="Brand assets, releases and media contact."
      capabilities={["Press releases", "Brand kit downloads", "Media contact form"]}
    />
  );
}
