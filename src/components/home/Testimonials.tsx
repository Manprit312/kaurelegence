"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const testimonials = [
  {
    quote:
      "The Banarasi saree exceeded every expectation — the drape, the zari, the packaging. Felt like unboxing couture.",
    name: "Priya Sharma",
    location: "Mumbai",
    image:
      "https://images.unsplash.com/photo-1594744803329-e58b31de8cd5?w=200&q=80",
  },
  {
    quote:
      "Kaurelegence has become my go-to for wedding season. Impeccable fits and fabrics that photograph beautifully.",
    name: "Ananya Reddy",
    location: "Hyderabad",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80",
  },
  {
    quote:
      "Quiet luxury done right — minimal branding, maximum craftsmanship. The lehenga choli was a dream.",
    name: "Meera Kapoor",
    location: "Delhi",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
  },
];

export function Testimonials() {
  return (
    <section className="bg-[#f5ebe0]/30 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Love letters"
          title="What Our Clients Say"
          subtitle="Trusted by brides, stylists & women who wear their heritage with pride."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((item, i) => (
            <motion.article
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="flex flex-col rounded-3xl border border-[#e8ddd4]/80 bg-white/80 p-8 shadow-sm backdrop-blur-sm"
            >
              <Quote
                className="h-8 w-8 text-[#c9a87c]/60"
                aria-hidden
              />
              <p className="mt-4 flex-1 font-serif text-lg leading-relaxed text-stone-700">
                &ldquo;{item.quote}&rdquo;
              </p>
              <div className="mt-8 flex items-center gap-4 border-t border-stone-100 pt-6">
                <div className="relative h-12 w-12 overflow-hidden rounded-full bg-stone-100">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
                <div>
                  <p className="text-sm font-medium text-stone-800">{item.name}</p>
                  <p className="text-xs text-stone-500">{item.location}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
