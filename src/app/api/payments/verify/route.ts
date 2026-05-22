import { NextResponse } from "next/server";
import { getOrderById, updateOrder } from "@/lib/db/orders";
import { getSession } from "@/lib/auth";
import { verifyPaymentSignature } from "@/lib/razorpay";

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      orderId,
    } = await request.json();

    const valid = verifyPaymentSignature(
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    );

    if (!valid) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
    }

    const order = await getOrderById(orderId);
    if (!order || order.userId !== session.userId) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    await updateOrder(order._id, {
      status: "paid",
      razorpayOrderId: razorpay_order_id,
      razorpayPaymentId: razorpay_payment_id,
      trackingNumber: `TRK${order.orderNumber.slice(-8)}`,
      trackingUrl: `https://track.kaurelegence.com/${order.orderNumber}`,
    });

    return NextResponse.json({
      success: true,
      orderId: order._id,
      orderNumber: order.orderNumber,
    });
  } catch (error) {
    console.error("Payment verify:", error);
    return NextResponse.json({ error: "Verification failed" }, { status: 500 });
  }
}
