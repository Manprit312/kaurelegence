"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { IllustrationProps } from "./shared";
import { illustrationClass } from "./shared";

export function PeacockFeather({ className }: IllustrationProps) {
  return (
    <motion.svg
      viewBox="0 0 120 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(illustrationClass(className), "h-auto w-16 sm:w-20")}
      aria-hidden
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
    >
      <motion.g
        animate={{ rotate: [-2, 2, -2] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "60px 240px" }}
      >
        <path
          d="M60 260C58 200 55 140 60 80C62 50 58 30 60 12"
          stroke="var(--accent-gold)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M60 80C40 95 25 120 20 150C18 170 28 190 48 200C68 210 88 200 100 175C108 155 95 120 60 80Z"
          fill="var(--accent-soft)"
          stroke="var(--accent)"
          strokeWidth="1"
        />
        <circle cx="60" cy="130" r="22" fill="var(--accent)" fillOpacity="0.2" />
        <circle cx="60" cy="130" r="12" fill="var(--accent-gold)" fillOpacity="0.45" />
        <circle cx="60" cy="130" r="5" fill="var(--accent)" />
        <path
          d="M35 110C45 100 55 95 60 80M85 110C75 100 65 95 60 80"
          stroke="var(--accent-gold-light)"
          strokeWidth="0.7"
          strokeLinecap="round"
          opacity="0.6"
        />
        <path
          d="M48 165C52 175 58 182 68 185M72 165C68 175 62 182 52 185"
          stroke="var(--accent-gold)"
          strokeWidth="0.6"
          opacity="0.4"
        />
      </motion.g>
    </motion.svg>
  );
}
