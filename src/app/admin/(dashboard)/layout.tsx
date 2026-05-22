import { AdminShell } from "@/components/admin/AdminShell";
import { requireAdmin } from "@/lib/admin/require-admin";

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAdmin();
  return <AdminShell>{children}</AdminShell>;
}
