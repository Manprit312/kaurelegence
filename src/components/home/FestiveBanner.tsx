"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export function FestiveBanner() {
  return (
    <section className="py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative min-h-[320px] overflow-hidden rounded-[2rem] bg-stone-900 sm:min-h-[380px] sm:rounded-[2.5rem]"
        >
          <Image
            src="https://images.unsplash.com/photo-1583292650898-7d22cd27cc6b?w=1600&q=85"
            alt="Festive ethnic wear collection in blush and gold tones"
            fill
            className="object-cover opacity-60"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-900/90 via-stone-900/50 to-stone-900/30" />

          <div className="relative flex flex-col items-start justify-center gap-6 px-8 py-16 sm:px-14 sm:py-20 lg:max-w-xl lg:py-24">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.25em] text-[#f5d0c8] backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" aria-hidden />
              Wedding season
            </span>
            <h2 className="font-serif text-3xl leading-tight text-white sm:text-4xl lg:text-5xl">
              The Festive
              <br />
              <span className="italic text-[#f5d0c8]">Collection</span>
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-stone-300 sm:text-base">
              Lehengas, sarees & couture sets in rose gold, ivory & champagne —
              up to 30% off for a limited time.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/products?category=lehengas"
                className="rounded-full bg-[#f5ebe0] px-8 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-stone-900 transition-colors hover:bg-white"
              >
                Shop festive
              </Link>
              <Link
                href="/products?featured=true"
                className="rounded-full border border-white/40 px-8 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-white transition-colors hover:bg-white/10"
              >
                View lookbook
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
