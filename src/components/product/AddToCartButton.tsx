"use client";

import { useState } from "react";
import Link from "next/link";
import { Ruler } from "lucide-react";
import type { Product } from "@/types";
import { Button } from "@/components/ui/Button";
import { SizeGuideModal } from "@/components/product/SizeGuideModal";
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
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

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
      <div>
        <div className="mb-2 flex items-center justify-between gap-2">
          <p className="text-xs font-medium uppercase tracking-widest text-stone-600">
            Size
          </p>
          <button
            type="button"
            onClick={() => setSizeGuideOpen(true)}
            className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--accent)] underline-offset-2 hover:underline"
          >
            <Ruler className="h-3.5 w-3.5" aria-hidden />
            Size guide
          </button>
        </div>

      {product.sizes.length > 1 ? (
        <div>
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
      ) : (
        <p className="mb-4 text-sm text-stone-600">
          Size: <span className="font-medium">{size}</span>
        </p>
      )}
      </div>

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

      <p className="text-center text-xs text-[var(--foreground-muted)]">
        <Link
          href="/size-guide"
          className="text-[var(--accent)] underline-offset-2 hover:underline"
        >
          View full size guide
        </Link>
      </p>

      <SizeGuideModal
        open={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
        category={product.category}
      />
    </div>
  );
}
