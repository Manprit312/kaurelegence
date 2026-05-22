import { listOrders } from "@/lib/db/orders";
import { countProducts } from "@/lib/db/products";
import { listCustomers } from "@/lib/db/users";
import type { Order, OrderStatus } from "@/types";

export interface SalesAnalytics {
  totalRevenue: number;
  totalOrders: number;
  paidOrders: number;
  pendingOrders: number;
  averageOrderValue: number;
  totalCustomers: number;
  totalProducts: number;
  revenueByMonth: { month: string; revenue: number; orders: number }[];
  ordersByStatus: { status: OrderStatus; count: number }[];
  recentOrders: Order[];
}

const PAID_STATUSES: OrderStatus[] = [
  "paid",
  "processing",
  "shipped",
  "delivered",
];

export async function getSalesAnalytics(): Promise<SalesAnalytics> {
  const [orders, totalProducts, customers] = await Promise.all([
    listOrders(),
    countProducts(),
    listCustomers(),
  ]);

  const paidOrdersList = orders.filter((o) => PAID_STATUSES.includes(o.status));
  const totalRevenue = paidOrdersList.reduce((s, o) => s + o.total, 0);
  const pendingOrders = orders.filter(
    (o) => o.status === "pending" || o.status === "paid"
  ).length;

  const monthMap = new Map<string, { revenue: number; orders: number }>();
  for (const order of paidOrdersList) {
    const d = new Date(order.createdAt);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    const entry = monthMap.get(key) ?? { revenue: 0, orders: 0 };
    entry.revenue += order.total;
    entry.orders += 1;
    monthMap.set(key, entry);
  }

  const revenueByMonth = Array.from(monthMap.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-6)
    .map(([month, data]) => ({
      month: new Date(`${month}-01`).toLocaleDateString("en-IN", {
        month: "short",
        year: "2-digit",
      }),
      revenue: data.revenue,
      orders: data.orders,
    }));

  const statusCounts = new Map<OrderStatus, number>();
  for (const order of orders) {
    statusCounts.set(order.status, (statusCounts.get(order.status) ?? 0) + 1);
  }

  const ordersByStatus = Array.from(statusCounts.entries()).map(
    ([status, count]) => ({ status, count })
  );

  return {
    totalRevenue,
    totalOrders: orders.length,
    paidOrders: paidOrdersList.length,
    pendingOrders,
    averageOrderValue:
      paidOrdersList.length > 0 ? totalRevenue / paidOrdersList.length : 0,
    totalCustomers: customers.length,
    totalProducts,
    revenueByMonth,
    ordersByStatus,
    recentOrders: orders.slice(0, 8),
  };
}
