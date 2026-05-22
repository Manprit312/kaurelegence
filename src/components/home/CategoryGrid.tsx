"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { CATEGORY_LABELS, CATEGORIES, type Category } from "@/types";

const categoryImages: Record<Category, string> = {
  sarees:
    "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80",
  suits:
    "https://images.unsplash.com/photo-1595777457583-95e059d58199?w=600&q=80",
  kurtis:
    "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&q=80",
  lehengas:
    "https://images.unsplash.com/photo-1606800052052-a08af8348e18?w=600&q=80",
  dupattas:
    "https://images.unsplash.com/photo-1583292650898-7d22cd27cc6b?w=600&q=80",
};

export function CategoryGrid() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-rose-400">
            Curated for you
          </p>
          <h2 className="mt-2 font-serif text-3xl text-stone-800 sm:text-4xl">
            Shop by Category
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
          {CATEGORIES.map((category, i) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <Link
                href={`/products?category=${category}`}
                className="group relative block aspect-[3/4] overflow-hidden rounded-2xl bg-stone-100"
              >
                <Image
                  src={categoryImages[category]}
                  alt={CATEGORY_LABELS[category]}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 20vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/50 to-transparent" />
                <span className="absolute bottom-4 left-4 text-sm font-medium uppercase tracking-widest text-white">
                  {CATEGORY_LABELS[category]}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
