import { createSupabaseAdmin } from "@/lib/supabase/server";
import { mapOrder } from "@/lib/supabase/mappers";
import type { Database } from "@/lib/supabase/database.types";
import type { Address, Order, OrderItem, OrderStatus } from "@/types";

type OrderInsert = Database["public"]["Tables"]["orders"]["Insert"];
type OrderUpdate = Database["public"]["Tables"]["orders"]["Update"];

export async function listOrders(userId?: string): Promise<Order[]> {
  const supabase = createSupabaseAdmin();
  let query = supabase.from("orders").select("*").order("created_at", {
    ascending: false,
  });

  if (userId) {
    query = query.eq("user_id", userId);
  }

  const { data, error } = await query;
  if (error) throw error;
  return (data ?? []).map(mapOrder);
}

export async function getOrderById(id: string): Promise<Order | null> {
  const supabase = createSupabaseAdmin();
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;
  return data ? mapOrder(data) : null;
}

export async function createOrder(input: {
  userId: string;
  orderNumber: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  shippingAddress: Address;
}): Promise<Order> {
  const supabase = createSupabaseAdmin();
  const row: OrderInsert = {
    user_id: input.userId,
    order_number: input.orderNumber,
    items: input.items,
    subtotal: input.subtotal,
    shipping: input.shipping,
    total: input.total,
    status: "pending",
    shipping_address: input.shippingAddress,
  };

  const { data, error } = await supabase
    .from("orders")
    .insert(row)
    .select()
    .single();

  if (error) throw error;
  return mapOrder(data);
}

export async function updateOrder(
  id: string,
  updates: {
    status?: OrderStatus;
    razorpayOrderId?: string;
    razorpayPaymentId?: string;
    trackingNumber?: string;
    trackingUrl?: string;
  }
): Promise<Order> {
  const supabase = createSupabaseAdmin();
  const row: OrderUpdate = {};
  if (updates.status) row.status = updates.status;
  if (updates.razorpayOrderId !== undefined)
    row.razorpay_order_id = updates.razorpayOrderId;
  if (updates.razorpayPaymentId !== undefined)
    row.razorpay_payment_id = updates.razorpayPaymentId;
  if (updates.trackingNumber !== undefined)
    row.tracking_number = updates.trackingNumber;
  if (updates.trackingUrl !== undefined) row.tracking_url = updates.trackingUrl;

  const { data, error } = await supabase
    .from("orders")
    .update(row)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return mapOrder(data);
}
