"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { cn } from "@/lib/utils";

export function Newsletter({
  title = "Join the Kaurelegence circle",
  subtitle = "Early access to new drops, styling tips, and exclusive offers.",
  placeholder = "you@email.com",
  buttonLabel = "Subscribe",
  variant = "light",
}: {
  title?: string;
  subtitle?: string;
  placeholder?: string;
  buttonLabel?: string;
  variant?: "light" | "dark";
}) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const isDark = variant === "dark";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) setSubmitted(true);
  };

  return (
    <div className={cn("text-center sm:text-left", isDark && "text-white")}>
      <p
        className={cn(
          "text-[10px] font-semibold uppercase tracking-[0.32em]",
          isDark ? "text-[var(--accent-gold-light)]" : "text-[var(--accent-gold)]"
        )}
      >
        Stay in touch
      </p>
      <h2
        className={cn(
          "mt-2 font-serif text-2xl sm:text-3xl",
          isDark ? "text-white" : "text-[var(--foreground)]"
        )}
      >
        {title}
      </h2>
      <p
        className={cn(
          "mt-2 text-sm",
          isDark ? "text-stone-400" : "text-[var(--foreground-muted)]"
        )}
      >
        {subtitle}
      </p>

      {submitted ? (
        <p
          className={cn(
            "mt-6 text-sm",
            isDark ? "text-[var(--accent-gold-light)]" : "text-[var(--accent)]"
          )}
          role="status"
        >
          Thank you for subscribing!
        </p>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end"
        >
          <div className="flex-1">
            <Input
              type="email"
              label={isDark ? "Email address" : "Email"}
              placeholder={placeholder}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className={
                isDark
                  ? "border-white/20 bg-white/10 text-white placeholder:text-stone-500 focus:border-[var(--accent-gold)] focus:ring-[var(--accent)]/25"
                  : undefined
              }
            />
          </div>
          <Button
            type="submit"
            className={cn(
              "shrink-0 rounded-full",
              isDark ? "btn-luxury border-0" : ""
            )}
          >
            {buttonLabel}
          </Button>
        </form>
      )}
    </div>
  );
}
