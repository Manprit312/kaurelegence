"use server";

import { redirect } from "next/navigation";
import { createSupabaseServerAuth } from "@/lib/supabase/server-auth";
import { resolveAdminAccess } from "@/lib/admin/resolve-admin";

export async function adminSignInAction(
  email: string,
  password: string,
  redirectTo = "/admin"
): Promise<{ error?: string }> {
  const supabase = await createSupabaseServerAuth();

  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password,
  });

  if (error || !data.user) {
    return { error: error?.message ?? "Invalid email or password" };
  }

  const { isAdmin } = await resolveAdminAccess(data.user);

  if (!isAdmin) {
    await supabase.auth.signOut();
    return {
      error:
        "This account is not an administrator. Use the email from npm run reset-admin (admin@kaurelegence.com) or run reset-admin again.",
    };
  }

  redirect(redirectTo);
}

export async function adminSignOutAction() {
  const supabase = await createSupabaseServerAuth();
  await supabase.auth.signOut();
  redirect("/admin/login");
}
