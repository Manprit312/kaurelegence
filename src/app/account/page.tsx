"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import type { User } from "@/types";

export default function AccountPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (!d.user) {
          router.push("/login?redirect=/account");
          return;
        }
        setUser(d.user);
        setLoading(false);
      });
  }, [router]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  };

  if (loading) return null;

  return (
    <div className="mx-auto max-w-lg px-4 py-16 sm:px-6">
      <h1 className="font-serif text-3xl text-stone-800">
        Hello, {user?.name?.split(" ")[0]}
      </h1>
      <p className="mt-1 text-sm text-stone-600">{user?.email}</p>
      {user?.role === "admin" ? (
        <p className="mt-2 text-xs uppercase tracking-widest text-rose-500">
          Administrator
        </p>
      ) : null}

      <nav className="mt-10 space-y-3" aria-label="Account links">
        <Link
          href="/orders"
          className="block rounded-xl border border-stone-200/80 bg-white/70 px-4 py-3 text-sm hover:border-rose-300"
        >
          My Orders & Tracking
        </Link>
        <Link
          href="/wishlist"
          className="block rounded-xl border border-stone-200/80 bg-white/70 px-4 py-3 text-sm hover:border-rose-300"
        >
          Wishlist
        </Link>
        {user?.role === "admin" ? (
          <Link
            href="/admin"
            className="block rounded-xl border border-stone-200/80 bg-white/70 px-4 py-3 text-sm hover:border-rose-300"
          >
            Admin Dashboard
          </Link>
        ) : null}
      </nav>

      <Button variant="outline" className="mt-8" onClick={handleLogout}>
        Sign Out
      </Button>
    </div>
  );
}
