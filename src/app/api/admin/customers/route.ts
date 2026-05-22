import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { listCustomers } from "@/lib/db/users";

export async function GET() {
  const session = await getSession();
  if (!session || session.role !== "admin") {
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
