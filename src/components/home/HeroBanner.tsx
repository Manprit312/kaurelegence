"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

export function HeroBanner() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl lg:grid-cols-2 lg:gap-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col justify-center px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
        >
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-rose-400">
            New Season · SS26
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-tight text-stone-800 sm:text-5xl lg:text-6xl">
            Ethnic elegance,
            <br />
            <span className="italic text-rose-400/90">reimagined</span>
          </h1>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-stone-600 sm:text-base">
            Discover handpicked sarees, lehengas, and couture suits crafted for
            celebrations that matter. Luxury Indian wear, styled for you.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/products">
              <Button size="lg">Shop Collection</Button>
            </Link>
            <Link href="/products?featured=true">
              <Button variant="outline" size="lg">
                Featured Edit
              </Button>
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative aspect-[4/5] min-h-[420px] lg:aspect-auto lg:min-h-[560px]"
        >
          <Image
            src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1200&q=85"
            alt="Woman in elegant ivory ethnic saree"
            fill
            priority
            className="object-cover object-center"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#faf8f5]/40 via-transparent to-transparent lg:bg-gradient-to-l lg:from-[#faf8f5] lg:via-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
