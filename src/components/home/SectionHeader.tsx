"use client";

import Link from "next/link";
import { motion } from "framer-motion";

interface SectionHeaderProps {
  eyebrow?: string;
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
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
    >
      <div>
        {eyebrow ? (
          <motion.p
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[11px] font-semibold uppercase tracking-[0.4em] text-[var(--accent-gold)]"
          >
            {eyebrow}
          </motion.p>
        ) : null}
        <h2
          className={`font-serif text-3xl text-[var(--foreground)] sm:text-4xl lg:text-[2.85rem] lg:leading-tight ${eyebrow ? "mt-3" : ""}`}
        >
          {title}
        </h2>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-4 h-px w-16 origin-left bg-gradient-to-r from-[var(--accent)] to-[var(--accent-gold)]"
        />
        {subtitle ? (
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-[var(--foreground-muted)]">
            {subtitle}
          </p>
        ) : null}
      </div>
      {href ? (
        <Link
          href={href}
          className="group shrink-0 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[var(--foreground)] transition-colors hover:text-[var(--accent)]"
        >
          <span className="relative">
            {linkLabel}
            <span className="absolute -bottom-1 left-0 h-px w-0 bg-[var(--accent)] transition-all duration-300 group-hover:w-full" />
          </span>
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </Link>
      ) : null}
    </motion.div>
  );
}
