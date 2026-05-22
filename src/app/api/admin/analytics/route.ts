import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { getSalesAnalytics } from "@/lib/db/analytics";

export async function GET() {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const analytics = await getSalesAnalytics();
    return NextResponse.json({ analytics });
  } catch (error) {
    console.error("Analytics GET:", error);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
