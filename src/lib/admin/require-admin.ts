import { redirect } from "next/navigation";
import { createSupabaseServerAuth } from "@/lib/supabase/server-auth";
import { resolveAdminAccess } from "@/lib/admin/resolve-admin";

export async function requireAdmin(redirectTo = "/admin/login") {
  const supabase = await createSupabaseServerAuth();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect(redirectTo);
  }

  const { isAdmin } = await resolveAdminAccess(user);

  if (!isAdmin) {
    redirect(`${redirectTo}?error=unauthorized`);
  }

  return {
    id: user.id,
    email: user.email ?? "",
    name:
      (user.user_metadata?.full_name as string | undefined) ??
      user.email ??
      "Admin",
    role: "admin" as const,
  };
}
