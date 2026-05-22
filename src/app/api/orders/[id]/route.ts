import { NextResponse } from "next/server";
import { getOrderById, updateOrder } from "@/lib/db/orders";
import { getSession } from "@/lib/auth";
import type { OrderStatus } from "@/types";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const order = await getOrderById(id);
  if (!order) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  if (session.role !== "admin" && order.userId !== session.userId) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  return NextResponse.json({ order });
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = await request.json();
  const { status, trackingNumber, trackingUrl } = body as {
    status?: OrderStatus;
    trackingNumber?: string;
    trackingUrl?: string;
  };

  const order = await updateOrder(id, { status, trackingNumber, trackingUrl });
  return NextResponse.json({ order });
}
