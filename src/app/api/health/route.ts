import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

/**
 * Health check endpoint.
 * Returns service status, uptime, and version.
 * Can be used by uptime monitors or deployment platforms.
 */
export async function GET() {
  const startTime = process.uptime();

  return NextResponse.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    uptime: Math.floor(startTime),
    version: process.env.npm_package_version ?? "1.0.0",
  });
}
