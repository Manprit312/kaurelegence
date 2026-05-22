"use client";

import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { useCartStore } from "@/store/cart";

const SHIPPING = 99;

export function CartSummary() {
  const subtotal = useCartStore((s) => s.getTotal());
  const total = subtotal + (subtotal > 0 ? SHIPPING : 0);

  return (
    <div className="rounded-2xl border border-stone-200/80 bg-white/70 p-6">
      <h2 className="text-xs font-semibold uppercase tracking-widest text-stone-800">
        Order Summary
      </h2>
      <dl className="mt-4 space-y-2 text-sm">
        <div className="flex justify-between text-stone-600">
          <dt>Subtotal</dt>
          <dd>{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex justify-between text-stone-600">
          <dt>Shipping</dt>
          <dd>{subtotal > 0 ? formatPrice(SHIPPING) : formatPrice(0)}</dd>
        </div>
        <div className="flex justify-between border-t border-stone-100 pt-3 font-medium text-stone-800">
          <dt>Total</dt>
          <dd>{formatPrice(total)}</dd>
        </div>
      </dl>
      <Link href="/checkout" className="mt-6 block">
        <Button size="lg" className="w-full" disabled={subtotal === 0}>
          Proceed to Checkout
        </Button>
      </Link>
    </div>
  );
}
