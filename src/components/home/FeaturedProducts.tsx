import Link from "next/link";
import { ProductGrid } from "@/components/product/ProductGrid";
import type { Product } from "@/types";

interface FeaturedProductsProps {
  products: Product[];
}

export function FeaturedProducts({ products }: FeaturedProductsProps) {
  if (!products.length) return null;

  return (
    <section className="bg-white/40 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-rose-400">
              Editor&apos;s Pick
            </p>
            <h2 className="mt-2 font-serif text-3xl text-stone-800">
              Featured Collection
            </h2>
          </div>
          <Link
            href="/products?featured=true"
            className="hidden text-xs font-medium uppercase tracking-widest text-stone-600 hover:text-rose-500 sm:block"
          >
            View all →
          </Link>
        </div>
        <div className="mt-10">
          <ProductGrid products={products} />
        </div>
      </div>
    </section>
  );
}
