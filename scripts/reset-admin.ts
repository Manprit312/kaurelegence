/**
 * Create or reset Supabase Auth admin: npm run reset-admin
 * Requires SUPABASE_SERVICE_ROLE_KEY in .env.local and cms-schema.sql applied.
 */
import { readFileSync, existsSync } from "fs";
import { resolve } from "path";

function loadEnv() {
  const envPath = resolve(process.cwd(), ".env.local");
  if (!existsSync(envPath)) return;
  for (const line of readFileSync(envPath, "utf-8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const [key, ...rest] = trimmed.split("=");
    if (key && rest.length) process.env[key.trim()] = rest.join("=").trim();
  }
}

loadEnv();

const ADMIN_EMAIL = "admin@kaurelegence.com";
const ADMIN_PASSWORD = "Admin@12345";

async function main() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceKey) {
    console.error("Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY");
    process.exit(1);
  }

  const { createClient } = await import("@supabase/supabase-js");
  const supabase = createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data: list } = await supabase.auth.admin.listUsers();
  const existing = list?.users?.find((u) => u.email === ADMIN_EMAIL);

  let userId: string;

  if (existing) {
    const { error } = await supabase.auth.admin.updateUserById(existing.id, {
      password: ADMIN_PASSWORD,
      user_metadata: { role: "admin", full_name: "Store Admin" },
    });
    if (error) throw error;
    userId = existing.id;
    console.log("✅ Reset Supabase Auth admin password");
  } else {
    const { data, error } = await supabase.auth.admin.createUser({
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD,
      email_confirm: true,
      user_metadata: { role: "admin", full_name: "Store Admin" },
    });
    if (error) throw error;
    userId = data.user.id;
    console.log("✅ Created Supabase Auth admin user");
  }

  const { error: profileError } = await supabase.from("profiles").upsert(
    {
      id: userId,
      email: ADMIN_EMAIL,
      full_name: "Store Admin",
      role: "admin",
    },
    { onConflict: "id" }
  );

  if (profileError) {
    console.warn("Profile upsert:", profileError.message);
    console.warn("→ Run supabase/cms-schema.sql if profiles table is missing.");
  } else {
    await supabase
      .from("profiles")
      .update({ role: "admin" })
      .eq("id", userId);
    console.log("✅ Profile role set to admin");
  }

  await supabase
    .from("users")
    .update({ role: "admin" })
    .eq("email", ADMIN_EMAIL);

  console.log(`\n   Admin URL:  /admin/login`);
  console.log(`   Email:      ${ADMIN_EMAIL}`);
  console.log(`   Password:   ${ADMIN_PASSWORD}\n`);
}

main().catch((e) => {
  console.error("❌", e.message ?? e);
  process.exit(1);
});
