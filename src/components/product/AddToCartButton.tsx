"use client";

import { useState } from "react";
import type { Product } from "@/types";
import { Button } from "@/components/ui/Button";
import { useCartStore } from "@/store/cart";
import { cn } from "@/lib/utils";

interface AddToCartButtonProps {
  product: Product;
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const addItem = useCartStore((s) => s.addItem);
  const [size, setSize] = useState(product.sizes[0] ?? "Free Size");
  const [color, setColor] = useState(product.colors[0] ?? "Default");
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    const image = product.images[0]?.url ?? "";
    addItem({
      productId: product._id,
      name: product.name,
      slug: product.slug,
      image,
      price: product.price,
      quantity: 1,
      size,
      color,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="space-y-4">
      {product.sizes.length > 1 ? (
        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-widest text-stone-600">
            Size
          </p>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSize(s)}
                className={cn(
                  "rounded-full border px-4 py-2 text-xs font-medium transition-colors",
                  size === s
                    ? "border-rose-400 bg-rose-50 text-rose-600"
                    : "border-stone-200 text-stone-700 hover:border-rose-300"
                )}
                aria-pressed={size === s}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      <div>
        <p className="mb-2 text-xs font-medium uppercase tracking-widest text-stone-600">
          Color
        </p>
        <div className="flex flex-wrap gap-2">
          {product.colors.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setColor(c)}
              className={cn(
                "rounded-full border px-4 py-2 text-xs font-medium transition-colors",
                color === c
                  ? "border-rose-400 bg-rose-50 text-rose-600"
                  : "border-stone-200 text-stone-700 hover:border-rose-300"
              )}
              aria-pressed={color === c}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <Button
        size="lg"
        className="w-full"
        onClick={handleAdd}
        disabled={!product.inStock}
        aria-live="polite"
      >
        {added ? "Added to bag ✓" : product.inStock ? "Add to bag" : "Out of stock"}
      </Button>
    </div>
  );
}
