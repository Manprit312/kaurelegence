import Link from "next/link";
import { getSalesAnalytics } from "@/lib/db/analytics";
import { getVisitorAnalytics } from "@/lib/db/visits";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminStats } from "@/components/admin/AdminStats";
import { SalesChart } from "@/components/admin/SalesChart";
import { VisitorChart } from "@/components/admin/VisitorChart";
import { VisitorStats } from "@/components/admin/VisitorStats";
import { SeedButton } from "@/components/admin/SeedButton";
import { formatPrice } from "@/lib/utils";

export default async function AdminDashboardPage() {
  const [analytics, visitors] = await Promise.all([
    getSalesAnalytics(),
    getVisitorAnalytics(),
  ]);

  return (
    <>
      <AdminPageHeader
        title="Sales analytics"
        description="Overview of revenue, orders, and store performance"
        action={<SeedButton />}
      />

      <AdminStats
        totalOrders={analytics.totalOrders}
        totalRevenue={analytics.totalRevenue}
        totalProducts={analytics.totalProducts}
        pendingOrders={analytics.pendingOrders}
      />

      <section className="mt-10">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-stone-800">
          Store traffic
        </h2>
        <p className="mt-1 text-sm text-stone-500">
          Unique visitors and page views on the public storefront (admin pages are
          not counted).
        </p>
        <div className="mt-4">
          <VisitorStats
            uniqueVisitors={visitors.uniqueVisitors}
            totalPageViews={visitors.totalPageViews}
            uniqueVisitorsToday={visitors.uniqueVisitorsToday}
            pageViewsToday={visitors.pageViewsToday}
          />
        </div>
      </section>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-stone-200 bg-white p-6">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-stone-800">
            Revenue (last 6 months)
          </h2>
          <div className="mt-6">
            <SalesChart data={analytics.revenueByMonth} />
          </div>
        </section>

        <section className="rounded-2xl border border-stone-200 bg-white p-6">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-stone-800">
            Quick stats
          </h2>
          <dl className="mt-6 space-y-4">
            <div className="flex justify-between border-b border-stone-100 pb-3">
              <dt className="text-sm text-stone-600">Paid orders</dt>
              <dd className="font-medium">{analytics.paidOrders}</dd>
            </div>
            <div className="flex justify-between border-b border-stone-100 pb-3">
              <dt className="text-sm text-stone-600">Avg. order value</dt>
              <dd className="font-medium">
                {formatPrice(Math.round(analytics.averageOrderValue))}
              </dd>
            </div>
            <div className="flex justify-between border-b border-stone-100 pb-3">
              <dt className="text-sm text-stone-600">Customers</dt>
              <dd className="font-medium">{analytics.totalCustomers}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-sm text-stone-600">Products</dt>
              <dd className="font-medium">{analytics.totalProducts}</dd>
            </div>
          </dl>
        </section>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-stone-200 bg-white p-6">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-stone-800">
            Traffic (last 7 days)
          </h2>
          <p className="mt-1 text-xs text-stone-500">
            {visitors.uniqueVisitorsLast7Days} unique visitors ·{" "}
            {visitors.pageViewsLast7Days} page views
          </p>
          <div className="mt-6">
            <VisitorChart data={visitors.visitsByDay} />
          </div>
        </section>

        <section className="rounded-2xl border border-stone-200 bg-white p-6">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-stone-800">
            Top pages
          </h2>
          {visitors.topPages.length === 0 ? (
            <p className="mt-6 text-sm text-stone-500">No page data yet.</p>
          ) : (
            <ol className="mt-6 space-y-3">
              {visitors.topPages.map((page, index) => (
                <li
                  key={page.path}
                  className="flex items-center justify-between gap-4 border-b border-stone-50 pb-3 last:border-0"
                >
                  <span className="min-w-0 truncate text-sm text-stone-700">
                    <span className="mr-2 font-medium text-stone-400">
                      {index + 1}.
                    </span>
                    {page.path}
                  </span>
                  <span className="shrink-0 text-sm font-medium text-stone-800">
                    {page.views}
                  </span>
                </li>
              ))}
            </ol>
          )}
        </section>
      </div>

      <section className="mt-8 rounded-2xl border border-stone-200 bg-white p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-stone-800">
            Recent orders
          </h2>
          <Link
            href="/admin/orders"
            className="text-xs font-medium text-[#b76e79] hover:underline"
          >
            View all →
          </Link>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[500px] text-left text-sm">
            <thead>
              <tr className="border-b text-xs uppercase tracking-wider text-stone-500">
                <th className="py-3 pr-4">Order</th>
                <th className="py-3 pr-4">Status</th>
                <th className="py-3">Total</th>
              </tr>
            </thead>
            <tbody>
              {analytics.recentOrders.map((order) => (
                <tr key={order._id} className="border-b border-stone-50">
                  <td className="py-3 pr-4">
                    <Link
                      href={`/admin/orders?id=${order._id}`}
                      className="font-medium hover:text-[#b76e79]"
                    >
                      {order.orderNumber}
                    </Link>
                  </td>
                  <td className="py-3 pr-4 capitalize">{order.status}</td>
                  <td className="py-3">{formatPrice(order.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
