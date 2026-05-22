import { cn } from "@/lib/utils";

export interface IllustrationProps {
  className?: string;
  /** Decorative only — hidden from assistive tech by default */
  "aria-hidden"?: boolean;
}

export function illustrationClass(
  className?: string,
  opacity = "opacity-[0.35]"
) {
  return cn("pointer-events-none select-none", opacity, className);
}
