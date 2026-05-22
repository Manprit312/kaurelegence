"use client";

import { motion } from "framer-motion";
import { SocialIcon } from "@/components/ui/SocialIcon";
import {
  WHATSAPP_URL_WITH_MESSAGE,
  WHATSAPP_DISPLAY,
} from "@/lib/contact";

export function WhatsAppFab() {
  return (
    <motion.a
      href={WHATSAPP_URL_WITH_MESSAGE}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.8, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1, type: "spring", stiffness: 260, damping: 18 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-6 right-4 z-40 flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-white shadow-[0_8px_28px_-4px_rgba(37,211,102,0.55)] ring-2 ring-white/90 sm:bottom-8 sm:right-6"
      aria-label={`Chat on WhatsApp — ${WHATSAPP_DISPLAY}`}
    >
      <SocialIcon platform="whatsapp" className="h-5 w-5 shrink-0 text-white" />
      <span className="hidden text-xs font-semibold uppercase tracking-[0.12em] sm:inline">
        WhatsApp
      </span>
    </motion.a>
  );
}
