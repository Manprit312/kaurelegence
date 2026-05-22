"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import type { Testimonial } from "@/types/cms";
import { FloralCorner } from "@/components/illustrations";

export function DynamicTestimonials({
  heading,
  subheading,
  items,
}: {
  heading: string;
  subheading?: string;
  items: Testimonial[];
}) {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[var(--accent-soft)]/30" />
      <div className="pointer-events-none absolute bottom-0 left-0 hidden h-40 w-40 overflow-hidden sm:block">
        <FloralCorner className="rotate-180 opacity-25" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Love letters"
          title={heading}
          subtitle={subheading}
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map((item, i) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{
                delay: i * 0.12,
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6 }}
              className="card-lift flex flex-col rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface)]/90 p-8 shadow-[var(--shadow-soft)] backdrop-blur-sm"
            >
              <Quote
                className="h-8 w-8 text-[var(--accent-gold)]/50"
                aria-hidden
              />
              <p className="mt-5 flex-1 font-serif text-lg leading-relaxed text-[var(--foreground)]">
                &ldquo;{item.quote}&rdquo;
              </p>
              <div className="mt-8 flex items-center gap-4 border-t border-[var(--border)] pt-6">
                {item.imageUrl ? (
                  <div className="relative h-12 w-12 overflow-hidden rounded-full ring-2 ring-[var(--accent-soft)]">
                    <Image
                      src={item.imageUrl}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>
                ) : (
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent-soft)] font-serif text-lg text-[var(--accent)]">
                    {item.name.charAt(0)}
                  </div>
                )}
                <div>
                  <p className="text-sm font-medium text-[var(--foreground)]">
                    {item.name}
                  </p>
                  <p className="text-xs text-[var(--foreground-muted)]">
                    {item.location}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
