import { Suspense } from "react";
import { ProductGrid } from "@/components/product/ProductGrid";
import { ProductFilters } from "@/components/product/ProductFilters";
import { fetchProducts, parseProductFilters } from "@/lib/products";
import { CATEGORY_LABELS, type Category, type Product } from "@/types";
import { ProductsPageHeader } from "@/components/products/ProductsPageHeader";
import { LotusMandala } from "@/components/illustrations";

interface ProductsPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const filters = parseProductFilters(params);
  let products: Product[] = [];

  try {
    products = await fetchProducts(filters);
  } catch {
    products = [];
  }

  const title = filters.category
    ? CATEGORY_LABELS[filters.category as Category]
    : filters.search
      ? `Results for "${filters.search}"`
      : "All Products";

  return (
    <div className="relative mx-auto max-w-7xl overflow-x-hidden px-4 py-10 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-40 overflow-hidden opacity-15 lg:block">
        <div className="absolute right-0 top-32">
          <LotusMandala className="w-36" />
        </div>
      </div>

      <ProductsPageHeader title={title} count={products.length} />

      <div className="grid min-w-0 gap-8 lg:grid-cols-[minmax(0,240px)_minmax(0,1fr)]">
        <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-stone-100" />}>
          <ProductFilters />
        </Suspense>
        <div className="min-w-0 overflow-hidden">
          <ProductGrid products={products} />
        </div>
      </div>
    </div>
  );
}
