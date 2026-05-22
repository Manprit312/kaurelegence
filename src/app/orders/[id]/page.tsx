import { Suspense } from "react";
import Link from "next/link";
import { OrderDetailClient } from "./OrderDetailClient";
import { Spinner } from "@/components/ui/Spinner";

interface OrderPageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ success?: string }>;
}

export default async function OrderDetailPage({
  params,
  searchParams,
}: OrderPageProps) {
  const { id } = await params;
  const { success } = await searchParams;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/orders"
        className="text-xs uppercase tracking-widest text-stone-500 hover:text-rose-500"
      >
        ← All orders
      </Link>
      <div className="mt-6">
        <Suspense
          fallback={
            <div className="flex justify-center py-20">
              <Spinner />
            </div>
          }
        >
          <OrderDetailClient id={id} success={success} />
        </Suspense>
      </div>
    </div>
  );
}
