"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle, Truck } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import type { Order, OrderStatus } from "@/types";
import { Spinner } from "@/components/ui/Spinner";

const steps: OrderStatus[] = [
  "paid",
  "processing",
  "shipped",
  "delivered",
];

interface OrderDetailClientProps {
  id: string;
  success?: string;
}

export function OrderDetailClient({ id, success }: OrderDetailClientProps) {
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/orders/${id}`)
      .then((r) => r.json())
      .then((d) => {
        setOrder(d.order ?? null);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Spinner />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="py-20 text-center">
        <p>Order not found.</p>
        <Link href="/orders" className="mt-4 text-rose-500 hover:underline">
          Back to orders
        </Link>
      </div>
    );
  }

  const currentStep = steps.indexOf(
    order.status === "pending" ? "paid" : (order.status as OrderStatus)
  );

  return (
    <>
      {success ? (
        <div className="mb-8 flex items-center gap-3 rounded-2xl bg-emerald-50 p-4 text-emerald-800">
          <CheckCircle className="h-5 w-5 shrink-0" aria-hidden />
          <p className="text-sm">Payment successful. Thank you for your order!</p>
        </div>
      ) : null}

      <h1 className="font-serif text-3xl text-stone-800">
        Order {order.orderNumber}
      </h1>
      <p className="mt-1 text-sm capitalize text-stone-600">
        Status: {order.status}
      </p>

      <section className="mt-10" aria-label="Order tracking">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-stone-800">
          Tracking
        </h2>
        <ol className="mt-6 space-y-4">
          {steps.map((step, i) => (
            <li
              key={step}
              className={`flex items-center gap-3 ${i <= currentStep ? "text-stone-800" : "text-stone-400"}`}
            >
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-full text-xs ${i <= currentStep ? "bg-rose-400 text-white" : "bg-stone-100"}`}
              >
                {i + 1}
              </span>
              <span className="text-sm capitalize">{step}</span>
            </li>
          ))}
        </ol>

        {order.trackingNumber ? (
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-stone-200/80 bg-white/70 p-4">
            <Truck className="h-5 w-5 shrink-0 text-rose-400" aria-hidden />
            <div>
              <p className="text-sm font-medium">Tracking ID</p>
              <p className="text-sm text-stone-600">{order.trackingNumber}</p>
              {order.trackingUrl ? (
                <a
                  href={order.trackingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 text-xs text-rose-500 hover:underline"
                >
                  Track shipment →
                </a>
              ) : null}
            </div>
          </div>
        ) : null}
      </section>

      <section className="mt-10 rounded-2xl border border-stone-200/80 bg-white/70 p-6">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-stone-800">
          Items
        </h2>
        <ul className="mt-4 divide-y divide-stone-100">
          {order.items.map((item, i) => (
            <li key={i} className="flex justify-between py-3 text-sm">
              <span>
                {item.name} × {item.quantity}
              </span>
              <span>{formatPrice(item.price * item.quantity)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 border-t border-stone-100 pt-4 text-right font-medium">
          Total: {formatPrice(order.total)}
        </p>
      </section>
    </>
  );
}
