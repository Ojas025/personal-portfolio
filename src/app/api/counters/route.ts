import { NextResponse } from "next/server";
import { bump, counts, getIp, type Kind } from "@/lib/store";

export const dynamic = "force-dynamic";

const KINDS: Kind[] = ["likes"];

/** GET /api/counters — current counts for every project. */
export async function GET() {
  return NextResponse.json(await counts());
}

/** POST /api/counters — count one like (once per visitor per day). */
export async function POST(req: Request) {
  const { kind, slug } = await req.json().catch(() => ({}));

  if (!KINDS.includes(kind) || typeof slug !== "string" || !slug) {
    return NextResponse.json({ error: "kind and slug required" }, { status: 400 });
  }

  return NextResponse.json({ count: await bump(kind, slug, getIp(req.headers)) });
}
