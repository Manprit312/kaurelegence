import { NextResponse } from "next/server";
import { listOrders, createOrder } from "@/lib/db/orders";
import { getSession } from "@/lib/auth";
import { checkoutSchema, formatValidationErrors } from "@/lib/validators";
import { generateOrderNumber } from "@/lib/utils";

const SHIPPING = 99;

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const orders = await listOrders(
      session.role === "admin" ? undefined : session.userId
    );
    return NextResponse.json({ orders });
  } catch (error) {
    console.error("Orders GET:", error);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = checkoutSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: formatValidationErrors(parsed.error.flatten()) },
        { status: 400 }
      );
    }

    const { items, shippingAddress } = parsed.data;
    const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
    const shipping = SHIPPING;
    const total = subtotal + shipping;

    const order = await createOrder({
      userId: session.userId,
      orderNumber: generateOrderNumber(),
      items,
      subtotal,
      shipping,
      total,
      shippingAddress,
    });

    return NextResponse.json({ order });
  } catch (error) {
    console.error("Orders POST:", error);
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
  }
}
