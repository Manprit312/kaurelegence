"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import type { CartItem } from "@/types";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart";

interface CartItemRowProps {
  item: CartItem;
}

export function CartItemRow({ item }: CartItemRowProps) {
  const { updateQuantity, removeItem } = useCartStore();

  return (
    <div className="flex gap-4 border-b border-stone-100 py-6">
      <Link
        href={`/products/${item.slug}`}
        className="relative h-28 w-24 shrink-0 overflow-hidden rounded-xl bg-stone-100"
      >
        {item.image ? (
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover"
            sizes="96px"
          />
        ) : null}
      </Link>
      <div className="flex flex-1 flex-col">
        <Link
          href={`/products/${item.slug}`}
          className="font-medium text-stone-800 hover:text-rose-500"
        >
          {item.name}
        </Link>
        <p className="mt-1 text-xs text-stone-500">
          {item.size} · {item.color}
        </p>
        <p className="mt-2 text-sm font-medium">
          {formatPrice(item.price * item.quantity)}
        </p>
        <div className="mt-auto flex items-center justify-between">
          <div className="flex items-center gap-2 rounded-full border border-stone-200">
            <button
              type="button"
              onClick={() =>
                updateQuantity(
                  item.productId,
                  item.size,
                  item.color,
                  item.quantity - 1
                )
              }
              className="p-2 hover:text-rose-500"
              aria-label="Decrease quantity"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="min-w-[1.5rem] text-center text-sm">
              {item.quantity}
            </span>
            <button
              type="button"
              onClick={() =>
                updateQuantity(
                  item.productId,
                  item.size,
                  item.color,
                  item.quantity + 1
                )
              }
              className="p-2 hover:text-rose-500"
              aria-label="Increase quantity"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
          <button
            type="button"
            onClick={() =>
              removeItem(item.productId, item.size, item.color)
            }
            className="p-2 text-stone-500 hover:text-rose-500"
            aria-label="Remove item"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
