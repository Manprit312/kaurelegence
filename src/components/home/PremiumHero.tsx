"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function PremiumHero() {
  return (
    <section className="relative overflow-hidden bg-[#faf8f5]">
      <div className="pointer-events-none absolute -right-20 top-20 h-96 w-96 rounded-full bg-[#fce7f3]/40 blur-3xl" />
      <div className="pointer-events-none absolute -left-10 bottom-0 h-72 w-72 rounded-full bg-[#f5ebe0]/60 blur-3xl" />

      <div className="mx-auto grid max-w-7xl lg:grid-cols-[1fr_1.05fr] lg:gap-6">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex flex-col justify-center px-4 py-14 sm:px-6 lg:px-8 lg:py-28"
        >
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[#e8ddd4] bg-white/70 px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.25em] text-stone-600 backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#b76e79]" aria-hidden />
            Festive Edit 2026
          </motion.span>

          <h1 className="mt-6 font-serif text-[2.5rem] leading-[1.1] text-stone-900 sm:text-5xl lg:text-[3.5rem]">
            Where tradition
            <br />
            <span className="bg-gradient-to-r from-[#b76e79] to-[#c9a87c] bg-clip-text italic text-transparent">
              meets couture
            </span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-stone-600">
            Handpicked sarees, lehengas & occasion wear — styled for the modern
            Indian woman who loves quiet luxury.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/products"
              className="group inline-flex items-center gap-2 rounded-full bg-stone-900 px-8 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-white transition-all hover:bg-[#b76e79]"
            >
              Shop Now
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/products?category=lehengas"
              className="rounded-full border border-stone-300 bg-white/80 px-8 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-stone-800 backdrop-blur-sm transition-colors hover:border-[#b76e79] hover:text-[#b76e79]"
            >
              Bridal Lehengas
            </Link>
          </div>

          <div className="mt-12 flex gap-10 border-t border-stone-200/80 pt-8">
            {[
              { value: "500+", label: "Curated styles" },
              { value: "48h", label: "Express dispatch" },
              { value: "4.9★", label: "Client love" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                <p className="font-serif text-2xl text-stone-800">{stat.value}</p>
                <p className="mt-0.5 text-[10px] uppercase tracking-widest text-stone-500">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-4 mb-6 lg:mx-0 lg:mb-0 lg:mr-8 lg:mt-8"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-stone-200 shadow-[0_24px_80px_-20px_rgba(120,90,80,0.35)] sm:rounded-[2.5rem] lg:aspect-[3/4] lg:min-h-[640px]">
            <Image
              src="https://images.unsplash.com/photo-1595777457583-95e059d58199?w=1400&q=90"
              alt="Indian model wearing elegant ethnic anarkali and jewellery"
              fill
              priority
              className="object-cover object-top"
              sizes="(max-width: 1024px) 100vw, 55vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900/25 via-transparent to-transparent" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="absolute -bottom-4 left-4 right-4 rounded-2xl border border-white/60 bg-white/90 p-4 shadow-lg backdrop-blur-md sm:left-6 sm:right-auto sm:max-w-[220px] lg:-left-8"
          >
            <p className="text-[10px] uppercase tracking-widest text-[#c9a87c]">
              Editor&apos;s pick
            </p>
            <p className="mt-1 font-serif text-lg text-stone-800">
              Ivory Banarasi Silk
            </p>
            <Link
              href="/products"
              className="mt-2 inline-block text-xs text-[#b76e79] hover:underline"
            >
              Discover →
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
