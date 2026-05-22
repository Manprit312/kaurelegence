import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";

export async function requireAdmin(redirectTo = "/login?redirect=/admin") {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    redirect(redirectTo);
  }
  return session;
}
