"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const LOGO_SRC = "/images/kaurs-elegence-logo-transparent.png";
const MIN_VISIBLE_MS = 1500;
const MAX_VISIBLE_MS = 3500;

type LoaderPhase = "hidden" | "visible" | "exit";

export function BrandPageLoader() {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");
  const [phase, setPhase] = useState<LoaderPhase>("hidden");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (isAdmin) {
      setPhase("hidden");
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      setPhase("hidden");
      return;
    }

    let alive = true;
    let finished = false;
    const timeouts: ReturnType<typeof setTimeout>[] = [];

    const schedule = (fn: () => void, ms: number) => {
      const id = setTimeout(() => {
        if (alive) fn();
      }, ms);
      timeouts.push(id);
    };

    setPhase("visible");
    setProgress(0);

    const started = Date.now();
    const progressTimer = setInterval(() => {
      if (!alive) return;
      const elapsed = Date.now() - started;
      setProgress(Math.min(94, (elapsed / MIN_VISIBLE_MS) * 94));
    }, 40);

    const finish = () => {
      if (!alive || finished) return;
      finished = true;
      clearInterval(progressTimer);
      setProgress(100);
      setPhase("exit");
      schedule(() => setPhase("hidden"), 700);
    };

    schedule(finish, MIN_VISIBLE_MS);
    schedule(finish, MAX_VISIBLE_MS);

    return () => {
      alive = false;
      clearInterval(progressTimer);
      for (const id of timeouts) clearTimeout(id);
      setPhase("hidden");
    };
  }, [isAdmin]);

  useEffect(() => {
    const lockScroll = phase === "visible" || phase === "exit";
    document.body.classList.toggle("brand-loader-open", lockScroll);
    return () => document.body.classList.remove("brand-loader-open");
  }, [phase]);

  if (phase === "hidden" || isAdmin) return null;

  return (
    <div
      className={cn(
        "brand-loader fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[var(--cream)]",
        phase === "visible" && "brand-loader--visible",
        phase === "exit" && "brand-loader--exit"
      )}
      role="status"
      aria-live="polite"
      aria-busy={phase === "visible"}
      aria-label="Loading Kaurelegence"
    >
      <div className="brand-loader__glow pointer-events-none absolute inset-0" aria-hidden />

      <div className="brand-loader__content relative flex flex-col items-center px-6">
        <div className="brand-loader__logo-wrap relative h-24 w-20 sm:h-28 sm:w-24">
          <Image
            src={LOGO_SRC}
            alt=""
            fill
            className="brand-loader__logo object-contain"
            sizes="112px"
            priority
          />
        </div>

        <p className="brand-loader__brand brand-name mt-6 text-center">
          <span className="block text-2xl text-[var(--foreground)] sm:text-3xl">
            Kaur&apos;s
          </span>
          <span className="brand-loader__accent mt-1 block text-xl sm:text-2xl">
            Elegence
          </span>
        </p>

        <p className="mt-5 text-[10px] font-medium uppercase tracking-[0.35em] text-[var(--foreground-muted)]">
          Curating elegance
        </p>
      </div>

      <div
        className="brand-loader__track absolute inset-x-0 bottom-0 h-[3px] bg-[var(--border)]"
        aria-hidden
      >
        <div
          className="brand-loader__bar h-full origin-left bg-gradient-to-r from-[var(--accent)] via-[var(--accent-gold)] to-[var(--accent)]"
          style={{ transform: `scaleX(${progress / 100})` }}
        />
      </div>
    </div>
  );
}
