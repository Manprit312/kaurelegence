"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Package } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import type { Order } from "@/types";
import { Spinner } from "@/components/ui/Spinner";

const statusColors: Record<string, string> = {
  pending: "bg-amber-50 text-amber-800",
  paid: "bg-emerald-50 text-emerald-800",
  processing: "bg-blue-50 text-blue-800",
  shipped: "bg-violet-50 text-violet-800",
  delivered: "bg-stone-100 text-stone-800",
  cancelled: "bg-red-50 text-red-800",
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/orders")
      .then((r) => {
        if (r.status === 401) {
          window.location.href = "/login?redirect=/orders";
          return null;
        }
        return r.json();
      })
      .then((d) => {
        if (d) setOrders(d.orders ?? []);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex items-center gap-2">
        <Package className="h-6 w-6 text-rose-400" aria-hidden />
        <h1 className="font-serif text-3xl text-stone-800">Track Orders</h1>
      </div>

      {orders.length === 0 ? (
        <p className="mt-10 text-stone-600">No orders yet.</p>
      ) : (
        <ul className="mt-8 space-y-4">
          {orders.map((order) => (
            <li key={order._id}>
              <Link
                href={`/orders/${order._id}`}
                className="block rounded-2xl border border-stone-200/80 bg-white/70 p-5 transition-shadow hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-medium text-stone-800">
                      {order.orderNumber}
                    </p>
                    <p className="mt-1 text-sm text-stone-600">
                      {new Date(order.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-[10px] font-medium uppercase tracking-wider ${statusColors[order.status] ?? ""}`}
                  >
                    {order.status}
                  </span>
                </div>
                <p className="mt-3 text-sm font-medium">
                  {formatPrice(order.total)}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
