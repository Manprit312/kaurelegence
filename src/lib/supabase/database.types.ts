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
          category_id: string | null;
          inventory_quantity: number;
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
          category_id?: string | null;
          inventory_quantity?: number;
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
      categories: {
        Relationships: [];
        Row: {
          id: string;
          name: string;
          slug: string;
          description: string | null;
          image_url: string | null;
          sort_order: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          description?: string | null;
          image_url?: string | null;
          sort_order?: number;
          is_active?: boolean;
        };
        Update: Partial<Database["public"]["Tables"]["categories"]["Insert"]>;
      };
      site_settings: {
        Relationships: [];
        Row: {
          key: string;
          value: Json;
          updated_at: string;
        };
        Insert: {
          key: string;
          value: Json;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["site_settings"]["Insert"]>;
      };
      homepage_sections: {
        Relationships: [];
        Row: {
          id: string;
          section_key: string;
          title: string | null;
          content: Json;
          is_active: boolean;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          section_key: string;
          title?: string | null;
          content?: Json;
          is_active?: boolean;
          sort_order?: number;
        };
        Update: Partial<Database["public"]["Tables"]["homepage_sections"]["Insert"]>;
      };
      banners: {
        Relationships: [];
        Row: {
          id: string;
          title: string;
          subtitle: string | null;
          image_url: string;
          image_alt: string | null;
          cta_label: string | null;
          cta_href: string | null;
          placement: string;
          is_active: boolean;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          subtitle?: string | null;
          image_url: string;
          image_alt?: string | null;
          cta_label?: string | null;
          cta_href?: string | null;
          placement?: string;
          is_active?: boolean;
          sort_order?: number;
        };
        Update: Partial<Database["public"]["Tables"]["banners"]["Insert"]>;
      };
      profiles: {
        Relationships: [];
        Row: {
          id: string;
          full_name: string | null;
          email: string | null;
          role: "admin" | "customer";
          phone: string | null;
          addresses: Address[];
          wishlist: string[];
          cart: Json[];
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name?: string | null;
          email?: string | null;
          role?: "admin" | "customer";
          phone?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["profiles"]["Insert"]>;
      };
      site_visits: {
        Relationships: [];
        Row: {
          id: string;
          visitor_id: string;
          path: string;
          referrer: string | null;
          user_agent: string | null;
          visited_at: string;
        };
        Insert: {
          id?: string;
          visitor_id: string;
          path: string;
          referrer?: string | null;
          user_agent?: string | null;
          visited_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["site_visits"]["Insert"]>;
      };
      orders: {
        Relationships: [];
        Row: {
          id: string;
          user_id: string | null;
          profile_id: string | null;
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
          profile_id?: string | null;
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
