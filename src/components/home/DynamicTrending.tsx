"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import type { Category } from "@/types/cms";
import { LotusMandala } from "@/components/illustrations";

interface DynamicTrendingProps {
  heading: string;
  subheading?: string;
  categories: Category[];
}

export function DynamicTrending({
  heading,
  subheading,
  categories,
}: DynamicTrendingProps) {
  const items = categories.filter((c) => c.isActive).slice(0, 4);

  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[var(--surface)]/40" />
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-48 overflow-hidden lg:block">
        <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-25">
          <LotusMandala className="w-40" />
        </div>
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Curated for you"
          title={heading}
          subtitle={subheading}
          href="/products"
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{
                delay: i * 0.1,
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -8 }}
            >
              <Link
                href={`/products?category=${item.slug}`}
                className="group relative block aspect-[3/4] overflow-hidden rounded-[1.75rem] bg-[var(--background-deep)] shadow-[var(--shadow-soft)] ring-1 ring-[var(--border)]"
              >
                {item.imageUrl ? (
                  <Image
                    src={item.imageUrl}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                    sizes="(max-width: 640px) 50vw, 25vw"
                  />
                ) : (
                  <div className="absolute inset-0 bg-[var(--background-deep)]" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--foreground)]/75 via-[var(--foreground)]/15 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[var(--foreground)] opacity-0 shadow-md backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                  <ArrowUpRight className="h-4 w-4" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  {item.description ? (
                    <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-white/75">
                      {item.description}
                    </p>
                  ) : null}
                  <h3 className="mt-2 font-serif text-2xl text-white">
                    {item.name}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-gold-light)] opacity-0 transition-all duration-300 group-hover:opacity-100">
                    Explore
                    <ArrowUpRight className="h-3 w-3" />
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
