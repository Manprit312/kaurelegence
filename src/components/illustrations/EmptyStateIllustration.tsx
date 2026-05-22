"use client";

import { motion } from "framer-motion";
import { EmptyBoutique } from "./EmptyBoutique";
import { JewelryMotif } from "./JewelryMotif";

interface EmptyStateIllustrationProps {
  title: string;
  description: string;
  children?: React.ReactNode;
}

export function EmptyStateIllustration({
  title,
  description,
  children,
}: EmptyStateIllustrationProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto mt-12 max-w-md text-center"
    >
      <EmptyBoutique />
      <JewelryMotif className="mt-6" />
      <h2 className="mt-8 font-serif text-2xl text-[var(--foreground)]">
        {title}
      </h2>
      <p className="mt-2 text-sm text-[var(--foreground-muted)]">
        {description}
      </p>
      {children ? <div className="mt-8">{children}</div> : null}
    </motion.div>
  );
}
