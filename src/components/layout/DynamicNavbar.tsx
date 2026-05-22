"use client";

import Link from "next/link";
import { Heart, Menu, ShoppingBag, User, X } from "lucide-react";
import { SiteLogo } from "@/components/layout/SiteLogo";
import { useState, useEffect, useRef } from "react";
import { SearchBar } from "@/components/ui/SearchBar";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import type { Category, HeaderSettings } from "@/types/cms";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { cn } from "@/lib/utils";

interface DynamicNavbarProps {
  header: HeaderSettings;
  categories: Category[];
}

export function DynamicNavbar({ header, categories }: DynamicNavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const cartCount = useCartStore((s) => s.getCount());
  const wishlistCount = useWishlistStore((s) => s.items.length);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    const syncHeaderHeight = () => {
      document.documentElement.style.setProperty(
        "--site-header-h",
        `${el.offsetHeight}px`
      );
    };

    syncHeaderHeight();
    const observer = new ResizeObserver(syncHeaderHeight);
    observer.observe(el);
    window.addEventListener("resize", syncHeaderHeight);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", syncHeaderHeight);
    };
  }, [header.announcement, header.showSearch]);

  const navLinks = header.navLinks ?? [];

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-0 z-50 w-full"
    >
      {header.announcement ? (
        <div className="relative overflow-hidden bg-[var(--foreground)] text-center text-[10px] font-medium uppercase tracking-[0.22em] text-stone-300">
          <div
            className="pointer-events-none absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/10 to-transparent"
            aria-hidden
          />
          <p className="relative px-4 py-2.5">
            {header.announcement}
            {header.announcementLink ? (
              <>
                {" · "}
                <Link
                  href={header.announcementLink}
                  className="text-[var(--accent-gold-light)] underline-offset-2 transition-colors hover:text-white"
                >
                  {header.announcementLinkLabel ?? "Shop now"}
                </Link>
              </>
            ) : null}
          </p>
        </div>
      ) : null}

      <div
        className={cn(
          "border-b transition-all duration-500 ease-out",
          scrolled
            ? "glass border-[var(--border)] shadow-[var(--shadow-soft)]"
            : "site-header-bar border-[var(--border)]/50"
        )}
      >
        <div className="mx-auto flex w-full max-w-7xl min-w-0 items-center gap-2 px-4 py-3.5 sm:px-6 lg:gap-0 lg:px-8">
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 lg:pr-6 xl:pr-10">
            <button
              type="button"
              className="rounded-xl p-2.5 text-stone-700 transition-colors hover:bg-white/80 lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>

            <SiteLogo header={header} className="shrink-0" />
          </div>

          <nav
            className="hidden min-w-0 flex-1 items-center justify-center gap-4 px-2 lg:flex xl:gap-6 2xl:gap-8"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href + link.label}
                href={link.href}
                className="relative shrink-0 whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--foreground-muted)] transition-colors after:absolute after:-bottom-1 after:left-1/2 after:h-[2px] after:w-0 after:-translate-x-1/2 after:rounded-full after:bg-gradient-to-r after:from-[var(--accent)] after:to-[var(--accent-gold)] after:transition-all hover:text-[var(--accent)] hover:after:w-full xl:text-[11px] xl:tracking-[0.16em]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {header.showSearch !== false ? (
            <div className="hidden shrink-0 xl:block xl:w-44 2xl:w-52">
              <SearchBar />
            </div>
          ) : null}

          <div className="ml-auto flex shrink-0 items-center gap-0.5 sm:gap-1 lg:ml-4">
            {header.socialLinks?.map((social) => (
              <a
                key={`${social.platform}-${social.href}`}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden rounded-xl p-2 text-stone-700 transition-colors hover:bg-white hover:text-[var(--accent)] xl:inline-flex"
                aria-label={social.label ?? social.platform}
              >
                <SocialIcon platform={social.platform} className="h-[18px] w-[18px]" />
              </a>
            ))}
            <Link
              href="/wishlist"
              className="relative rounded-xl p-2 text-stone-700 transition-colors hover:bg-white hover:text-[var(--accent)]"
              aria-label={`Wishlist, ${wishlistCount} items`}
            >
              <Heart className="h-[18px] w-[18px]" strokeWidth={1.5} />
              {wishlistCount > 0 ? (
                <span className="absolute right-1 top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[var(--accent)] text-[9px] font-medium text-white shadow-sm">
                  {wishlistCount}
                </span>
              ) : null}
            </Link>
            <Link
              href="/cart"
              className="relative rounded-xl p-2 text-stone-700 transition-colors hover:bg-white hover:text-[var(--accent)]"
              aria-label={`Cart, ${cartCount} items`}
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.5} />
              {cartCount > 0 ? (
                <span className="absolute right-1 top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[var(--accent)] text-[9px] font-medium text-white shadow-sm">
                  {cartCount}
                </span>
              ) : null}
            </Link>
            <Link
              href="/account"
              className="rounded-xl p-2 text-stone-700 transition-colors hover:bg-white hover:text-[var(--accent)]"
              aria-label="Account"
            >
              <User className="h-[18px] w-[18px]" strokeWidth={1.5} />
            </Link>
          </div>
        </div>

        {header.showSearch !== false ? (
          <div className="border-t border-stone-100/80 px-4 pb-3 lg:hidden">
            <SearchBar />
          </div>
        ) : null}
      </div>

      {mobileOpen ? (
        <div
          className="fixed inset-0 z-[70] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
        >
          <div className="absolute inset-0 bg-stone-900/50 backdrop-blur-sm" />
          <div className="absolute inset-y-0 left-0 flex w-[min(100%,20rem)] flex-col bg-[var(--cream)] shadow-2xl">
            <div className="flex items-center justify-between border-b border-stone-200/80 p-5">
              <SiteLogo header={header} size="sm" />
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
                  key={link.href + link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-3 text-sm font-medium uppercase tracking-widest text-stone-700 transition-colors hover:bg-white hover:text-[var(--accent)]"
                >
                  {link.label}
                </Link>
              ))}
              <div className="my-4 border-t border-stone-200/80" />
              {categories.map((c) => (
                <Link
                  key={c.id}
                  href={`/products?category=${c.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2 text-sm text-stone-600 hover:text-[var(--accent)]"
                >
                  {c.name}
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
