import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { CATEGORY_LABELS, CATEGORIES } from "@/types";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-stone-200/80 bg-white/60">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <p className="font-serif text-lg tracking-[0.15em] text-stone-800">
            KAURELEGENCE
          </p>
          <p className="mt-3 text-sm leading-relaxed text-stone-600">
            Curated Indian ethnic wear for the modern woman. Timeless elegance,
            handcrafted luxury.
          </p>
          <div className="mt-4 flex gap-3">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full p-2 text-stone-600 transition-colors hover:bg-rose-50 hover:text-rose-500"
              aria-label="Instagram"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden
              >
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-800">
            Shop
          </h3>
          <ul className="mt-4 space-y-2">
            {CATEGORIES.map((c) => (
              <li key={c}>
                <Link
                  href={`/products?category=${c}`}
                  className="text-sm text-stone-600 transition-colors hover:text-rose-500"
                >
                  {CATEGORY_LABELS[c]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-800">
            Help
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-stone-600">
            <li>
              <Link href="/orders" className="hover:text-rose-500">
                Track Order
              </Link>
            </li>
            <li>
              <Link href="/account" className="hover:text-rose-500">
                My Account
              </Link>
            </li>
            <li>
              <Link href="/admin" className="hover:text-rose-500">
                Admin
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-800">
            Contact
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-stone-600">
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-rose-400" aria-hidden />
              hello@kaurelegence.com
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-rose-400" aria-hidden />
              +91 98765 43210
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-stone-100 py-6 text-center text-xs text-stone-500">
        © {new Date().getFullYear()} Kaurelegence. All rights reserved.
      </div>
    </footer>
  );
}
