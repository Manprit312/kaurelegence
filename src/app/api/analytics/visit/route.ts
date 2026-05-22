import { NextResponse } from "next/server";
import { recordVisit } from "@/lib/db/visits";
import { visitTrackSchema } from "@/lib/validators";

const BOT_PATTERN =
  /bot|crawl|spider|slurp|mediapartners|facebookexternalhit|preview/i;

export async function POST(request: Request) {
  try {
    const userAgent = request.headers.get("user-agent") ?? "";
    if (BOT_PATTERN.test(userAgent)) {
      return NextResponse.json({ ok: true, skipped: "bot" });
    }

    const body = await request.json();
    const parsed = visitTrackSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid visit data" }, { status: 400 });
    }

    const referrer = request.headers.get("referer") ?? undefined;
    const result = await recordVisit({
      visitorId: parsed.data.visitorId,
      path: parsed.data.path,
      referrer,
      userAgent: userAgent.slice(0, 500),
    });

    return NextResponse.json({ ok: true, ...result });
  } catch (error) {
    console.error("Visit track POST:", error);
    return NextResponse.json({ error: "Failed to record visit" }, { status: 500 });
  }
}
