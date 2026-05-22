"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { useWishlistStore } from "@/store/wishlist";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export default function WishlistPage() {
  const { items, remove } = useWishlistStore();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex items-center gap-2">
        <Heart className="h-6 w-6 text-rose-400" aria-hidden />
        <h1 className="font-serif text-3xl text-stone-800">Wishlist</h1>
      </div>

      {items.length === 0 ? (
        <div className="mt-16 text-center">
          <p className="text-stone-600">Save pieces you love for later.</p>
          <Link href="/products" className="mt-6 inline-block">
            <Button>Explore Collection</Button>
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {items.map((item) => (
            <article key={item.productId} className="group">
              <Link
                href={`/products/${item.slug}`}
                className="relative block aspect-[3/4] overflow-hidden rounded-2xl bg-stone-100"
              >
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                    sizes="25vw"
                  />
                ) : null}
              </Link>
              <div className="mt-3">
                <Link href={`/products/${item.slug}`}>
                  <h2 className="font-medium text-stone-800 line-clamp-2 hover:text-rose-500">
                    {item.name}
                  </h2>
                </Link>
                <p className="mt-1 text-sm">{formatPrice(item.price)}</p>
                <button
                  type="button"
                  onClick={() => remove(item.productId)}
                  className="mt-2 text-xs text-stone-500 hover:text-rose-500"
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
