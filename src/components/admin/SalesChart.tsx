"use client";

import { formatPrice } from "@/lib/utils";

interface SalesChartProps {
  data: { month: string; revenue: number; orders: number }[];
}

export function SalesChart({ data }: SalesChartProps) {
  if (!data.length) {
    return (
      <p className="py-12 text-center text-sm text-stone-500">
        No sales data yet
      </p>
    );
  }

  const max = Math.max(...data.map((d) => d.revenue), 1);

  return (
    <div className="flex h-48 items-end justify-between gap-2 sm:gap-4">
      {data.map((item) => {
        const height = Math.max((item.revenue / max) * 100, 4);
        return (
          <div
            key={item.month}
            className="flex flex-1 flex-col items-center gap-2"
          >
            <span className="text-[10px] font-medium text-stone-700">
              {formatPrice(item.revenue)}
            </span>
            <div
              className="w-full max-w-[48px] rounded-t-lg bg-gradient-to-t from-[#b76e79] to-[#f5d0c8] transition-all"
              style={{ height: `${height}%` }}
              title={`${item.orders} orders`}
            />
            <span className="text-[10px] uppercase tracking-wider text-stone-500">
              {item.month}
            </span>
          </div>
        );
      })}
    </div>
  );
}
