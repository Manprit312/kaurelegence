"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import type { Category, FooterSettings } from "@/types/cms";
import { Newsletter } from "@/components/home/Newsletter";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { JewelryMotif } from "@/components/illustrations";
import { TEL_URL } from "@/lib/contact";

interface DynamicFooterProps {
  footer: FooterSettings;
  categories: Category[];
}

export function DynamicFooter({ footer, categories }: DynamicFooterProps) {
  const shopColumn = footer.columns?.[0];
  const helpColumn = footer.columns?.[1];

  return (
    <footer className="relative mt-auto overflow-hidden border-t border-[var(--border)] bg-[var(--foreground)] text-stone-300">
      <div
        className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-[var(--accent)]/20 blur-[120px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-[var(--accent-gold)]/15 blur-[100px]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-10 flex justify-center">
          <JewelryMotif />
        </div>
        <div className="grid gap-14 lg:grid-cols-[1.2fr_2fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="brand-name text-2xl tracking-[0.08em] text-white">
              {footer.brandName}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-stone-400">
              {footer.brandDescription}
            </p>
            {footer.socialLinks?.length ? (
              <div className="mt-8 flex flex-wrap gap-3">
                {footer.socialLinks.map((social) => (
                  <a
                    key={`${social.platform}-${social.href}`}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-stone-400 transition-all duration-300 hover:border-[var(--accent-gold)] hover:bg-white/5 hover:text-[var(--accent-gold-light)] hover:scale-105"
                    aria-label={social.label ?? social.platform}
                  >
                    <SocialIcon platform={social.platform} className="h-[18px] w-[18px]" />
                  </a>
                ))}
              </div>
            ) : null}
          </motion.div>

          <div className="grid gap-10 sm:grid-cols-3">
            <div>
              <h3 className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--accent-gold-light)]">
                {shopColumn?.title ?? "Shop"}
              </h3>
              <ul className="mt-5 space-y-3">
                {(shopColumn?.links?.length
                  ? shopColumn.links
                  : categories.map((c) => ({
                      label: c.name,
                      href: `/products?category=${c.slug}`,
                    }))
                ).map((link) => (
                  <li key={link.href + link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-stone-400 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            {helpColumn ? (
              <div>
                <h3 className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--accent-gold-light)]">
                  {helpColumn.title}
                </h3>
                <ul className="mt-5 space-y-3 text-sm text-stone-400">
                  {helpColumn.links.map((link) => (
                    <li key={link.href + link.label}>
                      <Link href={link.href} className="transition-colors hover:text-white">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            <div>
              <h3 className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--accent-gold-light)]">
                Visit
              </h3>
              <ul className="mt-5 space-y-3.5 text-sm text-stone-400">
                {footer.contact?.address ? (
                  <li className="flex gap-2.5">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-gold)]"
                      aria-hidden
                    />
                    <span>{footer.contact.address}</span>
                  </li>
                ) : null}
                {footer.contact?.email ? (
                  <li className="flex gap-2.5">
                    <Mail className="h-4 w-4 shrink-0 text-[var(--accent-gold)]" aria-hidden />
                    <a
                      href={`mailto:${footer.contact.email}`}
                      className="transition-colors hover:text-white"
                    >
                      {footer.contact.email}
                    </a>
                  </li>
                ) : null}
                {footer.contact?.phone ? (
                  <li className="flex gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-[var(--accent-gold)]" aria-hidden />
                    <a
                      href={
                        footer.contact.phone
                          ? `tel:${footer.contact.phone.replace(/[^\d+]/g, "")}`
                          : TEL_URL
                      }
                      className="transition-colors hover:text-white"
                    >
                      {footer.contact.phone}
                    </a>
                  </li>
                ) : null}
              </ul>
            </div>
          </div>
        </div>

        {footer.showNewsletter !== false ? (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-16 rounded-[2rem] border border-white/10 bg-white/5 px-6 py-10 backdrop-blur-md sm:px-10"
          >
            <Newsletter
              title={footer.newsletterTitle}
              subtitle={footer.newsletterSubtitle}
              variant="dark"
            />
          </motion.div>
        ) : null}
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-7 text-xs text-stone-500 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {footer.copyright}
          </p>
          {footer.paymentMethods?.length ? (
            <div className="flex flex-wrap justify-center gap-6 uppercase tracking-widest text-stone-500">
              {footer.paymentMethods.map((method) => (
                <span key={method}>{method}</span>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
