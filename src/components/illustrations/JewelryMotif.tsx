"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { IllustrationProps } from "./shared";
import { illustrationClass } from "./shared";

export function JewelryMotif({ className }: IllustrationProps) {
  return (
    <motion.svg
      viewBox="0 0 320 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(illustrationClass(className, "opacity-50"), "h-auto w-full max-w-md")}
      aria-hidden
    >
      <path
        d="M0 40H120"
        stroke="var(--accent-gold-light)"
        strokeWidth="0.8"
        strokeDasharray="2 6"
      />
      <path
        d="M200 40H320"
        stroke="var(--accent-gold-light)"
        strokeWidth="0.8"
        strokeDasharray="2 6"
      />
      <motion.g
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 4, repeat: Infinity }}
        style={{ transformOrigin: "160px 40px" }}
      >
        <path
          d="M160 12L172 32H188L176 48L180 68L160 58L140 68L144 48L132 32H148L160 12Z"
          fill="var(--accent-gold)"
          fillOpacity="0.35"
          stroke="var(--accent-gold)"
          strokeWidth="0.8"
        />
        <circle cx="160" cy="40" r="6" fill="var(--accent)" fillOpacity="0.5" />
      </motion.g>
      <circle cx="120" cy="40" r="3" fill="var(--accent-gold)" opacity="0.6" />
      <circle cx="200" cy="40" r="3" fill="var(--accent-gold)" opacity="0.6" />
    </motion.svg>
  );
}
