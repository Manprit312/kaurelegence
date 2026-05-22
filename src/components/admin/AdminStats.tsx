import { formatPrice } from "@/lib/utils";

interface AdminStatsProps {
  totalOrders: number;
  totalRevenue: number;
  totalProducts: number;
  pendingOrders: number;
}

export function AdminStats({
  totalOrders,
  totalRevenue,
  totalProducts,
  pendingOrders,
}: AdminStatsProps) {
  const stats = [
    { label: "Total Orders", value: totalOrders },
    { label: "Revenue", value: formatPrice(totalRevenue) },
    { label: "Products", value: totalProducts },
    { label: "Pending", value: pendingOrders },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-2xl border border-stone-200/80 bg-white/70 p-6"
        >
          <p className="text-xs uppercase tracking-widest text-stone-500">
            {stat.label}
          </p>
          <p className="mt-2 font-serif text-2xl text-stone-800">
            {stat.value}
          </p>
        </div>
      ))}
    </div>
  );
}
