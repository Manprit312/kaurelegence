import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { CATEGORY_LABELS, CATEGORIES } from "@/types";
import { Newsletter } from "@/components/home/Newsletter";

export function PremiumFooter() {
  return (
    <footer className="mt-auto border-t border-[#e8ddd4]/80 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <p className="font-serif text-2xl tracking-[0.12em] text-stone-900">
              KAURELEGENCE
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-stone-600">
              A luxury destination for Indian ethnic wear — where every piece is
              chosen for craft, drape & occasion.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-200 text-stone-600 transition-colors hover:border-[#b76e79] hover:text-[#b76e79]"
                aria-label="Instagram"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-200 text-stone-600 transition-colors hover:border-[#b76e79] hover:text-[#b76e79]"
                aria-label="Pinterest"
              >
                <span className="font-serif text-sm">P</span>
              </a>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            <div>
              <h3 className="text-[10px] font-semibold uppercase tracking-[0.25em] text-stone-800">
                Shop
              </h3>
              <ul className="mt-4 space-y-2.5">
                {CATEGORIES.map((c) => (
                  <li key={c}>
                    <Link
                      href={`/products?category=${c}`}
                      className="text-sm text-stone-600 transition-colors hover:text-[#b76e79]"
                    >
                      {CATEGORY_LABELS[c]}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-[10px] font-semibold uppercase tracking-[0.25em] text-stone-800">
                Help
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-stone-600">
                <li>
                  <Link href="/orders" className="hover:text-[#b76e79]">
                    Track Order
                  </Link>
                </li>
                <li>
                  <Link href="/account" className="hover:text-[#b76e79]">
                    My Account
                  </Link>
                </li>
                <li>
                  <a href="#" className="hover:text-[#b76e79]">
                    Size Guide
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-[#b76e79]">
                    Returns
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-[10px] font-semibold uppercase tracking-[0.25em] text-stone-800">
                Visit
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-stone-600">
                <li className="flex gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#c9a87c]" aria-hidden />
                  <span>Flagship, Khan Market, New Delhi</span>
                </li>
                <li className="flex gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-[#c9a87c]" aria-hidden />
                  hello@kaurelegence.com
                </li>
                <li className="flex gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-[#c9a87c]" aria-hidden />
                  +91 98765 43210
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 rounded-3xl border border-[#e8ddd4]/60 bg-[#faf8f5]/80 px-6 py-10 sm:px-10">
          <Newsletter />
        </div>
      </div>

      <div className="border-t border-stone-100">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-xs text-stone-500 sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Kaurelegence. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-6 uppercase tracking-widest">
            <span>UPI</span>
            <span>Visa</span>
            <span>Razorpay</span>
            <span>Cash on Delivery</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
