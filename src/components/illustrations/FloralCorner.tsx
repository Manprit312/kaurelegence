"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { IllustrationProps } from "./shared";
import { illustrationClass } from "./shared";

export function FloralCorner({ className }: IllustrationProps) {
  return (
    <motion.svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(illustrationClass(className), "h-auto w-40 sm:w-52")}
      aria-hidden
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.g
        animate={{ rotate: [0, 2, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <path
          d="M8 180C40 140 60 100 90 70C110 50 130 35 160 20"
          stroke="var(--accent-gold)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M20 190C55 155 75 120 100 95C120 75 145 55 175 35"
          stroke="var(--accent)"
          strokeWidth="0.8"
          strokeLinecap="round"
          opacity="0.6"
        />
        <ellipse cx="165" cy="28" rx="12" ry="8" fill="var(--accent-soft)" />
        <ellipse cx="165" cy="28" rx="6" ry="4" fill="var(--accent)" opacity="0.5" />
        <circle cx="95" cy="68" r="5" fill="var(--accent-gold)" opacity="0.7" />
        <circle cx="130" cy="48" r="3.5" fill="var(--accent)" opacity="0.4" />
        <path
          d="M155 22C158 30 162 38 168 42M160 18C168 20 176 24 180 32"
          stroke="var(--accent-gold-light)"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        <path
          d="M85 75C78 82 72 92 70 102M92 72C100 78 108 88 112 98"
          stroke="var(--accent-gold)"
          strokeWidth="0.7"
          strokeLinecap="round"
          opacity="0.5"
        />
      </motion.g>
    </motion.svg>
  );
}
