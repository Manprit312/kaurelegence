"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import type { Banner } from "@/types/cms";
import { FloralCorner } from "@/components/illustrations";

export function DynamicFestiveBanner({ banner }: { banner: Banner }) {
  return (
    <section className="overflow-hidden py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ scale: 1.005 }}
          className="group relative min-h-[340px] overflow-hidden rounded-[2rem] shadow-[var(--shadow-elevated)] ring-1 ring-[var(--border)] sm:min-h-[400px] sm:rounded-[2.5rem]"
        >
          <Image
            src={banner.imageUrl}
            alt={banner.imageAlt ?? banner.title}
            fill
            className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--foreground)]/92 via-[var(--foreground)]/55 to-[var(--foreground)]/25" />
          <div className="pointer-events-none absolute right-0 top-1/2 h-64 w-64 -translate-y-1/2 translate-x-1/4 rounded-full bg-[var(--accent)]/30 blur-[80px] animate-pulse-soft" />
          <div className="pointer-events-none absolute bottom-4 right-6 hidden rotate-90 opacity-20 sm:block">
            <FloralCorner className="w-28" />
          </div>

          <div className="relative flex flex-col items-start justify-center gap-6 px-8 py-16 sm:px-14 sm:py-20 lg:max-w-xl lg:py-24">
            <motion.span
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--accent-gold-light)] backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden />
              Festive edit
            </motion.span>
            <h2 className="font-serif text-3xl leading-tight text-white sm:text-4xl lg:text-5xl">
              {banner.title}
            </h2>
            {banner.subtitle ? (
              <p className="max-w-md text-sm leading-relaxed text-stone-300 sm:text-base">
                {banner.subtitle}
              </p>
            ) : null}
            {banner.ctaHref && banner.ctaLabel ? (
              <Link
                href={banner.ctaHref}
                className="group/btn mt-2 inline-flex items-center gap-2 rounded-full bg-[var(--surface)] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--foreground)] transition-all hover:bg-[var(--accent-gold-light)] hover:text-[var(--foreground)]"
              >
                {banner.ctaLabel}
                <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
              </Link>
            ) : null}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
