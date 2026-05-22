"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";
import { CATEGORY_LABELS, type Category } from "@/types";

const collections: {
  category: Category;
  tagline: string;
  image: string;
}[] = [
  {
    category: "sarees",
    tagline: "Heritage weaves",
    image:
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=85",
  },
  {
    category: "lehengas",
    tagline: "Bridal & festive",
    image:
      "https://images.unsplash.com/photo-1606800052052-a08af8348e18?w=800&q=85",
  },
  {
    category: "suits",
    tagline: "Occasion sets",
    image:
      "https://images.unsplash.com/photo-1617627143750-d86bc21e3367?w=800&q=85",
  },
  {
    category: "kurtis",
    tagline: "Everyday grace",
    image:
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=85",
  },
];

export function TrendingCollections() {
  return (
    <section className="bg-white/50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Curated for you"
          title="Trending Collections"
          subtitle="The edits everyone is loving — from Banarasi silks to contemporary shararas."
          href="/products"
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {collections.map((item, i) => (
            <motion.div
              key={item.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
            >
              <Link
                href={`/products?category=${item.category}`}
                className="group relative block aspect-[3/4] overflow-hidden rounded-3xl bg-stone-100 shadow-sm"
              >
                <Image
                  src={item.image}
                  alt={CATEGORY_LABELS[item.category]}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 640px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/65 via-stone-900/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-white/80">
                    {item.tagline}
                  </p>
                  <h3 className="mt-1 font-serif text-xl text-white">
                    {CATEGORY_LABELS[item.category]}
                  </h3>
                  <span className="mt-3 inline-block text-[10px] font-medium uppercase tracking-widest text-white opacity-0 transition-opacity group-hover:opacity-100">
                    Shop now →
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
