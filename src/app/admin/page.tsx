import { loadSiteConfig } from "@/lib/config";
import { AdminPanel } from "@/components/admin-panel";

export default async function AdminPage() {
  const config = await loadSiteConfig();
  return <AdminPanel initialConfig={config} />;
}

