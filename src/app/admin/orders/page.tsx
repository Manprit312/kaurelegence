import { listOrders } from "@/lib/db/orders";
import { getUserById } from "@/lib/db/users";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { OrderStatusForm } from "@/components/admin/OrderStatusForm";
import { formatPrice } from "@/lib/utils";

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const { id: highlightId } = await searchParams;
  const orders = await listOrders();

  const customerNames = new Map<string, string>();
  for (const order of orders) {
    if (!customerNames.has(order.userId)) {
      const user = await getUserById(order.userId);
      customerNames.set(order.userId, user?.name ?? "Customer");
    }
  }

  return (
    <>
      <AdminPageHeader
        title="Orders"
        description={`${orders.length} orders total`}
      />

      <div className="space-y-4">
        {orders.map((order) => (
          <article
            key={order._id}
            className={`rounded-2xl border bg-white p-5 sm:p-6 ${
              highlightId === order._id
                ? "border-[#b76e79] ring-2 ring-[#b76e79]/20"
                : "border-stone-200"
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-medium text-stone-900">{order.orderNumber}</p>
                <p className="mt-1 text-sm text-stone-600">
                  {customerNames.get(order.userId)} ·{" "}
                  {new Date(order.createdAt).toLocaleString("en-IN")}
                </p>
                <p className="mt-2 text-lg font-semibold">
                  {formatPrice(order.total)}
                </p>
              </div>
              <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium capitalize text-stone-700">
                {order.status}
              </span>
            </div>

            <ul className="mt-4 divide-y divide-stone-100 text-sm">
              {order.items.map((item, i) => (
                <li key={i} className="flex justify-between py-2">
                  <span>
                    {item.name} × {item.quantity}
                  </span>
                  <span>{formatPrice(item.price * item.quantity)}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 border-t border-stone-100 pt-4">
              <OrderStatusForm orderId={order._id} currentStatus={order.status} />
            </div>
            {order.trackingNumber ? (
              <p className="mt-2 text-xs text-stone-500">
                Tracking: {order.trackingNumber}
              </p>
            ) : null}
          </article>
        ))}
        {orders.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-stone-200 bg-white p-12 text-center text-sm text-stone-500">
            No orders yet
          </p>
        ) : null}
      </div>
    </>
  );
}
