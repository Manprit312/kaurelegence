"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, Check } from "lucide-react";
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
        initial: { opacity: 0, y: 12 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { delay: index * 0.05, duration: 0.45 },
      }
    : {};

  return (
    <Wrapper
      {...wrapperProps}
      className={cn(
        "group flex h-full flex-col",
        className
      )}
    >
      <div
        className={cn(
          "relative aspect-[3/4] overflow-hidden rounded-2xl bg-stone-100 sm:rounded-3xl",
          "shadow-sm ring-1 ring-stone-200/50",
          "transition-shadow duration-300 group-hover:shadow-lg group-hover:ring-stone-300/60"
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
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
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
            "pointer-events-none absolute inset-0 bg-gradient-to-t from-stone-900/50 via-stone-900/10 to-transparent",
            "opacity-0 transition-opacity duration-300 group-hover:opacity-100",
            "hidden sm:block"
          )}
          aria-hidden
        />

        {/* Discount badge */}
        {onSale && discountPercent != null ? (
          <div className="absolute left-2 top-2 z-10 sm:left-3 sm:top-3">
            <span className="inline-flex rounded-full bg-[#b76e79] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white shadow-sm">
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
            "hover:scale-105 hover:bg-[#fce7f3] active:scale-95",
            isWishlisted && "bg-[#fce7f3]"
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
                ? "fill-[#b76e79] text-[#b76e79]"
                : "text-stone-600"
            )}
            strokeWidth={1.5}
          />
        </button>

        {/* Add to cart — hover on desktop */}
        {showAddToCart ? (
          <div
            className={cn(
              "absolute bottom-0 left-0 right-0 z-10 p-3",
              "translate-y-full opacity-0 transition-all duration-300",
              "group-hover:translate-y-0 group-hover:opacity-100",
              "hidden sm:block"
            )}
          >
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className={cn(
                "flex w-full min-h-[44px] items-center justify-center gap-2 rounded-full text-xs font-medium uppercase tracking-[0.15em] transition-colors",
                added
                  ? "bg-emerald-600 text-white"
                  : "bg-white text-stone-900 hover:bg-stone-900 hover:text-white",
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
                  {product.inStock ? "Add to bag" : "Out of stock"}
                </>
              )}
            </button>
          </div>
        ) : null}

        {!product.inStock ? (
          <div className="absolute bottom-3 left-3 z-10 rounded-full bg-stone-900/80 px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-white backdrop-blur-sm">
            Sold out
          </div>
        ) : null}
      </div>

      {/* Product info */}
      <div className="mt-3 flex flex-1 flex-col px-0.5">
        {showCategory ? (
          <p className="text-[10px] uppercase tracking-[0.2em] text-stone-500">
            {product.category}
          </p>
        ) : null}

        <Link href={`/products/${product.slug}`} className="mt-1 flex-1">
          <h3 className="font-medium leading-snug text-stone-800 transition-colors line-clamp-2 group-hover:text-[#b76e79] sm:text-[15px]">
            {product.name}
          </h3>
        </Link>

        <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <span className="text-sm font-semibold text-stone-900 sm:text-base">
            {formatPrice(product.price)}
          </span>
          {onSale && product.compareAtPrice ? (
            <span className="text-xs text-stone-400 line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
          ) : null}
        </div>

        {/* Add to cart — always visible on mobile */}
        {showAddToCart ? (
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={cn(
              "mt-3 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border text-xs font-medium uppercase tracking-[0.12em] transition-all sm:hidden",
              added
                ? "border-emerald-600 bg-emerald-50 text-emerald-700"
                : "border-stone-200 bg-white text-stone-800 active:bg-stone-100",
              !product.inStock && "cursor-not-allowed opacity-50"
            )}
            aria-live="polite"
          >
            {added ? (
              <>
                <Check className="h-4 w-4" aria-hidden />
                Added to bag
              </>
            ) : (
              <>
                <ShoppingBag className="h-4 w-4" aria-hidden />
                {product.inStock ? "Add to bag" : "Out of stock"}
              </>
            )}
          </button>
        ) : null}
      </div>
    </Wrapper>
  );
}
