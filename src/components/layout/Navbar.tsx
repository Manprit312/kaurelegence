"use client";

import Link from "next/link";
import { Heart, Menu, ShoppingBag, User, X } from "lucide-react";
import { useState, useEffect } from "react";
import { SearchBar } from "@/components/ui/SearchBar";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import { CATEGORY_LABELS, CATEGORIES } from "@/types";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/products", label: "New In" },
  { href: "/products?category=sarees", label: "Sarees" },
  { href: "/products?category=lehengas", label: "Lehengas" },
  { href: "/products?category=suits", label: "Suits" },
  { href: "/products?category=kurtis", label: "Kurtis" },
  { href: "/products?featured=true", label: "Festive" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const cartCount = useCartStore((s) => s.getCount());
  const wishlistCount = useWishlistStore((s) => s.items.length);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-stone-900 text-center text-[10px] font-medium uppercase tracking-[0.2em] text-stone-300">
        <p className="px-4 py-2">
          Complimentary shipping on orders above ₹2,999 ·{" "}
          <Link href="/products" className="text-[#f5d0c8] underline-offset-2 hover:underline">
            Shop now
          </Link>
        </p>
      </div>

      <div
        className={cn(
          "border-b transition-all duration-300",
          scrolled
            ? "border-stone-200/80 bg-[#faf8f5]/95 shadow-sm backdrop-blur-lg"
            : "border-transparent bg-[#faf8f5]/80 backdrop-blur-md"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <button
            type="button"
            className="rounded-xl p-2.5 text-stone-700 transition-colors hover:bg-white/80 lg:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <Link
            href="/"
            className="font-serif text-xl tracking-[0.18em] text-stone-900 sm:text-2xl"
          >
            KAUR
            <span className="bg-gradient-to-r from-[#b76e79] to-[#c9a87c] bg-clip-text text-transparent">
              ELEGENCE
            </span>
          </Link>

          <nav
            className="mx-auto hidden items-center gap-8 lg:flex"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative text-[11px] font-medium uppercase tracking-[0.15em] text-stone-600 transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-[#b76e79] after:transition-all hover:text-[#b76e79] hover:after:w-full"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden w-full max-w-[200px] xl:block xl:max-w-xs">
            <SearchBar />
          </div>

          <div className="ml-auto flex items-center gap-0.5 sm:gap-1">
            <Link
              href="/wishlist"
              className="relative rounded-xl p-2.5 text-stone-700 transition-colors hover:bg-white hover:text-[#b76e79]"
              aria-label={`Wishlist, ${wishlistCount} items`}
            >
              <Heart className="h-[18px] w-[18px]" strokeWidth={1.5} />
              {wishlistCount > 0 ? (
                <span className="absolute right-1 top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#b76e79] text-[9px] font-medium text-white">
                  {wishlistCount}
                </span>
              ) : null}
            </Link>
            <Link
              href="/cart"
              className="relative rounded-xl p-2.5 text-stone-700 transition-colors hover:bg-white hover:text-[#b76e79]"
              aria-label={`Cart, ${cartCount} items`}
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.5} />
              {cartCount > 0 ? (
                <span className="absolute right-1 top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#b76e79] text-[9px] font-medium text-white">
                  {cartCount}
                </span>
              ) : null}
            </Link>
            <Link
              href="/account"
              className="rounded-xl p-2.5 text-stone-700 transition-colors hover:bg-white hover:text-[#b76e79]"
              aria-label="Account"
            >
              <User className="h-[18px] w-[18px]" strokeWidth={1.5} />
            </Link>
          </div>
        </div>

        <div className="border-t border-stone-100/80 px-4 pb-3 lg:hidden">
          <SearchBar />
        </div>
      </div>

      {mobileOpen ? (
        <div
          className="fixed inset-0 z-[60] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
        >
          <div className="absolute inset-0 bg-stone-900/50 backdrop-blur-sm" />
          <div className="absolute inset-y-0 left-0 flex w-[min(100%,20rem)] flex-col bg-[#faf8f5] shadow-2xl">
            <div className="flex items-center justify-between border-b border-stone-200/80 p-5">
              <span className="font-serif text-lg tracking-widest">Menu</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="rounded-xl p-2 hover:bg-white"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex flex-1 flex-col gap-1 overflow-y-auto p-5">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-3 text-sm font-medium uppercase tracking-widest text-stone-700 transition-colors hover:bg-white hover:text-[#b76e79]"
                >
                  {link.label}
                </Link>
              ))}
              <div className="my-4 border-t border-stone-200/80" />
              {CATEGORIES.map((c) => (
                <Link
                  key={c}
                  href={`/products?category=${c}`}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2 text-sm text-stone-600 hover:text-[#b76e79]"
                >
                  {CATEGORY_LABELS[c]}
                </Link>
              ))}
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
