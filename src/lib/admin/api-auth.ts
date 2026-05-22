import { getSession } from "@/lib/auth";
import { createSupabaseServerAuth } from "@/lib/supabase/server-auth";

export async function isAdminRequest(): Promise<boolean> {
  try {
    const supabase = await createSupabaseServerAuth();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .maybeSingle();
      if (profile?.role === "admin") return true;
    }
  } catch {
    // fall through to legacy JWT
  }

  const session = await getSession();
  return session?.role === "admin";
}
