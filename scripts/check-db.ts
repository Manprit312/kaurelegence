import { readFileSync, existsSync } from "fs";
import { resolve } from "path";

function loadEnv() {
  const envPath = resolve(process.cwd(), ".env.local");
  if (!existsSync(envPath)) {
    console.error("❌ .env.local not found");
    process.exit(1);
  }
  for (const line of readFileSync(envPath, "utf-8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const [key, ...rest] = trimmed.split("=");
    if (key && rest.length) process.env[key.trim()] = rest.join("=").trim();
  }
}

const SCHEMA_HINT =
  "Run supabase/schema.sql in Supabase Dashboard → SQL Editor:\n" +
  "  https://supabase.com/dashboard/project/nsednoidqxsodnlkcbaf/sql/new";

function isMissingTableError(message: string) {
  return (
    message.includes("schema cache") ||
    message.includes("PGRST205") ||
    message.includes("does not exist")
  );
}

loadEnv();

async function main() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  console.log("\n--- Supabase connection check ---\n");
  console.log("URL:", url ?? "(missing)");

  if (!url) {
    console.error("\n❌ NEXT_PUBLIC_SUPABASE_URL is not set");
    process.exit(1);
  }

  const key = serviceKey || publishableKey;
  if (!key) {
    console.error("\n❌ No Supabase API key configured");
    process.exit(1);
  }

  const usingPublishableAsService =
    serviceKey && publishableKey && serviceKey === publishableKey;
  const noServiceKey = !serviceKey?.trim();

  if (usingPublishableAsService || noServiceKey) {
    console.warn(
      "\n⚠️  API key: use SUPABASE_SERVICE_ROLE_KEY from Dashboard → Project Settings → API → service_role"
    );
    if (usingPublishableAsService) {
      console.warn("   (currently the same as the publishable key in .env.local)");
    }
  } else {
    console.log("Service role key: configured");
  }

  const { createClient } = await import("@supabase/supabase-js");
  const supabase = createClient(url, key, {
    auth: { persistSession: false },
  });

  const tables = ["products", "users", "orders"] as const;
  const optionalTables = ["site_visits"] as const;
  let schemaOk = true;
  let totalRows = 0;
  let apiReachable = false;

  console.log("\nTables:");
  for (const table of tables) {
    const { data, error, count } = await supabase
      .from(table)
      .select("id", { count: "exact" })
      .limit(1);

    if (error) {
      if (error.message.includes("Invalid API key") || error.code === "PGRST301") {
        console.error("\n❌ Invalid Supabase API key — check .env.local");
        process.exit(1);
      }
      schemaOk = false;
      if (isMissingTableError(error.message)) {
        console.log(`   ❌ ${table}: not created yet`);
      } else {
        console.log(`   ❌ ${table}: ${error.message}`);
      }
      continue;
    }

    apiReachable = true;
    const rows = count ?? data?.length ?? 0;
    totalRows += rows;
    console.log(`   ✅ ${table}: exists (${rows} rows)`);
  }

  for (const table of optionalTables) {
    const { error, count } = await supabase
      .from(table)
      .select("id", { count: "exact" })
      .limit(1);

    if (error) {
      if (isMissingTableError(error.message)) {
        console.log(
          `   ⚠️  ${table}: not created (run supabase/site-visits.sql for traffic analytics)`
        );
      } else {
        console.log(`   ⚠️  ${table}: ${error.message}`);
      }
      continue;
    }

    console.log(`   ✅ ${table}: exists (${count ?? 0} rows)`);
  }

  if (apiReachable) {
    console.log("\n✅ Supabase project reachable (API online)");
  }

  if (!schemaOk) {
    console.error("\n❌ Database schema missing");
    console.error(SCHEMA_HINT);
    console.error("\nThen seed data: npm run seed\n");
    process.exit(1);
  }

  const { data: sample, error: sampleError } = await supabase
    .from("products")
    .select("name")
    .limit(1);

  if (sampleError) {
    console.error("\n❌ Sample query failed:", sampleError.message);
    process.exit(1);
  }

  console.log("\n✅ Database connection fully established");
  if (totalRows === 0) {
    console.log("   Tables are empty — run: npm run seed");
  } else if (sample?.[0]?.name) {
    console.log(`   Sample product: ${sample[0].name}`);
  }
  console.log("");
}

main().catch((err) => {
  console.error("\n❌ Connection failed:", err.message ?? err);
  process.exit(1);
});
