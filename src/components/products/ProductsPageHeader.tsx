"use client";

import { motion } from "framer-motion";
import { SareeDrape, JewelryMotif } from "@/components/illustrations";

interface ProductsPageHeaderProps {
  title: string;
  count: number;
}

export function ProductsPageHeader({ title, count }: ProductsPageHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative mb-10 overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)]/80 px-6 py-10 sm:px-10"
    >
      <div className="pointer-events-none absolute -right-4 top-0 hidden opacity-30 sm:block">
        <SareeDrape className="w-40" />
      </div>
      <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[var(--accent-gold)]">
        Shop
      </p>
      <h1 className="mt-2 font-serif text-3xl text-[var(--foreground)] sm:text-4xl">
        {title}
      </h1>
      <p className="mt-2 text-sm text-[var(--foreground-muted)]">
        {count} piece{count !== 1 ? "s" : ""}
      </p>
      <JewelryMotif className="mt-6 max-w-xs opacity-60" />
    </motion.div>
  );
}
