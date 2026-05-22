"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { IllustrationProps } from "./shared";

export function EmptyBoutique({ className }: IllustrationProps) {
  return (
    <motion.svg
      viewBox="0 0 320 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("mx-auto h-auto w-56 sm:w-72", className)}
      role="img"
      aria-label="Decorative boutique illustration"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.path
        d="M60 40H260L240 240H80L60 40Z"
        stroke="var(--accent-gold)"
        strokeWidth="1.2"
        fill="var(--accent-soft)"
        fillOpacity="0.2"
        animate={{ opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <path d="M60 40L160 20L260 40" stroke="var(--accent)" strokeWidth="1" />
      <motion.g
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <path
          d="M120 80C115 120 118 180 125 220M200 80C205 120 202 180 195 220"
          stroke="var(--accent-gold-light)"
          strokeWidth="0.8"
          strokeLinecap="round"
        />
        <ellipse
          cx="160"
          cy="200"
          rx="48"
          ry="12"
          fill="var(--accent)"
          fillOpacity="0.15"
        />
        <path
          d="M130 90C150 110 170 150 168 210M190 90C170 110 150 150 152 210"
          stroke="var(--accent)"
          strokeWidth="1.2"
          fill="var(--accent-soft)"
          fillOpacity="0.3"
        />
        <circle cx="160" cy="75" r="18" stroke="var(--accent)" strokeWidth="1" fill="var(--surface)" />
      </motion.g>
      <motion.circle
        cx="100"
        cy="55"
        r="4"
        fill="var(--accent-gold)"
        animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
        transition={{ duration: 2.5, repeat: Infinity, delay: 0 }}
      />
      <motion.circle
        cx="220"
        cy="50"
        r="3"
        fill="var(--accent-gold)"
        animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
        transition={{ duration: 2.5, repeat: Infinity, delay: 0.8 }}
      />
      <motion.circle
        cx="250"
        cy="100"
        r="2.5"
        fill="var(--accent)"
        animate={{ opacity: [0.2, 0.8, 0.2] }}
        transition={{ duration: 3, repeat: Infinity, delay: 1.2 }}
      />
    </motion.svg>
  );
}
