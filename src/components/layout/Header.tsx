"use client";

import Link from "next/link";
import { Heart, Menu, ShoppingBag, User, X } from "lucide-react";
import { useState } from "react";
import { SearchBar } from "@/components/ui/SearchBar";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import { CATEGORY_LABELS, CATEGORIES } from "@/types";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/products", label: "Shop All" },
  ...CATEGORIES.map((c) => ({
    href: `/products?category=${c}`,
    label: CATEGORY_LABELS[c],
  })),
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const cartCount = useCartStore((s) => s.getCount());
  const wishlistCount = useWishlistStore((s) => s.items.length);

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/60 bg-[#faf8f5]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <button
          type="button"
          className="rounded-lg p-2 text-stone-700 hover:bg-stone-100 lg:hidden"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <Link
          href="/"
          className="font-serif text-xl tracking-[0.2em] text-stone-800 sm:text-2xl"
        >
          KAUR<span className="text-rose-400">ELEGENCE</span>
        </Link>

        <nav
          className="ml-6 hidden flex-1 items-center gap-6 lg:flex"
          aria-label="Main navigation"
        >
          {navLinks.slice(0, 4).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs font-medium uppercase tracking-widest text-stone-600 transition-colors hover:text-rose-500"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden flex-1 max-w-md lg:block">
          <SearchBar />
        </div>

        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <Link
            href="/wishlist"
            className="relative rounded-full p-2.5 text-stone-700 transition-colors hover:bg-rose-50 hover:text-rose-500"
            aria-label={`Wishlist, ${wishlistCount} items`}
          >
            <Heart className="h-5 w-5" />
            {wishlistCount > 0 ? (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-400 text-[10px] font-medium text-white">
                {wishlistCount}
              </span>
            ) : null}
          </Link>
          <Link
            href="/cart"
            className="relative rounded-full p-2.5 text-stone-700 transition-colors hover:bg-rose-50 hover:text-rose-500"
            aria-label={`Cart, ${cartCount} items`}
          >
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 ? (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-400 text-[10px] font-medium text-white">
                {cartCount}
              </span>
            ) : null}
          </Link>
          <Link
            href="/account"
            className="rounded-full p-2.5 text-stone-700 transition-colors hover:bg-rose-50 hover:text-rose-500"
            aria-label="Account"
          >
            <User className="h-5 w-5" />
          </Link>
        </div>
      </div>

      <div className="border-t border-stone-100 px-4 pb-3 lg:hidden">
        <SearchBar />
      </div>

      {mobileOpen ? (
        <div
          className="fixed inset-0 z-50 bg-stone-900/40 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
        >
          <div className="absolute inset-y-0 left-0 w-[min(100%,20rem)] bg-[#faf8f5] p-6 shadow-xl">
            <div className="mb-8 flex items-center justify-between">
              <span className="font-serif text-lg tracking-widest">Menu</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg p-2 hover:bg-stone-100"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "text-sm font-medium uppercase tracking-widest text-stone-700 hover:text-rose-500"
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/orders"
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium uppercase tracking-widest text-stone-700 hover:text-rose-500"
              >
                Track Order
              </Link>
            </nav>
          </div>
          <button
            type="button"
            className="absolute inset-0 -z-10"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu overlay"
          />
        </div>
      ) : null}
    </header>
  );
}
