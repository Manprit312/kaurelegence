"use client";

import { ProductGrid } from "@/components/product/ProductGrid";
import { SectionHeader } from "./SectionHeader";
import type { Product } from "@/types";
import { PeacockFeather } from "@/components/illustrations";

interface NewArrivalsProps {
  products: Product[];
  heading?: string;
  subheading?: string;
}

export function NewArrivals({
  products,
  heading = "New Arrivals",
  subheading = "Fresh drops in silk, organza & hand embroidery — limited pieces each week.",
}: NewArrivalsProps) {
  const items = products.slice(0, 8);

  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-gold-light)] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-20 overflow-hidden md:block">
        <div className="absolute left-0 top-24 opacity-25">
          <PeacockFeather className="w-14" />
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Just landed"
          title={heading}
          subtitle={subheading}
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
