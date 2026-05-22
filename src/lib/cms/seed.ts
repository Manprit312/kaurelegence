import { createSupabaseAdmin } from "@/lib/supabase/server";
import type { Json } from "@/lib/supabase/database.types";
import {
  DEFAULT_BANNERS,
  DEFAULT_CATEGORIES,
  DEFAULT_FOOTER,
  DEFAULT_HEADER,
  DEFAULT_HOMEPAGE_SECTIONS,
  DEFAULT_SEO,
} from "@/data/cms-defaults";

export async function seedCmsIfEmpty(): Promise<{ message: string }> {
  const supabase = createSupabaseAdmin();

  const { count: settingsCount } = await supabase
    .from("site_settings")
    .select("*", { count: "exact", head: true });

  if (!settingsCount) {
    await supabase.from("site_settings").insert([
      { key: "header", value: DEFAULT_HEADER as unknown as Json },
      { key: "footer", value: DEFAULT_FOOTER as unknown as Json },
      { key: "seo", value: DEFAULT_SEO as unknown as Json },
    ]);
  }

  const { count: catCount } = await supabase
    .from("categories")
    .select("*", { count: "exact", head: true });

  if (!catCount) {
    await supabase.from("categories").insert(
      DEFAULT_CATEGORIES.map((c) => ({
        name: c.name,
        slug: c.slug,
        description: c.description,
        image_url: c.imageUrl,
        sort_order: c.sortOrder,
        is_active: c.isActive,
      }))
    );
  }

  const { count: sectionCount } = await supabase
    .from("homepage_sections")
    .select("*", { count: "exact", head: true });

  if (!sectionCount) {
    await supabase.from("homepage_sections").insert(
      DEFAULT_HOMEPAGE_SECTIONS.map((s) => ({
        section_key: s.sectionKey,
        title: s.title,
        content: s.content as Json,
        sort_order: s.sortOrder,
        is_active: true,
      }))
    );
  }

  const { count: bannerCount } = await supabase
    .from("banners")
    .select("*", { count: "exact", head: true });

  if (!bannerCount) {
    await supabase.from("banners").insert(
      DEFAULT_BANNERS.map((b) => ({
        title: b.title,
        subtitle: b.subtitle,
        image_url: b.imageUrl,
        image_alt: b.imageAlt,
        cta_label: b.ctaLabel,
        cta_href: b.ctaHref,
        placement: b.placement,
        is_active: b.isActive,
        sort_order: b.sortOrder,
      }))
    );
  }

  return { message: "CMS seed complete" };
}
