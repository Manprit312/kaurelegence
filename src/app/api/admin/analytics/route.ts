import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/admin/api-auth";
import { getSalesAnalytics } from "@/lib/db/analytics";

export async function GET() {
  if (!(await isAdminRequest())) {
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
