import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  MEASURING_TIPS,
  SIZE_GUIDE_SECTIONS,
  type SizeGuideSection,
} from "@/data/size-guide";

interface SizeGuideContentProps {
  highlightCategory?: string;
  compact?: boolean;
}

function SizeTable({ section }: { section: SizeGuideSection }) {
  const hasBodyCols = section.rows.some(
    (r) => r.bust || r.waist || r.hip
  );

  return (
    <div className="overflow-x-auto rounded-xl border border-[var(--border)]">
      <table className="w-full min-w-[320px] text-left text-sm">
        <thead>
          <tr className="border-b border-[var(--border)] bg-[var(--cream)] text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--foreground-muted)]">
            <th className="px-4 py-3">Size</th>
            {hasBodyCols ? (
              <>
                <th className="px-4 py-3">Bust</th>
                <th className="px-4 py-3">Waist</th>
                <th className="px-4 py-3">Hip</th>
              </>
            ) : null}
            <th className="px-4 py-3">Length</th>
            <th className="px-4 py-3">Notes</th>
          </tr>
        </thead>
        <tbody>
          {section.rows.map((row) => (
            <tr
              key={`${section.id}-${row.size}`}
              className="border-b border-[var(--border)]/60 last:border-0"
            >
              <td className="px-4 py-3 font-medium text-[var(--foreground)]">
                {row.size}
              </td>
              {hasBodyCols ? (
                <>
                  <td className="px-4 py-3 text-[var(--foreground-muted)]">
                    {row.bust ?? "—"}
                  </td>
                  <td className="px-4 py-3 text-[var(--foreground-muted)]">
                    {row.waist ?? "—"}
                  </td>
                  <td className="px-4 py-3 text-[var(--foreground-muted)]">
                    {row.hip ?? "—"}
                  </td>
                </>
              ) : null}
              <td className="px-4 py-3 text-[var(--foreground-muted)]">
                {row.length ?? "—"}
              </td>
              <td className="px-4 py-3 text-xs text-[var(--foreground-muted)]">
                {row.notes ?? "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function SizeGuideContent({
  highlightCategory,
  compact = false,
}: SizeGuideContentProps) {
  return (
    <div className={cn("space-y-10", compact && "space-y-8")}>
      {!compact ? (
        <p className="text-sm leading-relaxed text-[var(--foreground-muted)]">
          All measurements are in inches. Compare your body measurements to the
          chart below. For personalised fit advice,{" "}
          <Link
            href="/products"
            className="font-medium text-[var(--accent)] underline-offset-2 hover:underline"
          >
            contact us on WhatsApp
          </Link>{" "}
          before ordering.
        </p>
      ) : null}

      {SIZE_GUIDE_SECTIONS.map((section) => {
        const highlighted =
          highlightCategory &&
          section.categories.includes(highlightCategory);

        return (
          <section
            key={section.id}
            id={section.id}
            className={cn(
              "scroll-mt-24 rounded-2xl border p-5 sm:p-6",
              highlighted
                ? "border-[var(--accent)]/30 bg-[var(--accent-soft)]/30"
                : "border-[var(--border)] bg-[var(--surface)]/80"
            )}
          >
            <h3 className="font-serif text-xl text-[var(--foreground)]">
              {section.title}
            </h3>
            <p className="mt-1 text-xs text-[var(--foreground-muted)]">
              {section.subtitle}
            </p>
            <div className="mt-4">
              <SizeTable section={section} />
            </div>
            <p className="mt-4 text-xs leading-relaxed text-[var(--foreground-muted)]">
              {section.fitNote}
            </p>
          </section>
        );
      })}

      <section className="rounded-2xl border border-[var(--border)] bg-[var(--cream)]/80 p-5 sm:p-6">
        <h3 className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--accent-gold)]">
          How to measure
        </h3>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {MEASURING_TIPS.map((tip) => (
            <li key={tip.title}>
              <p className="text-sm font-medium text-[var(--foreground)]">
                {tip.title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--foreground-muted)]">
                {tip.body}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
