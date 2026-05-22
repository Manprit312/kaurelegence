"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import type { InstagramItem } from "@/types/cms";
import { PeacockFeather } from "@/components/illustrations";

export function DynamicInstagram({
  heading,
  subheading,
  items,
}: {
  heading: string;
  subheading?: string;
  items: InstagramItem[];
}) {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-24 overflow-hidden lg:block">
        <div className="absolute left-2 top-1/2 -translate-y-1/2 opacity-20">
          <PeacockFeather />
        </div>
      </div>
      <div className="ornament-line mx-auto mb-0 max-w-xs" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader title={heading} subtitle={subheading} />

        <div className="mt-12 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-6">
          {items.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                delay: i * 0.06,
                duration: 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ scale: 1.03 }}
            >
              {item.href ? (
                <Link
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block aspect-square overflow-hidden rounded-2xl bg-[var(--background-deep)] ring-1 ring-[var(--border)]"
                >
                  <Image
                    src={item.imageUrl}
                    alt={item.alt}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    sizes="(max-width: 640px) 50vw, 16vw"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-[var(--foreground)]/0 transition-colors duration-300 group-hover:bg-[var(--foreground)]/40">
                    <ExternalLink className="h-5 w-5 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  </div>
                </Link>
              ) : (
                <div className="relative aspect-square overflow-hidden rounded-2xl bg-[var(--background-deep)] ring-1 ring-[var(--border)]">
                  <Image
                    src={item.imageUrl}
                    alt={item.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 50vw, 16vw"
                  />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
