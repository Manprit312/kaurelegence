import { NextResponse } from "next/server";
import { seedProductsIfEmpty } from "@/lib/db/products";

export async function POST() {
  try {
    const result = await seedProductsIfEmpty();
    return NextResponse.json(result);
  } catch (error) {
    console.error("Seed error:", error);
    return NextResponse.json({ error: "Seed failed" }, { status: 500 });
  }
}
