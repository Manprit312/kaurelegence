import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/admin/api-auth";
import { listCustomers } from "@/lib/db/users";

export async function GET() {
  if (!(await isAdminRequest())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const customers = await listCustomers();
    return NextResponse.json({ customers });
  } catch (error) {
    console.error("Customers GET:", error);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
