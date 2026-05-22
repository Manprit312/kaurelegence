"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { IllustrationProps } from "./shared";
import { illustrationClass } from "./shared";

export function SareeDrape({ className }: IllustrationProps) {
  return (
    <motion.svg
      viewBox="0 0 280 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(illustrationClass(className), "h-auto w-48 sm:w-64")}
      aria-hidden
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.path
        d="M140 28C118 28 100 42 96 62C92 82 98 98 110 108L108 118C96 112 78 108 62 118C46 128 38 152 42 178C46 204 62 228 88 242L82 320C80 338 94 352 112 352H168C186 352 200 338 198 320L192 242C218 228 234 204 238 178C242 152 234 128 218 118C202 108 184 112 172 118L170 108C182 98 188 82 184 62C180 42 162 28 140 28Z"
        stroke="var(--accent)"
        strokeWidth="1.4"
        fill="var(--accent-soft)"
        fillOpacity="0.25"
        animate={{ d: [
          "M140 28C118 28 100 42 96 62C92 82 98 98 110 108L108 118C96 112 78 108 62 118C46 128 38 152 42 178C46 204 62 228 88 242L82 320C80 338 94 352 112 352H168C186 352 200 338 198 320L192 242C218 228 234 204 238 178C242 152 234 128 218 118C202 108 184 112 172 118L170 108C182 98 188 82 184 62C180 42 162 28 140 28Z",
          "M140 28C118 28 100 42 96 62C92 82 98 98 110 108L106 120C94 114 76 110 60 120C44 130 36 154 40 180C44 206 60 230 86 244L80 322C78 340 92 354 110 354H170C188 354 202 340 200 322L194 244C220 230 236 206 240 180C244 154 236 130 220 120C204 110 186 114 174 120L170 108C182 98 188 82 184 62C180 42 162 28 140 28Z",
          "M140 28C118 28 100 42 96 62C92 82 98 98 110 108L108 118C96 112 78 108 62 118C46 128 38 152 42 178C46 204 62 228 88 242L82 320C80 338 94 352 112 352H168C186 352 200 338 198 320L192 242C218 228 234 204 238 178C242 152 234 128 218 118C202 108 184 112 172 118L170 108C182 98 188 82 184 62C180 42 162 28 140 28Z",
        ] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <path
        d="M110 108C130 140 150 200 148 280M170 108C155 160 145 220 152 300"
        stroke="var(--accent-gold)"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M88 242C120 255 160 255 192 242"
        stroke="var(--accent-gold-light)"
        strokeWidth="0.8"
        strokeLinecap="round"
      />
      <circle cx="140" cy="52" r="22" stroke="var(--accent)" strokeWidth="1" fill="var(--surface)" fillOpacity="0.6" />
      <path
        d="M128 48C132 42 140 40 148 42C152 48 150 56 140 58C130 56 126 52 128 48Z"
        fill="var(--foreground)"
        fillOpacity="0.15"
      />
      <motion.path
        d="M200 130C220 150 235 190 228 250"
        stroke="var(--accent)"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
        opacity="0.5"
        animate={{ pathLength: [0.6, 1, 0.6] }}
        transition={{ duration: 5, repeat: Infinity }}
      />
    </motion.svg>
  );
}
