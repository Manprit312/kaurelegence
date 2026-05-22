"use client";

import { useMemo } from "react";
import { SocialIcon } from "@/components/ui/SocialIcon";
import {
  buildProductInquiryUrl,
  WHATSAPP_URL,
  type ProductInquiry,
} from "@/lib/contact";
import { cn } from "@/lib/utils";

interface WhatsAppProductInquiryProps extends ProductInquiry {
  variant?: "detail" | "card";
  className?: string;
}

export function WhatsAppProductInquiry({
  name,
  slug,
  price,
  size,
  color,
  variant = "detail",
  className,
}: WhatsAppProductInquiryProps) {
  const href = useMemo(() => {
    if (typeof window === "undefined") {
      return WHATSAPP_URL;
    }
    return buildProductInquiryUrl(
      { name, slug, price, size, color },
      window.location.origin
    );
  }, [name, slug, price, size, color]);

  if (variant === "card") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
        className={cn(
          "inline-flex min-h-[36px] w-full max-w-full items-center justify-center gap-1 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 px-2 py-2 text-[10px] font-semibold text-[#128C7E] transition-colors hover:border-[#25D366] hover:bg-[#25D366] hover:text-white sm:min-h-[40px] sm:gap-1.5 sm:text-xs",
          className
        )}
        aria-label={`Inquire about ${name} on WhatsApp`}
      >
        <SocialIcon platform="whatsapp" className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
        <span className="truncate">WhatsApp</span>
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "flex w-full min-h-[48px] items-center justify-center gap-2.5 rounded-full border-2 border-[#25D366] bg-[#25D366]/10 px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-[#128C7E] transition-all hover:bg-[#25D366] hover:text-white",
        className
      )}
      aria-label={`Inquire about ${name} on WhatsApp`}
    >
      <SocialIcon platform="whatsapp" className="h-5 w-5 shrink-0" />
      Inquire on WhatsApp
    </a>
  );
}
