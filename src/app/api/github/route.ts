import { NextResponse } from "next/server";
import { getProjectCommits } from "@/lib/github";

export const dynamic = "force-dynamic";

/** Recent repository activity for project panels. */
export async function GET() {
  return NextResponse.json(await getProjectCommits());
}
