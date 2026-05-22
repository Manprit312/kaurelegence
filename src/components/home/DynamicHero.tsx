"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import type { HeroContent } from "@/types/cms";
import { FloatingOrnaments } from "@/components/illustrations";
import { HeroStats } from "@/components/home/HeroStats";

export function DynamicHero({ content }: { content: HeroContent }) {
  return (
    <section className="relative overflow-hidden">
      <FloatingOrnaments />
      <div className="pointer-events-none absolute -right-32 top-0 h-[500px] w-[500px] rounded-full bg-[var(--accent-soft)]/60 blur-[100px] animate-float-slow" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-[var(--accent-gold)]/20 blur-[80px] animate-float" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(255,255,255,0.5),transparent_50%)]" />

      <div className="relative mx-auto grid max-w-7xl lg:grid-cols-[1fr_1.05fr] lg:gap-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="z-10 flex flex-col justify-center px-4 py-16 sm:px-6 lg:px-8 lg:py-28"
        >
          {content.badge ? (
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)]/80 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--foreground-muted)] shadow-sm backdrop-blur-md"
            >
              <Sparkles className="h-3 w-3 text-[var(--accent-gold)]" aria-hidden />
              {content.badge}
            </motion.span>
          ) : null}

          <h1 className="mt-8 max-w-full break-words font-serif text-[2.25rem] leading-[1.08] text-[var(--foreground)] sm:text-5xl lg:text-[3.75rem]">
            {content.title}
            <br />
            <span className="mt-1 inline-block bg-gradient-to-r from-[var(--accent)] via-[var(--accent-gold)] to-[var(--accent)] bg-[length:200%_auto] bg-clip-text italic text-transparent animate-shimmer">
              {content.titleAccent}
            </span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-[var(--foreground-muted)]">
            {content.description}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href={content.primaryCta.href}
              className="group btn-luxury inline-flex items-center gap-2 rounded-full px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em]"
            >
              {content.primaryCta.label}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            {content.secondaryCta ? (
              <Link
                href={content.secondaryCta.href}
                className="btn-outline-luxury inline-flex rounded-full px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em]"
              >
                {content.secondaryCta.label}
              </Link>
            ) : null}
          </div>

          {content.stats?.length ? (
            <HeroStats stats={content.stats} />
          ) : null}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-4 mb-8 min-w-0 lg:mx-0 lg:mb-0 lg:mr-6 lg:mt-10"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-[var(--background-deep)] shadow-[var(--shadow-elevated)] ring-1 ring-[var(--border)] sm:rounded-[2.75rem] lg:aspect-[3/4] lg:min-h-[620px]">
            <Image
              key={content.imageUrl}
              src={content.imageUrl}
              alt={content.imageAlt}
              fill
              priority
              className="object-cover object-top transition-transform duration-[1.2s] ease-out hover:scale-[1.02]"
              sizes="(max-width: 1024px) 100vw, 55vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--foreground)]/40 via-transparent to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-tr from-[var(--accent)]/10 via-transparent to-[var(--accent-gold)]/10" />
          </div>

          {content.editorPick ? (
            <motion.div
              initial={{ opacity: 0, y: 24, rotate: -2 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ delay: 0.75, type: "spring", stiffness: 120 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="absolute -bottom-5 left-4 right-4 rounded-2xl border border-white/50 bg-[var(--surface)]/95 p-5 shadow-[var(--shadow-elevated)] backdrop-blur-xl sm:left-8 sm:right-auto sm:max-w-[240px] lg:left-4"
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[var(--accent-gold)]">
                {content.editorPick.label}
              </p>
              <p className="mt-1.5 font-serif text-xl text-[var(--foreground)]">
                {content.editorPick.title}
              </p>
              <Link
                href={content.editorPick.href}
                className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]"
              >
                Discover
                <ArrowRight className="h-3 w-3" />
              </Link>
            </motion.div>
          ) : null}
        </motion.div>
      </div>
    </section>
  );
}
