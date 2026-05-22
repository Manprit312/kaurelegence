"use client";

import { ProductGrid } from "@/components/product/ProductGrid";
import { SectionHeader } from "./SectionHeader";
import type { Product } from "@/types";

interface NewArrivalsProps {
  products: Product[];
}

export function NewArrivals({ products }: NewArrivalsProps) {
  const items = products.slice(0, 8);

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Just landed"
          title="New Arrivals"
          subtitle="Fresh drops in silk, organza & hand embroidery — limited pieces each week."
          href="/products?sort=newest"
          linkLabel="See all new"
        />
        <div className="mt-10">
          <ProductGrid products={items} />
        </div>
      </div>
    </section>
  );
}
