import { NextResponse } from "next/server";
import { getOrderById, updateOrder } from "@/lib/db/orders";
import { getSession } from "@/lib/auth";
import { getRazorpayInstance } from "@/lib/razorpay";

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { orderId } = await request.json();
    if (!orderId) {
      return NextResponse.json({ error: "Order ID required" }, { status: 400 });
    }

    const order = await getOrderById(orderId);
    if (!order || order.userId !== session.userId) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    const razorpay = getRazorpayInstance();
    const razorpayOrder = await razorpay.orders.create({
      amount: Math.round(order.total * 100),
      currency: "INR",
      receipt: order.orderNumber,
      notes: {
        orderId: order._id,
        userId: session.userId,
      },
    });

    await updateOrder(order._id, { razorpayOrderId: razorpayOrder.id });

    return NextResponse.json({
      razorpayOrderId: razorpayOrder.id,
      amount: order.total,
      currency: "INR",
      orderNumber: order.orderNumber,
    });
  } catch (error) {
    console.error("Razorpay create:", error);
    return NextResponse.json(
      { error: "Payment initialization failed" },
      { status: 500 }
    );
  }
}
