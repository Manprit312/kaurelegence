"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) setSubmitted(true);
  };

  return (
    <div className="text-center sm:text-left">
      <p className="text-[10px] uppercase tracking-[0.3em] text-[#c9a87c]">
        Stay in touch
      </p>
      <h2 className="mt-2 font-serif text-2xl text-stone-800 sm:text-3xl">
        Join the Kaurelegence circle
      </h2>
      <p className="mt-2 text-sm text-stone-600">
        Early access to new drops, styling tips, and exclusive offers.
      </p>

      {submitted ? (
        <p className="mt-6 text-sm text-[#b76e79]" role="status">
          Thank you for subscribing!
        </p>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end"
        >
          <div className="flex-1">
            <Input
              type="email"
              label="Email"
              placeholder="you@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <Button type="submit" className="shrink-0 rounded-full bg-stone-900 hover:bg-[#b76e79]">
            Subscribe
          </Button>
        </form>
      )}
    </div>
  );
}
