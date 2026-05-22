"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/Input";
import { RazorpayCheckout } from "@/components/checkout/RazorpayCheckout";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/utils";
import {
  getAddressFieldErrors,
  isAddressValid,
  type AddressFieldErrors,
} from "@/lib/validators";
import type { Address } from "@/types";

const ADDRESS_FIELDS: (keyof Address)[] = [
  "fullName",
  "phone",
  "line1",
  "line2",
  "city",
  "state",
  "pincode",
];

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
  const [errors, setErrors] = useState<AddressFieldErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Address, boolean>>>(
    {}
  );
  const [showAllErrors, setShowAllErrors] = useState(false);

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

  const validateAll = useCallback(() => {
    const next = getAddressFieldErrors(address);
    setErrors(next);
    return Object.keys(next).length === 0;
  }, [address]);

  const syncFieldError = useCallback(
    (field: keyof Address, data: Address) => {
      const next = getAddressFieldErrors(data);
      setErrors((prev) => {
        const copy = { ...prev };
        if (next[field]) copy[field] = next[field];
        else delete copy[field];
        return copy;
      });
    },
    []
  );

  const markTouched = (field: keyof Address) => {
    setTouched((t) => ({ ...t, [field]: true }));
    setAddress((current) => {
      syncFieldError(field, current);
      return current;
    });
  };

  const fieldError = (field: keyof Address): string | undefined => {
    if (!showAllErrors && !touched[field]) return undefined;
    return errors[field];
  };

  const handlePayAttempt = () => {
    setShowAllErrors(true);
    setTouched(
      Object.fromEntries(ADDRESS_FIELDS.map((f) => [f, true])) as Partial<
        Record<keyof Address, boolean>
      >
    );
    return validateAll();
  };

  const updateAddress = (field: keyof Address, value: string) => {
    setAddress((a) => {
      const next = { ...a, [field]: value };
      if (touched[field] || showAllErrors) {
        syncFieldError(field, next);
      }
      return next;
    });
  };

  if (!items.length) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <p className="text-stone-600">Your bag is empty.</p>
      </div>
    );
  }

  const formValid = isAddressValid(address);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-serif text-3xl text-stone-800">Checkout</h1>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <form
          className="space-y-4"
          noValidate
          onSubmit={(e) => e.preventDefault()}
          aria-label="Shipping address"
        >
          <h2 className="text-xs font-semibold uppercase tracking-widest text-stone-800">
            Shipping Address
          </h2>

          {showAllErrors && !formValid ? (
            <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
              Please fix the highlighted fields before paying.
            </p>
          ) : null}

          <Input
            label="Full Name"
            name="fullName"
            autoComplete="name"
            value={address.fullName}
            onChange={(e) => updateAddress("fullName", e.target.value)}
            onBlur={() => markTouched("fullName")}
            error={fieldError("fullName")}
            required
          />
          <Input
            label="Phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="10-digit mobile number"
            value={address.phone}
            onChange={(e) => updateAddress("phone", e.target.value)}
            onBlur={() => markTouched("phone")}
            error={fieldError("phone")}
            required
          />
          <Input
            label="Address Line 1"
            name="line1"
            autoComplete="address-line1"
            value={address.line1}
            onChange={(e) => updateAddress("line1", e.target.value)}
            onBlur={() => markTouched("line1")}
            error={fieldError("line1")}
            required
          />
          <Input
            label="Address Line 2 (optional)"
            name="line2"
            autoComplete="address-line2"
            value={address.line2 ?? ""}
            onChange={(e) => updateAddress("line2", e.target.value)}
            onBlur={() => markTouched("line2")}
            error={fieldError("line2")}
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="City"
              name="city"
              autoComplete="address-level2"
              value={address.city}
              onChange={(e) => updateAddress("city", e.target.value)}
              onBlur={() => markTouched("city")}
              error={fieldError("city")}
              required
            />
            <Input
              label="State"
              name="state"
              autoComplete="address-level1"
              value={address.state}
              onChange={(e) =>
                updateAddress("state", e.target.value)
              }
              onBlur={() => markTouched("state")}
              error={fieldError("state")}
              required
            />
          </div>
          <Input
            label="Pincode"
            name="pincode"
            inputMode="numeric"
            autoComplete="postal-code"
            value={address.pincode}
            onChange={(e) =>
              updateAddress(
                "pincode",
                e.target.value.replace(/\D/g, "").slice(0, 6)
              )
            }
            onBlur={() => markTouched("pincode")}
            error={fieldError("pincode")}
            maxLength={6}
            pattern="\d{6}"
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

          {user ? (
            <div className="mt-8">
              <RazorpayCheckout
                items={items}
                shippingAddress={address}
                onBeforePay={handlePayAttempt}
                onSuccess={(orderId) =>
                  router.push(`/orders/${orderId}?success=1`)
                }
              />
            </div>
          ) : (
            <p className="mt-6 text-sm text-stone-500">Loading your account…</p>
          )}
        </div>
      </div>
    </div>
  );
}
