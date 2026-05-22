"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";

export function SeedButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSeed = async () => {
    setLoading(true);
    setMessage("");
    const res = await fetch("/api/products/seed", { method: "POST" });
    const data = await res.json();
    setLoading(false);
    setMessage(data.message ?? data.error ?? "Done");
    router.refresh();
  };

  return (
    <div className="flex items-center gap-3">
      {message ? (
        <span className="text-xs text-stone-600">{message}</span>
      ) : null}
      <Button variant="outline" size="sm" loading={loading} onClick={handleSeed}>
        Seed Products
      </Button>
    </div>
  );
}
