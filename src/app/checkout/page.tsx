"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/Input";
import { RazorpayCheckout } from "@/components/checkout/RazorpayCheckout";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/utils";
import type { Address } from "@/types";

export default function CheckoutPage() {
  const router = useRouter();
  const items = useCartStore((s) => s.items);
  const subtotal = useCartStore((s) => s.getTotal());
  const [user, setUser] = useState<{ name: string } | null>(null);
  const [address, setAddress] = useState<Address>({
    fullName: "",
    phone: "",
    line1: "",
    line2: "",
    city: "",
    state: "",
    pincode: "",
  });

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (!d.user) {
          router.push("/login?redirect=/checkout");
          return;
        }
        setUser(d.user);
        setAddress((a) => ({ ...a, fullName: d.user.name }));
      });
  }, [router]);

  if (!items.length) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <p className="text-stone-600">Your bag is empty.</p>
      </div>
    );
  }

  const isValid =
    address.fullName &&
    address.phone &&
    address.line1 &&
    address.city &&
    address.state &&
    address.pincode.length === 6;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-serif text-3xl text-stone-800">Checkout</h1>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-stone-800">
            Shipping Address
          </h2>
          <Input
            label="Full Name"
            value={address.fullName}
            onChange={(e) =>
              setAddress({ ...address, fullName: e.target.value })
            }
            required
          />
          <Input
            label="Phone"
            type="tel"
            value={address.phone}
            onChange={(e) => setAddress({ ...address, phone: e.target.value })}
            required
          />
          <Input
            label="Address Line 1"
            value={address.line1}
            onChange={(e) => setAddress({ ...address, line1: e.target.value })}
            required
          />
          <Input
            label="Address Line 2 (optional)"
            value={address.line2 ?? ""}
            onChange={(e) => setAddress({ ...address, line2: e.target.value })}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="City"
              value={address.city}
              onChange={(e) => setAddress({ ...address, city: e.target.value })}
              required
            />
            <Input
              label="State"
              value={address.state}
              onChange={(e) =>
                setAddress({ ...address, state: e.target.value })
              }
              required
            />
          </div>
          <Input
            label="Pincode"
            value={address.pincode}
            onChange={(e) =>
              setAddress({ ...address, pincode: e.target.value })
            }
            maxLength={6}
            required
          />
        </form>

        <div className="rounded-2xl border border-stone-200/80 bg-white/70 p-6">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-stone-800">
            Order Total
          </h2>
          <p className="mt-4 text-2xl font-medium">{formatPrice(subtotal + 99)}</p>
          <p className="mt-1 text-xs text-stone-500">
            Includes shipping · {items.length} item(s)
          </p>

          {user && isValid ? (
            <div className="mt-8">
              <RazorpayCheckout
                items={items}
                shippingAddress={address}
                onSuccess={(orderId) =>
                  router.push(`/orders/${orderId}?success=1`)
                }
              />
            </div>
          ) : (
            <p className="mt-6 text-sm text-stone-500">
              Complete all shipping fields to proceed.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
