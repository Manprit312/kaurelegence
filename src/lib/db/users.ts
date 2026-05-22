import { createSupabaseAdmin } from "@/lib/supabase/server";
import type { Database, DbUser } from "@/lib/supabase/database.types";
import type { User } from "@/types";

export async function getUserByEmail(email: string): Promise<DbUser | null> {
  const supabase = createSupabaseAdmin();
  const { data, error } = await supabase
    .from("users")
    .select("*")
    .eq("email", email.toLowerCase())
    .maybeSingle();

  if (error) throw error;
  return data;
}

export async function getUserById(id: string): Promise<User | null> {
  const supabase = createSupabaseAdmin();
  const { data, error } = await supabase
    .from("users")
    .select("id, name, email, role, phone, addresses")
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;

  return {
    _id: data.id,
    name: data.name,
    email: data.email,
    role: data.role,
    phone: data.phone ?? undefined,
    addresses: data.addresses ?? [],
  };
}

export async function createUser(input: {
  name: string;
  email: string;
  password: string;
  phone?: string;
  role?: "user" | "admin";
}): Promise<User> {
  const supabase = createSupabaseAdmin();
  const { data, error } = await supabase
    .from("users")
    .insert({
      name: input.name,
      email: input.email.toLowerCase(),
      password: input.password,
      phone: input.phone ?? null,
      role: input.role ?? "user",
    } satisfies Database["public"]["Tables"]["users"]["Insert"])
    .select("id, name, email, role, phone")
    .single();

  if (error) throw error;

  return {
    _id: data.id,
    name: data.name,
    email: data.email,
    role: data.role,
    phone: data.phone ?? undefined,
  };
}

export interface CustomerListItem {
  _id: string;
  name: string;
  email: string;
  role: "user" | "admin";
  phone?: string;
  createdAt: string;
}

export async function listCustomers(): Promise<CustomerListItem[]> {
  const supabase = createSupabaseAdmin();
  const { data, error } = await supabase
    .from("users")
    .select("id, name, email, role, phone, created_at")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data ?? []).map((u) => ({
    _id: u.id,
    name: u.name,
    email: u.email,
    role: u.role,
    phone: u.phone ?? undefined,
    createdAt: u.created_at,
  }));
}

export async function ensureAdminUser(
  email: string,
  passwordHash: string
): Promise<void> {
  const existing = await getUserByEmail(email);
  if (existing) return;

  const supabase = createSupabaseAdmin();
  const { error } = await supabase.from("users").insert({
    name: "Admin",
    email: email.toLowerCase(),
    password: passwordHash,
    role: "admin",
  });

  if (error) throw error;
}
