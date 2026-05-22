interface VisitorStatsProps {
  uniqueVisitors: number;
  totalPageViews: number;
  uniqueVisitorsToday: number;
  pageViewsToday: number;
}

export function VisitorStats({
  uniqueVisitors,
  totalPageViews,
  uniqueVisitorsToday,
  pageViewsToday,
}: VisitorStatsProps) {
  const stats = [
    { label: "Unique visitors", value: uniqueVisitors.toLocaleString("en-IN") },
    { label: "Page views", value: totalPageViews.toLocaleString("en-IN") },
    {
      label: "Visitors today",
      value: uniqueVisitorsToday.toLocaleString("en-IN"),
    },
    {
      label: "Views today",
      value: pageViewsToday.toLocaleString("en-IN"),
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-2xl border border-stone-200/80 bg-gradient-to-br from-[var(--cream)] to-white p-6"
        >
          <p className="text-xs uppercase tracking-widest text-stone-500">
            {stat.label}
          </p>
          <p className="mt-2 font-serif text-2xl text-stone-800">{stat.value}</p>
        </div>
      ))}
    </div>
  );
}
