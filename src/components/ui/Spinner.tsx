import { cn } from "@/lib/utils";

export function Spinner({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "h-8 w-8 animate-spin rounded-full border-2 border-rose-200 border-t-rose-400",
        className
      )}
      role="status"
      aria-label="Loading"
    />
  );
}
