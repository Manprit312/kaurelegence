import { Suspense } from "react";
import { ProductGrid } from "@/components/product/ProductGrid";
import { ProductFilters } from "@/components/product/ProductFilters";
import { fetchProducts, parseProductFilters } from "@/lib/products";
import { CATEGORY_LABELS, type Category, type Product } from "@/types";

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
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-[0.3em] text-rose-400">Shop</p>
        <h1 className="mt-2 font-serif text-3xl text-stone-800 sm:text-4xl">
          {title}
        </h1>
        <p className="mt-2 text-sm text-stone-600">
          {products.length} piece{products.length !== 1 ? "s" : ""}
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-stone-100" />}>
          <ProductFilters />
        </Suspense>
        <ProductGrid products={products} />
      </div>
    </div>
  );
}
