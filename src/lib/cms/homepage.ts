import { createSupabaseAdmin } from "@/lib/supabase/server";
import { DEFAULT_HOMEPAGE_SECTIONS } from "@/data/cms-defaults";
import type { Json } from "@/lib/supabase/database.types";
import type { HomepageSection } from "@/types/cms";

function mapSection(row: {
  id: string;
  section_key: string;
  title: string | null;
  content: Json;
  is_active: boolean;
  sort_order: number;
}): HomepageSection {
  const content =
    row.content && typeof row.content === "object" && !Array.isArray(row.content)
      ? (row.content as Record<string, unknown>)
      : {};
  return {
    id: row.id,
    sectionKey: row.section_key,
    title: row.title,
    content,
    isActive: row.is_active,
    sortOrder: row.sort_order,
  };
}

export async function listHomepageSections(): Promise<HomepageSection[]> {
  const supabase = createSupabaseAdmin();
  const { data, error } = await supabase
    .from("homepage_sections")
    .select("*")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  if (error) throw error;
  if (!data?.length) {
    return DEFAULT_HOMEPAGE_SECTIONS.map((s, i) => ({
      id: `default-${s.sectionKey}`,
      sectionKey: s.sectionKey,
      title: s.title,
      content: s.content,
      isActive: true,
      sortOrder: s.sortOrder ?? i,
    }));
  }
  return data.map(mapSection);
}

export async function listAllHomepageSectionsAdmin(): Promise<HomepageSection[]> {
  const supabase = createSupabaseAdmin();
  const { data, error } = await supabase
    .from("homepage_sections")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error) throw error;
  return (data ?? []).map(mapSection);
}

export async function getHomepageSection(
  sectionKey: string
): Promise<HomepageSection | null> {
  const supabase = createSupabaseAdmin();
  const { data, error } = await supabase
    .from("homepage_sections")
    .select("*")
    .eq("section_key", sectionKey)
    .maybeSingle();

  if (error) throw error;
  if (!data) {
    const fallback = DEFAULT_HOMEPAGE_SECTIONS.find(
      (s) => s.sectionKey === sectionKey
    );
    if (!fallback) return null;
    return {
      id: `default-${sectionKey}`,
      sectionKey,
      title: fallback.title,
      content: fallback.content,
      isActive: true,
      sortOrder: fallback.sortOrder,
    };
  }
  return mapSection(data);
}

export async function upsertHomepageSection(
  sectionKey: string,
  input: {
    title?: string | null;
    content: Record<string, unknown>;
    isActive?: boolean;
    sortOrder?: number;
  }
): Promise<HomepageSection> {
  const supabase = createSupabaseAdmin();
  const { data: existing } = await supabase
    .from("homepage_sections")
    .select("id")
    .eq("section_key", sectionKey)
    .maybeSingle();

  if (existing?.id) {
    const { data, error } = await supabase
      .from("homepage_sections")
      .update({
        title: input.title,
        content: input.content as Json,
        is_active: input.isActive ?? true,
        sort_order: input.sortOrder,
      })
      .eq("id", existing.id)
      .select()
      .single();
    if (error) throw error;
    return mapSection(data);
  }

  const { data, error } = await supabase
    .from("homepage_sections")
    .insert({
      section_key: sectionKey,
      title: input.title ?? sectionKey,
      content: input.content as Json,
      is_active: input.isActive ?? true,
      sort_order: input.sortOrder ?? 0,
    })
    .select()
    .single();

  if (error) throw error;
  return mapSection(data);
}

export async function getHomepageContentMap(): Promise<
  Record<string, HomepageSection>
> {
  const sections = await listHomepageSections();
  return Object.fromEntries(sections.map((s) => [s.sectionKey, s]));
}
