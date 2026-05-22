import { NextResponse } from "next/server";
import { listProducts, createProduct, buildProductInsert } from "@/lib/db/products";
import { isAdminRequest } from "@/lib/admin/api-auth";
import { productSchema, formatValidationErrors } from "@/lib/validators";
import type { ProductFilters } from "@/types";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const filters: ProductFilters = {
      category: (searchParams.get("category") as ProductFilters["category"]) || undefined,
      search: searchParams.get("search") ?? undefined,
      featured: searchParams.get("featured") === "true",
      minPrice: searchParams.get("minPrice")
        ? Number(searchParams.get("minPrice"))
        : undefined,
      maxPrice: searchParams.get("maxPrice")
        ? Number(searchParams.get("maxPrice"))
        : undefined,
      sort: (searchParams.get("sort") as ProductFilters["sort"]) ?? "newest",
    };

    const products = await listProducts(filters);
    return NextResponse.json({ products });
  } catch (error) {
    console.error("Products GET:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  if (!(await isAdminRequest())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = productSchema.safeParse(body);
    if (!parsed.success) {
      const flattened = parsed.error.flatten();
      return NextResponse.json(
        {
          error: formatValidationErrors(flattened),
          details: flattened,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const product = await createProduct(
      buildProductInsert({
        name: data.name,
        description: data.description,
        price: data.price,
        compareAtPrice: data.compareAtPrice,
        category: data.category,
        images: data.images,
        sizes: data.sizes,
        colors: data.colors,
        fabric: data.fabric,
        featured: data.featured,
        inStock: data.inStock,
        tags: data.tags,
        inventoryQuantity: data.inventoryQuantity,
      })
    );

    return NextResponse.json({ product }, { status: 201 });
  } catch (error) {
    console.error("Products POST:", error);
    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 }
    );
  }
}
