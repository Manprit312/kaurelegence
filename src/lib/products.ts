import { listProducts, getProductBySlug } from "@/lib/db/products";
import type { Product, ProductFilters } from "@/types";
import type { Category } from "@/types";

export async function fetchProducts(
  filters: ProductFilters = {}
): Promise<Product[]> {
  return listProducts(filters);
}

export async function fetchProductBySlug(
  slug: string
): Promise<Product | null> {
  return getProductBySlug(slug);
}

export function parseProductFilters(
  params: Record<string, string | string[] | undefined>
): ProductFilters {
  const get = (key: string) => {
    const v = params[key];
    return typeof v === "string" ? v : undefined;
  };

  const category = get("category") as Category | undefined;
  const validCategories = [
    "sarees",
    "suits",
    "kurtis",
    "lehengas",
    "dupattas",
  ] as const;

  return {
    category:
      category && validCategories.includes(category) ? category : undefined,
    search: get("search"),
    minPrice: get("minPrice") ? Number(get("minPrice")) : undefined,
    maxPrice: get("maxPrice") ? Number(get("maxPrice")) : undefined,
    sort: (get("sort") as ProductFilters["sort"]) ?? "newest",
    featured: get("featured") === "true",
  };
}
