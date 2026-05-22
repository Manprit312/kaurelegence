"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

/** Slim top progress bar on client-side route changes (AJIO-style navigation feedback). */
export function RouteProgressLoader() {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");
  const [active, setActive] = useState(false);
  const isFirstPathRef = useRef(true);
  const pathnameRef = useRef(pathname);

  useEffect(() => {
    if (isAdmin) {
      setActive(false);
      return;
    }

    if (isFirstPathRef.current) {
      isFirstPathRef.current = false;
      pathnameRef.current = pathname;
      return;
    }

    if (pathnameRef.current === pathname) return;
    pathnameRef.current = pathname;

    let alive = true;
    setActive(true);

    const hide = setTimeout(() => {
      if (alive) setActive(false);
    }, 650);

    return () => {
      alive = false;
      clearTimeout(hide);
      setActive(false);
    };
  }, [pathname, isAdmin]);

  if (isAdmin) return null;

  return (
    <div
      className={cn(
        "pointer-events-none fixed inset-x-0 top-0 z-[199] h-[3px] overflow-hidden transition-opacity duration-200",
        active ? "opacity-100" : "opacity-0"
      )}
      aria-hidden
    >
      {active ? (
        <div className="route-progress-bar route-progress-bar--run h-full w-[38%] bg-gradient-to-r from-transparent via-[var(--accent)] to-[var(--accent-gold)]" />
      ) : null}
    </div>
  );
}
