"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";

const gallery = [
  {
    src: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80",
    alt: "Saree styling flat lay",
  },
  {
    src: "https://images.unsplash.com/photo-1606800052052-a08af8348e18?w=600&q=80",
    alt: "Bridal lehenga detail",
  },
  {
    src: "https://images.unsplash.com/photo-1595777457583-95e059d58199?w=600&q=80",
    alt: "Ethnic suit editorial",
  },
  {
    src: "https://images.unsplash.com/photo-1583292650898-7d22cd27cc6b?w=600&q=80",
    alt: "Festive blush ensemble",
  },
  {
    src: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=600&q=80",
    alt: "Chikankari kurti",
  },
  {
    src: "https://images.unsplash.com/photo-1617627143750-d86bc21e3367?w=600&q=80",
    alt: "Sharara set",
  },
];

export function InstagramGallery() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="@kaurelegence"
          title="On Instagram"
          subtitle="Daily inspiration, behind-the-scenes & styling reels from our studio."
          href="https://instagram.com"
          linkLabel="Follow us"
        />

        <div className="mt-10 grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3 lg:grid-cols-6">
          {gallery.map((item, i) => (
            <motion.div
              key={item.src}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              className={i === 0 || i === 5 ? "md:col-span-1" : ""}
            >
              <Link
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-square overflow-hidden rounded-2xl bg-stone-100 sm:rounded-3xl"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, 16vw"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-stone-900/0 transition-colors group-hover:bg-stone-900/40">
                  <svg
                    className="h-6 w-6 text-white opacity-0 transition-opacity group-hover:opacity-100"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 text-center text-xs uppercase tracking-[0.25em] text-stone-500"
        >
          Tag us <span className="text-[#b76e79]">#Kaurelegence</span> for a feature
        </motion.p>
      </div>
    </section>
  );
}
