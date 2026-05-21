import { AdminStubPage } from "@/components/admin/AdminStubPage";

export default function MediaAdminPage() {
  return (
    <AdminStubPage
      title="Media Manager"
      description="Centralized media library used by every module."
      capabilities={["Folder hierarchy", "Image / video / docs", "CDN delivery", "Per-tenant quotas"]}
    />
  );
}
