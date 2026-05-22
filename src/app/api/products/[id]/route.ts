import { NextResponse } from "next/server";
import { getProductById, deleteProduct, updateProduct } from "@/lib/db/products";
import { isAdminRequest } from "@/lib/admin/api-auth";
import { productUpdateSchema, formatValidationErrors } from "@/lib/validators";
import { slugify } from "@/lib/utils";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const product = await getProductById(id);
    if (!product) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json({ product });
  } catch (error) {
    console.error("Product GET:", error);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminRequest())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await params;
    const body = await request.json();
    const parsed = productUpdateSchema.safeParse(body);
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
    const row: Record<string, unknown> = {};

    if (data.name) {
      row.name = data.name;
      row.slug = slugify(data.name);
    }
    if (data.description) row.description = data.description;
    if (data.price != null) row.price = data.price;
    if (data.compareAtPrice !== undefined) {
      row.compare_at_price = data.compareAtPrice ?? null;
    }
    if (data.category) row.category = data.category;
    if (data.images) row.images = data.images;
    if (data.sizes) row.sizes = data.sizes;
    if (data.colors) row.colors = data.colors;
    if (data.fabric !== undefined) row.fabric = data.fabric ?? null;
    if (data.featured !== undefined) row.featured = data.featured;
    if (data.inStock !== undefined) row.in_stock = data.inStock;
    if (data.tags) row.tags = data.tags;
    if (data.inventoryQuantity !== undefined) {
      row.inventory_quantity = data.inventoryQuantity;
    }

    const product = await updateProduct(id, row);
    return NextResponse.json({ product });
  } catch (error) {
    console.error("Product PATCH:", error);
    return NextResponse.json({ error: "Failed to update" }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminRequest())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await params;
    await deleteProduct(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Product DELETE:", error);
    return NextResponse.json({ error: "Failed" }, { status: 500 });
  }
}
