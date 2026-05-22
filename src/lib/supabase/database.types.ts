import type { Address, OrderItem, OrderStatus, ProductImage } from "@/types";

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      users: {
        Relationships: [];
        Row: {
          id: string;
          name: string;
          email: string;
          password: string;
          role: "user" | "admin";
          phone: string | null;
          addresses: Address[];
          wishlist: string[];
          cart: Json[];
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          email: string;
          password: string;
          role?: "user" | "admin";
          phone?: string | null;
          addresses?: Address[];
          wishlist?: string[];
          cart?: Json[];
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["users"]["Insert"]>;
      };
      products: {
        Relationships: [];
        Row: {
          id: string;
          name: string;
          slug: string;
          description: string;
          price: number;
          compare_at_price: number | null;
          category: string;
          images: ProductImage[];
          sizes: string[];
          colors: string[];
          fabric: string | null;
          featured: boolean;
          in_stock: boolean;
          rating: number;
          review_count: number;
          tags: string[];
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          description: string;
          price: number;
          compare_at_price?: number | null;
          category: string;
          images?: ProductImage[];
          sizes?: string[];
          colors?: string[];
          fabric?: string | null;
          featured?: boolean;
          in_stock?: boolean;
          rating?: number;
          review_count?: number;
          tags?: string[];
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["products"]["Insert"]>;
      };
      orders: {
        Relationships: [];
        Row: {
          id: string;
          user_id: string;
          order_number: string;
          items: OrderItem[];
          subtotal: number;
          shipping: number;
          total: number;
          status: OrderStatus;
          shipping_address: Address;
          razorpay_order_id: string | null;
          razorpay_payment_id: string | null;
          tracking_number: string | null;
          tracking_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          order_number: string;
          items: OrderItem[];
          subtotal: number;
          shipping?: number;
          total: number;
          status?: OrderStatus;
          shipping_address: Address;
          razorpay_order_id?: string | null;
          razorpay_payment_id?: string | null;
          tracking_number?: string | null;
          tracking_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["orders"]["Insert"]>;
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
}

export type DbUser = Database["public"]["Tables"]["users"]["Row"];
export type DbProduct = Database["public"]["Tables"]["products"]["Row"];
export type DbOrder = Database["public"]["Tables"]["orders"]["Row"];
