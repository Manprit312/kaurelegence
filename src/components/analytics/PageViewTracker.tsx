"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const VISITOR_STORAGE_KEY = "kaurelegence_vid";

function getOrCreateVisitorId(): string {
  try {
    const existing = localStorage.getItem(VISITOR_STORAGE_KEY);
    if (existing) return existing;

    const id =
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : `v-${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;

    localStorage.setItem(VISITOR_STORAGE_KEY, id);
    return id;
  } catch {
    return `v-${Date.now()}`;
  }
}

export function PageViewTracker() {
  const pathname = usePathname();
  const lastTracked = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin")) return;

    const trackKey = `${pathname}`;
    if (lastTracked.current === trackKey) return;
    lastTracked.current = trackKey;

    const visitorId = getOrCreateVisitorId();

    fetch("/api/analytics/visit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ visitorId, path: pathname }),
      keepalive: true,
    }).catch(() => {
      /* non-blocking analytics */
    });
  }, [pathname]);

  return null;
}
