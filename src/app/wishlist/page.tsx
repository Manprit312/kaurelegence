"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { useWishlistStore } from "@/store/wishlist";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { EmptyStateIllustration } from "@/components/illustrations";

export default function WishlistPage() {
  const { items, remove } = useWishlistStore();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex items-center gap-2">
        <Heart
          className="h-6 w-6 text-[var(--accent)]"
          aria-hidden
        />
        <h1 className="font-serif text-3xl text-[var(--foreground)]">Wishlist</h1>
      </div>

      {items.length === 0 ? (
        <EmptyStateIllustration
          title="Save what you love"
          description="Heart pieces you adore and return when you are ready to indulge."
        >
          <Link href="/products">
            <Button>Explore Collection</Button>
          </Link>
        </EmptyStateIllustration>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {items.map((item) => (
            <article key={item.productId} className="group">
              <Link
                href={`/products/${item.slug}`}
                className="relative block aspect-[3/4] overflow-hidden rounded-[1.5rem] bg-[var(--background-deep)] ring-1 ring-[var(--border)]"
              >
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="25vw"
                  />
                ) : null}
              </Link>
              <div className="mt-3">
                <Link href={`/products/${item.slug}`}>
                  <h2 className="font-medium text-[var(--foreground)] line-clamp-2 transition-colors hover:text-[var(--accent)]">
                    {item.name}
                  </h2>
                </Link>
                <p className="mt-1 text-sm">{formatPrice(item.price)}</p>
                <button
                  type="button"
                  onClick={() => remove(item.productId)}
                  className="mt-2 text-xs text-[var(--foreground-muted)] transition-colors hover:text-[var(--accent)]"
                >
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
