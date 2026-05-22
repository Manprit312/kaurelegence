"use client";

interface VisitorChartProps {
  data: { date: string; pageViews: number; uniqueVisitors: number }[];
}

export function VisitorChart({ data }: VisitorChartProps) {
  if (!data.length) {
    return (
      <p className="py-8 text-center text-sm text-stone-500">
        No visit data yet. Traffic will appear after customers browse the storefront.
      </p>
    );
  }

  const maxViews = Math.max(...data.map((d) => d.pageViews), 1);

  return (
    <div className="flex h-48 items-end justify-between gap-2">
      {data.map((point) => {
        const height = Math.max((point.pageViews / maxViews) * 100, 4);
        return (
          <div
            key={point.date}
            className="flex flex-1 flex-col items-center gap-2"
          >
            <div className="flex w-full flex-1 flex-col justify-end">
              <div
                className="mx-auto w-full max-w-[2.5rem] rounded-t-lg bg-gradient-to-t from-[var(--accent)]/80 to-[var(--accent-gold)]/70 transition-all"
                style={{ height: `${height}%` }}
                title={`${point.pageViews} views · ${point.uniqueVisitors} visitors`}
              />
            </div>
            <span className="text-[10px] uppercase tracking-wider text-stone-500">
              {point.date}
            </span>
            <span className="text-[10px] font-medium text-stone-700">
              {point.pageViews}
            </span>
          </div>
        );
      })}
    </div>
  );
}
