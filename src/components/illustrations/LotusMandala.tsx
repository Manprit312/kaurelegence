"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { IllustrationProps } from "./shared";
import { illustrationClass } from "./shared";

const PETALS = 8;

export function LotusMandala({ className }: IllustrationProps) {
  return (
    <motion.svg
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(illustrationClass(className, "opacity-25"), "h-auto w-56 sm:w-72")}
      aria-hidden
      animate={{ rotate: 360 }}
      transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
    >
      <circle
        cx="120"
        cy="120"
        r="88"
        stroke="var(--accent-gold-light)"
        strokeWidth="0.6"
        strokeDasharray="4 8"
        opacity="0.5"
      />
      <circle cx="120" cy="120" r="18" fill="var(--accent-soft)" />
      <circle cx="120" cy="120" r="8" fill="var(--accent)" opacity="0.35" />
      {Array.from({ length: PETALS }).map((_, i) => {
        const angle = (i * 360) / PETALS;
        return (
          <ellipse
            key={angle}
            cx="120"
            cy="48"
            rx="14"
            ry="36"
            fill="var(--accent-soft)"
            stroke="var(--accent-gold)"
            strokeWidth="0.6"
            transform={`rotate(${angle} 120 120)`}
            opacity={0.5 + (i % 2) * 0.15}
          />
        );
      })}
      {Array.from({ length: PETALS }).map((_, i) => {
        const angle = (i * 360) / PETALS + 22.5;
        return (
          <ellipse
            key={`inner-${angle}`}
            cx="120"
            cy="68"
            rx="8"
            ry="22"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="0.5"
            transform={`rotate(${angle} 120 120)`}
            opacity="0.35"
          />
        );
      })}
    </motion.svg>
  );
}
