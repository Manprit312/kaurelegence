import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { createSupabaseAdmin } from "@/lib/supabase/server";

const MAX_FILES = 8;
const MAX_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED = ["image/jpeg", "image/png", "image/webp", "image/gif"];

export async function POST(request: Request) {
  const session = await getSession();
  if (!session || session.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const files = formData.getAll("files").filter((f) => f instanceof File) as File[];

    if (!files.length) {
      return NextResponse.json({ error: "No files provided" }, { status: 400 });
    }
    if (files.length > MAX_FILES) {
      return NextResponse.json(
        { error: `Maximum ${MAX_FILES} images` },
        { status: 400 }
      );
    }

    const supabase = createSupabaseAdmin();
    const urls: string[] = [];

    for (const file of files) {
      if (!ALLOWED.includes(file.type)) {
        return NextResponse.json(
          { error: `Invalid type: ${file.name}` },
          { status: 400 }
        );
      }
      if (file.size > MAX_SIZE) {
        return NextResponse.json(
          { error: `${file.name} exceeds 5MB` },
          { status: 400 }
        );
      }

      const ext = file.name.split(".").pop() ?? "jpg";
      const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
      const buffer = Buffer.from(await file.arrayBuffer());

      const { error } = await supabase.storage
        .from("product-images")
        .upload(path, buffer, {
          contentType: file.type,
          upsert: false,
        });

      if (error) {
        console.error("Upload error:", error);
        return NextResponse.json(
          {
            error:
              error.message.includes("Bucket not found")
                ? "Create product-images bucket (run supabase/storage.sql)"
                : error.message,
          },
          { status: 500 }
        );
      }

      const { data: publicUrl } = supabase.storage
        .from("product-images")
        .getPublicUrl(path);

      urls.push(publicUrl.publicUrl);
    }

    return NextResponse.json({ urls });
  } catch (error) {
    console.error("Upload:", error);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
