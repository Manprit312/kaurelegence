import { DEFAULT_HEADER } from "@/data/cms-defaults";
import { getSiteSetting } from "@/lib/cms/site-settings";
import { listCategories } from "@/lib/cms/categories";
import { DynamicNavbar } from "@/components/layout/DynamicNavbar";

export async function SiteHeader() {
  let header = DEFAULT_HEADER;
  let categories: Awaited<ReturnType<typeof listCategories>> = [];

  try {
    [header, categories] = await Promise.all([
      getSiteSetting("header"),
      listCategories(),
    ]);
  } catch {
    // Use defaults when Supabase is unavailable (e.g. build without network)
  }

  return <DynamicNavbar header={header} categories={categories} />;
}
