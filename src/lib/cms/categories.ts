import { createSupabaseAdmin } from "@/lib/supabase/server";
import { DEFAULT_CATEGORIES } from "@/data/cms-defaults";
import { slugify } from "@/lib/utils";
import type { Category } from "@/types/cms";

function mapCategory(row: {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  sort_order: number;
  is_active: boolean;
}): Category {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    description: row.description,
    imageUrl: row.image_url,
    sortOrder: row.sort_order,
    isActive: row.is_active,
  };
}

export async function listCategories(activeOnly = true): Promise<Category[]> {
  const supabase = createSupabaseAdmin();
  let query = supabase.from("categories").select("*").order("sort_order");

  if (activeOnly) {
    query = query.eq("is_active", true);
  }

  const { data, error } = await query;
  if (error) throw error;

  if (!data?.length) {
    return DEFAULT_CATEGORIES.map((c, i) => ({
      id: `default-${c.slug}`,
      ...c,
      sortOrder: c.sortOrder ?? i,
    }));
  }
  return data.map(mapCategory);
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const supabase = createSupabaseAdmin();
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error) throw error;
  return data ? mapCategory(data) : null;
}

export async function createCategory(input: {
  name: string;
  slug?: string;
  description?: string;
  imageUrl?: string;
  sortOrder?: number;
  isActive?: boolean;
}): Promise<Category> {
  const supabase = createSupabaseAdmin();
  const { data, error } = await supabase
    .from("categories")
    .insert({
      name: input.name,
      slug: input.slug ?? slugify(input.name),
      description: input.description ?? null,
      image_url: input.imageUrl ?? null,
      sort_order: input.sortOrder ?? 0,
      is_active: input.isActive ?? true,
    })
    .select()
    .single();

  if (error) throw error;
  return mapCategory(data);
}

export async function updateCategory(
  id: string,
  input: Partial<{
    name: string;
    slug: string;
    description: string | null;
    imageUrl: string | null;
    sortOrder: number;
    isActive: boolean;
  }>
): Promise<Category> {
  const supabase = createSupabaseAdmin();
  const { data, error } = await supabase
    .from("categories")
    .update({
      name: input.name,
      slug: input.slug,
      description: input.description,
      image_url: input.imageUrl,
      sort_order: input.sortOrder,
      is_active: input.isActive,
    })
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return mapCategory(data);
}

export async function deleteCategory(id: string): Promise<void> {
  const supabase = createSupabaseAdmin();
  const { error } = await supabase.from("categories").delete().eq("id", id);
  if (error) throw error;
}
