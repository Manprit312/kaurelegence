"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, Check } from "lucide-react";
import { WhatsAppProductInquiry } from "./WhatsAppProductInquiry";
import { motion } from "framer-motion";
import type { Product } from "@/types";
import { formatPrice, cn } from "@/lib/utils";
import { useWishlistStore } from "@/store/wishlist";
import { useCartStore } from "@/store/cart";

export interface ProductCardProps {
  product: Product;
  /** Stagger animation delay index */
  index?: number;
  className?: string;
  showCategory?: boolean;
  showAddToCart?: boolean;
  animate?: boolean;
}

function getDiscountPercent(price: number, compareAt?: number): number | null {
  if (!compareAt || compareAt <= price) return null;
  return Math.round(((compareAt - price) / compareAt) * 100);
}

export function ProductCard({
  product,
  index = 0,
  className,
  showCategory = true,
  showAddToCart = true,
  animate = true,
}: ProductCardProps) {
  const [added, setAdded] = useState(false);
  const toggleWishlist = useWishlistStore((s) => s.toggle);
  const addItem = useCartStore((s) => s.addItem);
  const isWishlisted = useWishlistStore((s) => s.has(product._id));

  const image = product.images[0];
  const defaultSize = product.sizes[0] ?? "Free Size";
  const defaultColor = product.colors[0] ?? "Default";
  const onSale =
    product.compareAtPrice != null &&
    product.compareAtPrice > product.price;
  const discountPercent = getDiscountPercent(
    product.price,
    product.compareAtPrice
  );

  const handleAddToCart = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      if (!product.inStock) return;

      addItem({
        productId: product._id,
        name: product.name,
        slug: product.slug,
        image: image?.url ?? "",
        price: product.price,
        quantity: 1,
        size: defaultSize,
        color: defaultColor,
      });
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    },
    [addItem, product, image, defaultSize, defaultColor]
  );

  const handleWishlist = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      toggleWishlist({
        productId: product._id,
        name: product.name,
        slug: product.slug,
        image: image?.url ?? "",
        price: product.price,
      });
    },
    [toggleWishlist, product, image]
  );

  const Wrapper = animate ? motion.article : "article";
  const wrapperProps = animate
    ? {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: "-20px" },
        transition: {
          delay: index * 0.06,
          duration: 0.5,
          ease: [0.22, 1, 0.36, 1] as const,
        },
      }
    : {};

  return (
    <Wrapper
      {...wrapperProps}
      className={cn(
        "group flex h-full min-w-0 w-full flex-col overflow-hidden",
        className
      )}
    >
      <div
        className={cn(
          "card-lift relative aspect-[3/4] overflow-hidden rounded-[1.5rem] bg-[var(--background-deep)] sm:rounded-[1.75rem]",
          "shadow-[var(--shadow-soft)] ring-1 ring-[var(--border)]"
        )}
      >
        <Link
          href={`/products/${product.slug}`}
          className="block h-full w-full"
          tabIndex={-1}
          aria-hidden
        >
          {image ? (
            <Image
              src={image.url}
              alt={image.alt || product.name}
              fill
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-xs text-stone-400">
              No image
            </div>
          )}
        </Link>

        {/* Hover overlay — desktop */}
        <div
          className={cn(
            "pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--foreground)]/55 via-[var(--foreground)]/10 to-transparent",
            "opacity-0 transition-opacity duration-300 group-hover:opacity-100",
            "hidden sm:block"
          )}
          aria-hidden
        />

        {/* Discount badge */}
        {onSale && discountPercent != null ? (
          <div className="absolute left-2 top-2 z-10 sm:left-3 sm:top-3">
            <span className="inline-flex rounded-full bg-[var(--accent)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white shadow-sm">
              {discountPercent}% off
            </span>
          </div>
        ) : null}

        {/* Wishlist */}
        <button
          type="button"
          onClick={handleWishlist}
          className={cn(
            "absolute right-2 top-2 z-10 flex h-10 w-10 items-center justify-center rounded-full sm:right-3 sm:top-3 sm:h-11 sm:w-11",
            "bg-white/95 shadow-sm backdrop-blur-sm transition-all",
            "hover:scale-105 hover:bg-[var(--accent-soft)] active:scale-95",
            isWishlisted && "bg-[var(--accent-soft)]"
          )}
          aria-label={
            isWishlisted ? "Remove from wishlist" : "Add to wishlist"
          }
          aria-pressed={isWishlisted}
        >
          <Heart
            className={cn(
              "h-4 w-4 transition-colors sm:h-[18px] sm:w-[18px]",
              isWishlisted
                ? "fill-[var(--accent)] text-[var(--accent)]"
                : "text-[var(--foreground-muted)]"
            )}
            strokeWidth={1.5}
          />
        </button>

        {/* Add to cart — hover on desktop */}
        {showAddToCart ? (
          <div
            className={cn(
              "absolute bottom-0 left-0 right-0 z-10 flex flex-col gap-2 p-3",
              "translate-y-full opacity-0 transition-all duration-300",
              "group-hover:translate-y-0 group-hover:opacity-100",
              "hidden sm:flex"
            )}
          >
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className={cn(
                "flex w-full min-h-[40px] items-center justify-center gap-1.5 rounded-full px-2 text-[10px] font-semibold transition-colors sm:text-xs",
                added
                  ? "bg-emerald-600 text-white"
                  : "bg-[var(--surface)] text-[var(--foreground)] hover:bg-[var(--foreground)] hover:text-white",
                !product.inStock && "cursor-not-allowed opacity-60"
              )}
              aria-live="polite"
            >
              {added ? (
                <>
                  <Check className="h-4 w-4" aria-hidden />
                  Added
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" aria-hidden />
                  <span className="truncate">
                    {product.inStock ? "Add bag" : "Sold out"}
                  </span>
                </>
              )}
            </button>
            <WhatsAppProductInquiry
              name={product.name}
              slug={product.slug}
              price={product.price}
              variant="card"
            />
          </div>
        ) : null}

        {!product.inStock ? (
          <div className="absolute bottom-3 left-3 z-10 rounded-full bg-stone-900/80 px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-white backdrop-blur-sm">
            Sold out
          </div>
        ) : null}
      </div>

      {/* Product info */}
      <div className="mt-3 flex min-w-0 flex-1 flex-col px-0.5">
        {showCategory ? (
          <p className="truncate text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--foreground-muted)]">
            {product.category}
          </p>
        ) : null}

        <Link href={`/products/${product.slug}`} className="mt-1 flex-1">
          <h3 className="line-clamp-2 text-sm font-medium leading-snug text-[var(--foreground)] transition-colors group-hover:text-[var(--accent)] sm:text-[15px]">
            {product.name}
          </h3>
        </Link>

        <div className="mt-2 flex min-w-0 flex-wrap items-baseline gap-x-1 gap-y-0.5">
          <span className="text-xs font-semibold text-[var(--foreground)] sm:text-sm md:text-base">
            {formatPrice(product.price)}
          </span>
          {onSale && product.compareAtPrice ? (
            <span className="text-[10px] text-stone-400 line-through sm:text-xs">
              {formatPrice(product.compareAtPrice)}
            </span>
          ) : null}
        </div>

        {showAddToCart ? (
          <div className="mt-2.5 flex min-w-0 flex-col gap-1.5 sm:hidden">
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className={cn(
                "flex min-h-[36px] w-full max-w-full items-center justify-center gap-1 rounded-full border px-2 py-2 text-[10px] font-semibold transition-all",
                added
                  ? "border-emerald-600 bg-emerald-50 text-emerald-700"
                  : "border-stone-200 bg-white text-stone-800 active:bg-stone-100",
                !product.inStock && "cursor-not-allowed opacity-50"
              )}
              aria-live="polite"
            >
              {added ? (
                <>
                  <Check className="h-3.5 w-3.5 shrink-0" aria-hidden />
                  <span className="truncate">Added</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="h-3.5 w-3.5 shrink-0" aria-hidden />
                  <span className="truncate">
                    {product.inStock ? "Add bag" : "Sold out"}
                  </span>
                </>
              )}
            </button>
            <WhatsAppProductInquiry
              name={product.name}
              slug={product.slug}
              price={product.price}
              variant="card"
            />
          </div>
        ) : null}
      </div>
    </Wrapper>
  );
}
