"use client";

import Link from "next/link";
import { CartItemRow } from "@/components/cart/CartItemRow";
import { CartSummary } from "@/components/cart/CartSummary";
import { useCartStore } from "@/store/cart";
import { Button } from "@/components/ui/Button";
import { EmptyStateIllustration, JewelryMotif } from "@/components/illustrations";

export default function CartPage() {
  const items = useCartStore((s) => s.items);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-serif text-3xl text-[var(--foreground)]">Your Bag</h1>
      <JewelryMotif className="mt-4 max-w-xs opacity-50" />
      <p className="mt-2 text-sm text-[var(--foreground-muted)]">
        {items.length} item{items.length !== 1 ? "s" : ""}
      </p>

      {items.length === 0 ? (
        <EmptyStateIllustration
          title="Your bag awaits"
          description="Discover handcrafted sarees, lehengas, and festive edits curated for you."
        >
          <Link href="/products">
            <Button>Continue Shopping</Button>
          </Link>
        </EmptyStateIllustration>
      ) : (
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
          <div>
            {items.map((item) => (
              <CartItemRow
                key={`${item.productId}-${item.size}-${item.color}`}
                item={item}
              />
            ))}
          </div>
          <CartSummary />
        </div>
      )}
    </div>
  );
}
