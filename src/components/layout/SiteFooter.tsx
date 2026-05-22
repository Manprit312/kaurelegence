import { DEFAULT_FOOTER } from "@/data/cms-defaults";
import { getSiteSetting } from "@/lib/cms/site-settings";
import { listCategories } from "@/lib/cms/categories";
import { DynamicFooter } from "@/components/layout/DynamicFooter";

export async function SiteFooter() {
  let footer = DEFAULT_FOOTER;
  let categories: Awaited<ReturnType<typeof listCategories>> = [];

  try {
    [footer, categories] = await Promise.all([
      getSiteSetting("footer"),
      listCategories(),
    ]);
  } catch {
    // Use defaults when Supabase is unavailable
  }

  return <DynamicFooter footer={footer} categories={categories} />;
}
