/**
 * Run: npm run seed
 * Requires Supabase env vars in .env.local and schema applied (supabase/schema.sql)
 */
import { readFileSync, existsSync } from "fs";
import { resolve } from "path";
import bcrypt from "bcryptjs";

function loadEnv() {
  const envPath = resolve(process.cwd(), ".env.local");
  if (!existsSync(envPath)) return;
  const content = readFileSync(envPath, "utf-8");
  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const [key, ...rest] = trimmed.split("=");
    if (key && rest.length) {
      process.env[key.trim()] = rest.join("=").trim();
    }
  }
}

loadEnv();

async function main() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
    console.error("NEXT_PUBLIC_SUPABASE_URL is required in .env.local");
    process.exit(1);
  }

  const { seedProductsIfEmpty } = await import("../src/lib/db/products");
  const { seedCmsIfEmpty } = await import("../src/lib/cms/seed");
  const { ensureAdminUser } = await import("../src/lib/db/users");

  const cms = await seedCmsIfEmpty();
  console.log(cms.message);

  const result = await seedProductsIfEmpty();
  console.log(result.message, `(${result.count} products)`);

  const adminEmail = "admin@kaurelegence.com";
  const hashed = await bcrypt.hash("Admin@12345", 12);
  await ensureAdminUser(adminEmail, hashed);
  console.log("Legacy store login: admin@kaurelegence.com / Admin@12345");
  console.log("Supabase admin: run npm run reset-admin then sign in at /admin/login");

  console.log("Done");
}

main().catch((err) => {
  const msg = err?.message ?? String(err);
  console.error(msg);
  if (msg.includes("row-level security")) {
    console.error(
      "\n→ Run supabase/fix-rls.sql in Supabase SQL Editor, then npm run seed again."
    );
    console.error(
      "→ Or set SUPABASE_SERVICE_ROLE_KEY (service_role secret) in .env.local\n"
    );
  }
  process.exit(1);
});
