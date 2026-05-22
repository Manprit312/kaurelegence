import type { Metadata } from "next";
import Link from "next/link";
import { SizeGuideContent } from "@/components/product/SizeGuideContent";
import { FloralCorner } from "@/components/illustrations";

export const metadata: Metadata = {
  title: "Size Guide",
  description:
    "Measurement charts for sarees, kurtis, suits, lehengas and dupattas at Kaurelegence.",
};

export default function SizeGuidePage() {
  return (
    <div className="relative mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-14">
      <FloralCorner className="pointer-events-none absolute -right-4 top-8 h-32 w-32 opacity-40" />

      <nav className="text-xs text-[var(--foreground-muted)]" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-[var(--accent)]">
          Home
        </Link>
        <span className="mx-2">/</span>
        <span className="text-[var(--foreground)]">Size guide</span>
      </nav>

      <header className="mt-6 max-w-2xl">
        <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[var(--accent-gold)]">
          Fit & measurements
        </p>
        <h1 className="mt-2 font-serif text-3xl text-[var(--foreground)] sm:text-4xl">
          Size guide
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[var(--foreground-muted)]">
          Find the right fit for Indian ethnic wear. Charts below cover our main
          categories. Sizes on each product page reflect what is available for
          that style.
        </p>
      </header>

      <div className="mt-10">
        <SizeGuideContent />
      </div>

      <p className="mt-10 text-center text-sm text-[var(--foreground-muted)]">
        Still unsure?{" "}
        <Link
          href="/products"
          className="font-medium text-[var(--accent)] underline-offset-2 hover:underline"
        >
          Shop collection
        </Link>{" "}
        or message us on WhatsApp with your measurements.
      </p>
    </div>
  );
}
