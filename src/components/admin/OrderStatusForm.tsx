"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { OrderStatus } from "@/types";

const statuses: OrderStatus[] = [
  "pending",
  "paid",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
];

export function OrderStatusForm({
  orderId,
  currentStatus,
}: {
  orderId: string;
  currentStatus: OrderStatus;
}) {
  const router = useRouter();
  const [status, setStatus] = useState(currentStatus);
  const [trackingNumber, setTrackingNumber] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    setLoading(true);
    const res = await fetch(`/api/orders/${orderId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        status,
        ...(trackingNumber ? { trackingNumber } : {}),
      }),
    });
    setLoading(false);
    if (res.ok) router.refresh();
    else alert("Failed to update order");
  };

  return (
    <div className="flex flex-wrap items-end gap-3">
      <div>
        <label htmlFor="order-status" className="text-xs uppercase tracking-wider text-stone-500">
          Status
        </label>
        <select
          id="order-status"
          value={status}
          onChange={(e) => setStatus(e.target.value as OrderStatus)}
          className="mt-1 block rounded-xl border border-stone-200 px-3 py-2 text-sm"
        >
          {statuses.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="tracking" className="text-xs uppercase tracking-wider text-stone-500">
          Tracking #
        </label>
        <input
          id="tracking"
          type="text"
          value={trackingNumber}
          onChange={(e) => setTrackingNumber(e.target.value)}
          placeholder="Optional"
          className="mt-1 block rounded-xl border border-stone-200 px-3 py-2 text-sm"
        />
      </div>
      <button
        type="button"
        onClick={handleSave}
        disabled={loading}
        className="rounded-full bg-stone-900 px-5 py-2 text-xs font-medium uppercase tracking-wider text-white hover:bg-[#b76e79] disabled:opacity-50"
      >
        {loading ? "Saving…" : "Update"}
      </button>
    </div>
  );
}
