import { createSupabaseAdmin } from "@/lib/supabase/server";
import { mapProduct, seedProductToRow } from "@/lib/supabase/mappers";
import { getSeedProducts } from "@/data/seed-products";
import { slugify } from "@/lib/utils";
import type { Product, ProductFilters } from "@/types";
import type { Database } from "@/lib/supabase/database.types";

type ProductInsert = Database["public"]["Tables"]["products"]["Insert"];

function getSortColumn(sort?: ProductFilters["sort"]): {
  column: string;
  ascending: boolean;
} {
  switch (sort) {
    case "price-asc":
      return { column: "price", ascending: true };
    case "price-desc":
      return { column: "price", ascending: false };
    case "popular":
      return { column: "review_count", ascending: false };
    default:
      return { column: "created_at", ascending: false };
  }
}

export async function listProducts(
  filters: ProductFilters = {}
): Promise<Product[]> {
  const supabase = createSupabaseAdmin();
  let query = supabase.from("products").select("*");

  if (filters.category) {
    query = query.eq("category", filters.category);
  }
  if (filters.featured) {
    query = query.eq("featured", true);
  }
  if (filters.minPrice != null) {
    query = query.gte("price", filters.minPrice);
  }
  if (filters.maxPrice != null) {
    query = query.lte("price", filters.maxPrice);
  }
  if (filters.search) {
    const term = filters.search.replace(/[%_]/g, "");
    query = query.or(`name.ilike.%${term}%,description.ilike.%${term}%`);
  }

  const { column, ascending } = getSortColumn(filters.sort);
  query = query.order(column, { ascending });

  const { data, error } = await query;
  if (error) throw error;
  return (data ?? []).map(mapProduct);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const supabase = createSupabaseAdmin();
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error) throw error;
  return data ? mapProduct(data) : null;
}

export async function getProductById(id: string): Promise<Product | null> {
  const supabase = createSupabaseAdmin();
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;
  return data ? mapProduct(data) : null;
}

export async function countProducts(): Promise<number> {
  const supabase = createSupabaseAdmin();
  const { count, error } = await supabase
    .from("products")
    .select("*", { count: "exact", head: true });

  if (error) throw error;
  return count ?? 0;
}

export async function createProduct(
  input: ProductInsert
): Promise<Product> {
  const supabase = createSupabaseAdmin();
  const { data, error } = await supabase
    .from("products")
    .insert(input)
    .select()
    .single();

  if (error) throw error;
  return mapProduct(data);
}

export async function updateProduct(
  id: string,
  input: Partial<ProductInsert> & { slug?: string }
): Promise<Product> {
  const supabase = createSupabaseAdmin();
  const { data, error } = await supabase
    .from("products")
    .update(input)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return mapProduct(data);
}

export async function deleteProduct(id: string): Promise<void> {
  const supabase = createSupabaseAdmin();
  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) throw error;
}

export async function seedProductsIfEmpty(): Promise<{
  message: string;
  count: number;
}> {
  const existing = await countProducts();
  if (existing > 0) {
    return { message: "Database already seeded", count: existing };
  }

  const rows = getSeedProducts().map(seedProductToRow);
  const supabase = createSupabaseAdmin();
  const { error } = await supabase.from("products").insert(rows);
  if (error) throw error;

  return { message: "Seeded successfully", count: rows.length };
}

export function buildProductInsert(
  data: {
    name: string;
    description: string;
    price: number;
    compareAtPrice?: number;
    category: string;
    images: Product["images"];
    sizes: string[];
    colors: string[];
    fabric?: string;
    featured?: boolean;
    inStock?: boolean;
    tags?: string[];
    inventoryQuantity?: number;
  }
): ProductInsert {
  return {
    name: data.name,
    slug: slugify(data.name),
    description: data.description,
    price: data.price,
    compare_at_price: data.compareAtPrice ?? null,
    category: data.category,
    images: data.images,
    sizes: data.sizes,
    colors: data.colors,
    fabric: data.fabric ?? null,
    featured: data.featured ?? false,
    in_stock: data.inStock ?? true,
    tags: data.tags ?? [],
    inventory_quantity: data.inventoryQuantity ?? 0,
  };
}
