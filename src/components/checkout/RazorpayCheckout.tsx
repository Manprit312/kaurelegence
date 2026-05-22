"use client";

import { useState } from "react";
import Script from "next/script";
import { Button } from "@/components/ui/Button";
import type { Address, CartItem } from "@/types";
import { useCartStore } from "@/store/cart";

declare global {
  interface Window {
    Razorpay: new (options: Record<string, unknown>) => {
      open: () => void;
    };
  }
}

interface RazorpayCheckoutProps {
  items: CartItem[];
  shippingAddress: Address;
  /** Return false to block payment (e.g. invalid address) */
  onBeforePay?: () => boolean;
  onSuccess: (orderId: string) => void;
}

export function RazorpayCheckout({
  items,
  shippingAddress,
  onBeforePay,
  onSuccess,
}: RazorpayCheckoutProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const clearCart = useCartStore((s) => s.clearCart);

  const handlePay = async () => {
    setError("");

    if (onBeforePay && !onBeforePay()) {
      return;
    }

    setLoading(true);

    try {
      const orderRes = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items, shippingAddress }),
      });
      const orderData = await orderRes.json();
      if (!orderRes.ok) throw new Error(orderData.error ?? "Order failed");

      const payRes = await fetch("/api/payments/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId: orderData.order._id }),
      });
      const payData = await payRes.json();
      if (!payRes.ok) throw new Error(payData.error ?? "Payment init failed");

      const key = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
      if (!key || !window.Razorpay) {
        throw new Error("Razorpay is not configured");
      }

      const options = {
        key,
        amount: payData.amount * 100,
        currency: payData.currency,
        name: "Kaurelegence",
        description: `Order ${payData.orderNumber}`,
        order_id: payData.razorpayOrderId,
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          const verifyRes = await fetch("/api/payments/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              ...response,
              orderId: orderData.order._id,
            }),
          });
          const verifyData = await verifyRes.json();
          if (verifyRes.ok) {
            clearCart();
            onSuccess(orderData.order._id);
          } else {
            setError(verifyData.error ?? "Payment verification failed");
          }
        },
        prefill: {
          name: shippingAddress.fullName,
          contact: shippingAddress.phone,
        },
        theme: { color: "#f9a8d4" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Checkout failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      {error ? (
        <p className="mb-4 text-sm text-red-600" role="alert">
          {error}
        </p>
      ) : null}
      <Button size="lg" className="w-full" loading={loading} onClick={handlePay}>
        Pay with Razorpay
      </Button>
    </>
  );
}
