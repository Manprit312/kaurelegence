/**
 * Reset admin password: npm run reset-admin
 */
import { readFileSync, existsSync } from "fs";
import { resolve } from "path";
import bcrypt from "bcryptjs";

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
  const { getUserByEmail, ensureAdminUser } = await import("../src/lib/db/users");
  const { createSupabaseAdmin } = await import("../src/lib/supabase/server");

  const hash = await bcrypt.hash(ADMIN_PASSWORD, 12);
  let user = await getUserByEmail(ADMIN_EMAIL);

  if (!user) {
    await ensureAdminUser(ADMIN_EMAIL, hash);
    console.log("✅ Created admin user");
  } else {
    const supabase = createSupabaseAdmin();
    const { error } = await supabase
      .from("users")
      .update({ password: hash, role: "admin" })
      .eq("id", user.id);
    if (error) throw error;
    console.log("✅ Reset admin password");
  }

  console.log(`\n   Email:    ${ADMIN_EMAIL}`);
  console.log(`   Password: ${ADMIN_PASSWORD}\n`);
}

main().catch((e) => {
  console.error("❌", e.message ?? e);
  process.exit(1);
});
