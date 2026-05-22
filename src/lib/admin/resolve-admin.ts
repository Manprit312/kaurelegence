import { createSupabaseAdmin } from "@/lib/supabase/server";
import type { User as AuthUser } from "@supabase/supabase-js";

export type AdminCheckResult = {
  isAdmin: boolean;
  syncedProfile: boolean;
};

/**
 * Determines admin access using profiles, auth metadata, and legacy users table.
 * Syncs profiles.role to admin when metadata/legacy says admin but profile does not.
 */
export async function resolveAdminAccess(
  authUser: AuthUser
): Promise<AdminCheckResult> {
  const supabase = createSupabaseAdmin();
  const email = authUser.email?.trim().toLowerCase() ?? "";

  const { data: profile } = await supabase
    .from("profiles")
    .select("role, email")
    .eq("id", authUser.id)
    .maybeSingle();

  const metadataRole =
    (authUser.app_metadata?.role as string | undefined) ??
    (authUser.user_metadata?.role as string | undefined);

  let legacyIsAdmin = false;
  if (email) {
    const { data: legacy } = await supabase
      .from("users")
      .select("role")
      .eq("email", email)
      .maybeSingle();
    legacyIsAdmin = legacy?.role === "admin";
  }

  const shouldBeAdmin =
    profile?.role === "admin" ||
    metadataRole === "admin" ||
    legacyIsAdmin;

  let syncedProfile = false;
  if (shouldBeAdmin && profile?.role !== "admin") {
    const { error } = await supabase.from("profiles").upsert(
      {
        id: authUser.id,
        email: authUser.email ?? email,
        full_name:
          (authUser.user_metadata?.full_name as string | undefined) ??
          "Store Admin",
        role: "admin",
      },
      { onConflict: "id" }
    );
    if (!error) syncedProfile = true;

    await supabase.auth.admin.updateUserById(authUser.id, {
      user_metadata: {
        ...authUser.user_metadata,
        role: "admin",
        full_name:
          (authUser.user_metadata?.full_name as string | undefined) ??
          "Store Admin",
      },
    });
  }

  return { isAdmin: shouldBeAdmin, syncedProfile };
}
