"use client";

import Link from "next/link";
import { motion } from "framer-motion";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  href?: string;
  linkLabel?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  href,
  linkLabel = "View all",
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
    >
      <div>
        <p className="text-[11px] font-medium uppercase tracking-[0.35em] text-[#c9a87c]">
          {eyebrow}
        </p>
        <h2 className="mt-2 font-serif text-3xl text-stone-800 sm:text-4xl lg:text-[2.75rem]">
          {title}
        </h2>
        {subtitle ? (
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-stone-600">
            {subtitle}
          </p>
        ) : null}
      </div>
      {href ? (
        <Link
          href={href}
          className="shrink-0 text-xs font-medium uppercase tracking-[0.2em] text-stone-700 underline-offset-4 transition-colors hover:text-[#b76e79] hover:underline"
        >
          {linkLabel} →
        </Link>
      ) : null}
    </motion.div>
  );
}
