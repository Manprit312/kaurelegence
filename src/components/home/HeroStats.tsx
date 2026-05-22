"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import type { HeroStat } from "@/types/cms";

function parseStatValue(value: string) {
  const match = value.trim().match(/^([\d.]+)(.*)$/);
  if (!match) {
    return { end: 0, suffix: value, decimals: 0, animatable: false };
  }
  const numStr = match[1];
  const end = parseFloat(numStr);
  const suffix = match[2] ?? "";
  const decimals = numStr.includes(".") ? (numStr.split(".")[1]?.length ?? 1) : 0;
  return { end, suffix, decimals, animatable: !Number.isNaN(end) };
}

function useCountUp(
  end: number,
  enabled: boolean,
  duration = 1800,
  decimals = 0,
  instant = false
) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!enabled) {
      setValue(0);
      return;
    }
    if (instant) {
      setValue(end);
      return;
    }

    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(end * eased);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [end, enabled, duration, decimals, instant]);

  if (decimals > 0) return value.toFixed(decimals);
  return String(Math.round(value));
}

function AnimatedStatValue({
  value,
  enabled,
  instant = false,
}: {
  value: string;
  enabled: boolean;
  instant?: boolean;
}) {
  const parsed = parseStatValue(value);
  const display = useCountUp(
    parsed.animatable ? parsed.end : 0,
    enabled && parsed.animatable,
    2000,
    parsed.decimals,
    instant
  );

  if (!parsed.animatable) {
    return (
      <motion.span
        initial={{ opacity: 0, scale: 0.92 }}
        animate={enabled ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.5 }}
        className="inline-block font-serif text-2xl text-[var(--foreground)] lg:text-3xl"
      >
        {value}
      </motion.span>
    );
  }

  return (
    <span className="inline-flex items-baseline font-serif text-xl text-[var(--foreground)] sm:text-2xl lg:text-3xl">
      <motion.span
        initial={{ opacity: 0, y: 8 }}
        animate={enabled ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.4 }}
      >
        {display}
      </motion.span>
      {parsed.suffix ? (
        <motion.span
          initial={{ opacity: 0, x: -4 }}
          animate={enabled ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.35, duration: 0.35 }}
          className="inline-block"
        >
          {parsed.suffix}
        </motion.span>
      ) : null}
    </span>
  );
}

export function HeroStats({ stats }: { stats: HeroStat[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reducedMotion = useReducedMotion();
  const active = inView && !reducedMotion;
  const showStats = inView;

  return (
    <div
      ref={ref}
      className="mt-14 grid grid-cols-3 gap-2 border-t border-[var(--border)] pt-8 sm:gap-6 lg:gap-10"
    >
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{
            delay: 0.2 + i * 0.15,
            duration: 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
          whileHover={{ y: -4 }}
          className="group relative min-w-0 text-center sm:text-left"
        >
          <motion.div
            className="pointer-events-none absolute inset-0 rounded-2xl bg-[var(--accent-soft)]/0 transition-colors duration-500 group-hover:bg-[var(--accent-soft)]/40"
            animate={
              active
                ? {
                    opacity: [0.4, 0.7, 0.4],
                  }
                : {}
            }
            transition={{
              delay: 0.8 + i * 0.2,
              duration: 3,
              repeat: active ? Infinity : 0,
              ease: "easeInOut",
            }}
          />
          <div className="relative">
            <AnimatedStatValue
              value={stat.value}
              enabled={showStats}
              instant={!!reducedMotion}
            />
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.45 + i * 0.12, duration: 0.4 }}
              className="mt-1.5 text-[9px] font-medium uppercase tracking-[0.12em] text-[var(--foreground-muted)] sm:text-[10px] sm:tracking-[0.2em]"
            >
              {stat.label}
            </motion.p>
            <motion.span
              className="mx-auto mt-2 block h-px w-0 bg-gradient-to-r from-[var(--accent)] to-[var(--accent-gold)] sm:mx-0"
              animate={inView ? { width: "2.5rem" } : {}}
              transition={{
                delay: 0.5 + i * 0.15,
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
