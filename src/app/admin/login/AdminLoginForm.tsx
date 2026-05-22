"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { adminSignInAction } from "@/app/actions/admin-auth";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export function AdminLoginForm() {
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") ?? "/admin";
  const errorParam = searchParams.get("error");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(
    errorParam === "unauthorized"
      ? "You do not have admin access. Run npm run reset-admin if you have not yet."
      : ""
  );
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const result = await adminSignInAction(email, password, redirect);

    if (result?.error) {
      setError(result.error);
      setLoading(false);
    }
    // Success: server action redirects with auth cookies set
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#faf8f5] px-4">
      <div className="w-full max-w-md rounded-3xl border border-stone-200 bg-white p-8 shadow-xl">
        <p className="font-serif text-2xl tracking-widest text-stone-900">
          KAUR<span className="text-[#b76e79]">ADMIN</span>
        </p>
        <p className="mt-2 text-sm text-stone-600">
          Sign in to manage your store content.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <Input
            label="Email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input
            label="Password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {error ? (
            <p className="text-sm text-red-600" role="alert">
              {error}
            </p>
          ) : null}
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Signing in…" : "Sign in"}
          </Button>
        </form>

        <p className="mt-6 text-center text-xs text-stone-500">
          <Link href="/" className="hover:text-[#b76e79]">
            ← Back to store
          </Link>
        </p>
      </div>
    </div>
  );
}
