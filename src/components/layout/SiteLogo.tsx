"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { HeaderSettings } from "@/types/cms";
import { cn } from "@/lib/utils";

const DEFAULT_LOGO_SRC = "/images/kaurs-elegence-logo-transparent.png";

interface SiteLogoProps {
  header: Pick<
    HeaderSettings,
    "logoImageUrl" | "logoImageAlt" | "logoText" | "logoAccent"
  >;
  className?: string;
  /** Compact sizing for mobile drawer */
  size?: "default" | "sm";
}

const iconSizes = {
  sm: { box: "h-11 w-10", sizes: "44px" },
  default: { box: "h-14 w-12 sm:h-16 sm:w-14", sizes: "(max-width: 640px) 56px, 64px" },
} as const;

export function SiteLogo({ header, className, size = "default" }: SiteLogoProps) {
  const src = header.logoImageUrl?.trim() || DEFAULT_LOGO_SRC;
  const alt =
    header.logoImageAlt?.trim() ||
    `${header.logoText} ${header.logoAccent}`.trim() ||
    "Kaur's Elegence";
  const compact = size === "sm";
  const icon = compact ? iconSizes.sm : iconSizes.default;

  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex shrink-0 items-center gap-1.5 transition-opacity hover:opacity-90 sm:gap-2",
        className
      )}
      aria-label={`${header.logoText} ${header.logoAccent} — Home`}
    >
      <motion.span
        className={cn("relative shrink-0 bg-transparent", icon.box)}
        whileHover={{ scale: 1.03 }}
        transition={{ type: "spring", stiffness: 400, damping: 22 }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          className="object-contain object-left"
          sizes={icon.sizes}
          priority
        />
      </motion.span>

      <span
        className={cn(
          "brand-name flex min-w-0 flex-col leading-tight tracking-wide",
          compact ? "gap-0" : "gap-0.5"
        )}
      >
        <span
          className={cn(
            "text-[var(--foreground)]",
            compact ? "text-lg" : "text-xl sm:text-2xl"
          )}
        >
          {header.logoText}
        </span>
        <span
          className={cn(
            "bg-gradient-to-r from-[var(--accent)] via-[var(--accent-gold)] to-[var(--accent)] bg-[length:200%_auto] bg-clip-text text-transparent",
            compact ? "text-base" : "text-lg sm:text-xl"
          )}
        >
          {header.logoAccent}
        </span>
      </span>
    </Link>
  );
}
