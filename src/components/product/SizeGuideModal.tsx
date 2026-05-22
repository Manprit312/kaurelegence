"use client";

import { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";
import { SizeGuideContent } from "@/components/product/SizeGuideContent";
import { getSizeGuideSectionForCategory } from "@/data/size-guide";

interface SizeGuideModalProps {
  open: boolean;
  onClose: () => void;
  category?: string;
}

export function SizeGuideModal({
  open,
  onClose,
  category,
}: SizeGuideModalProps) {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const highlight = category
    ? getSizeGuideSectionForCategory(category)?.id
    : undefined;

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[210] flex items-end justify-center sm:items-center sm:p-4"
      role="presentation"
    >
      <button
        type="button"
        className="absolute inset-0 bg-stone-900/50 backdrop-blur-[2px]"
        aria-label="Close size guide"
        onClick={onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative flex max-h-[min(90vh,720px)] w-full flex-col overflow-hidden rounded-t-2xl border border-[var(--border)] bg-[var(--cream)] shadow-[var(--shadow-elevated)] sm:max-w-2xl sm:rounded-2xl"
      >
        <div className="flex shrink-0 items-center justify-between border-b border-[var(--border)] px-5 py-4">
          <h2
            id={titleId}
            className="font-serif text-xl text-[var(--foreground)]"
          >
            Size guide
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-[var(--foreground-muted)] transition-colors hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
            aria-label="Close"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-5">
          <SizeGuideContent
            highlightCategory={category}
            compact
          />
          {highlight ? (
            <p className="mt-4 text-center text-[10px] uppercase tracking-[0.2em] text-[var(--accent-gold)]">
              Showing guide for this product category
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
