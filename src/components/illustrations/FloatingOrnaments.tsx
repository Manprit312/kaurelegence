"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { FloralCorner } from "./FloralCorner";
import { PeacockFeather } from "./PeacockFeather";
import { LotusMandala } from "./LotusMandala";

/** Hero & section backdrop ornaments */
export function FloatingOrnaments({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
      aria-hidden
    >
      <motion.div
        className="absolute -left-4 top-24 hidden sm:block lg:left-8"
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      >
        <FloralCorner className="opacity-40" />
      </motion.div>

      <motion.div
        className="absolute right-4 top-32 hidden md:block lg:right-16"
        animate={{ y: [0, 12, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      >
        <PeacockFeather className="opacity-30" />
      </motion.div>

      <motion.div
        className="absolute bottom-20 right-0 hidden w-44 overflow-hidden lg:block"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      >
        <LotusMandala className="ml-auto w-36 opacity-20" />
      </motion.div>

      <motion.div
        className="absolute left-1/2 top-8 h-2 w-2 -translate-x-1/2 rounded-full bg-[var(--accent-gold)]"
        animate={{ opacity: [0.2, 0.8, 0.2], scale: [1, 1.4, 1] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
      <motion.div
        className="absolute right-[30%] top-[45%] h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
        animate={{ opacity: [0.15, 0.6, 0.15] }}
        transition={{ duration: 4, repeat: Infinity, delay: 1 }}
      />
    </div>
  );
}
