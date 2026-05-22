import Link from "next/link";
import { getSalesAnalytics } from "@/lib/db/analytics";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminStats } from "@/components/admin/AdminStats";
import { SalesChart } from "@/components/admin/SalesChart";
import { SeedButton } from "@/components/admin/SeedButton";
import { formatPrice } from "@/lib/utils";

export default async function AdminDashboardPage() {
  const analytics = await getSalesAnalytics();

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
