import { AdminStubPage } from "@/components/admin/AdminStubPage";

export default function APIAdminPage() {
  return (
    <AdminStubPage
      title="API Center (admin)"
      description="API users, keys, rate limits and resale operations."
      capabilities={[
        "Top API users + top services",
        "Per-key rate limits",
        "Suspicious usage alerts",
        "Manage AI providers + cost/sale/margin",
      ]}
    />
  );
}
