import { createSupabaseAdmin } from "@/lib/supabase/server";
import { DEFAULT_BANNERS } from "@/data/cms-defaults";
import type { Banner } from "@/types/cms";

function mapBanner(row: {
  id: string;
  title: string;
  subtitle: string | null;
  image_url: string;
  image_alt: string | null;
  cta_label: string | null;
  cta_href: string | null;
  placement: string;
  is_active: boolean;
  sort_order: number;
}): Banner {
  return {
    id: row.id,
    title: row.title,
    subtitle: row.subtitle,
    imageUrl: row.image_url,
    imageAlt: row.image_alt,
    ctaLabel: row.cta_label,
    ctaHref: row.cta_href,
    placement: row.placement as Banner["placement"],
    isActive: row.is_active,
    sortOrder: row.sort_order,
  };
}

export async function listBanners(
  placement?: Banner["placement"],
  activeOnly = true
): Promise<Banner[]> {
  const supabase = createSupabaseAdmin();
  let query = supabase.from("banners").select("*").order("sort_order");

  if (placement) query = query.eq("placement", placement);
  if (activeOnly) query = query.eq("is_active", true);

  const { data, error } = await query;
  if (error) throw error;

  if (!data?.length && placement === "festive") {
    return DEFAULT_BANNERS.map((b, i) => ({
      id: `default-festive-${i}`,
      ...b,
    }));
  }
  return (data ?? []).map(mapBanner);
}

export async function listAllBannersAdmin(): Promise<Banner[]> {
  const supabase = createSupabaseAdmin();
  const { data, error } = await supabase
    .from("banners")
    .select("*")
    .order("sort_order");

  if (error) throw error;
  return (data ?? []).map(mapBanner);
}

export async function createBanner(
  input: Omit<Banner, "id">
): Promise<Banner> {
  const supabase = createSupabaseAdmin();
  const { data, error } = await supabase
    .from("banners")
    .insert({
      title: input.title,
      subtitle: input.subtitle,
      image_url: input.imageUrl,
      image_alt: input.imageAlt,
      cta_label: input.ctaLabel,
      cta_href: input.ctaHref,
      placement: input.placement,
      is_active: input.isActive,
      sort_order: input.sortOrder,
    })
    .select()
    .single();

  if (error) throw error;
  return mapBanner(data);
}

export async function updateBanner(
  id: string,
  input: Partial<Omit<Banner, "id">>
): Promise<Banner> {
  const supabase = createSupabaseAdmin();
  const { data, error } = await supabase
    .from("banners")
    .update({
      title: input.title,
      subtitle: input.subtitle,
      image_url: input.imageUrl,
      image_alt: input.imageAlt,
      cta_label: input.ctaLabel,
      cta_href: input.ctaHref,
      placement: input.placement,
      is_active: input.isActive,
      sort_order: input.sortOrder,
    })
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return mapBanner(data);
}

export async function deleteBanner(id: string): Promise<void> {
  const supabase = createSupabaseAdmin();
  const { error } = await supabase.from("banners").delete().eq("id", id);
  if (error) throw error;
}

/** Update existing banner for a placement, or create one (avoids duplicate festive rows). */
export async function upsertBannerByPlacement(
  placement: Banner["placement"],
  input: Omit<Banner, "id">
): Promise<Banner> {
  const supabase = createSupabaseAdmin();
  const { data: existing } = await supabase
    .from("banners")
    .select("id")
    .eq("placement", placement)
    .order("sort_order", { ascending: true })
    .limit(1)
    .maybeSingle();

  if (existing?.id) {
    return updateBanner(existing.id, input);
  }
  return createBanner(input);
}
