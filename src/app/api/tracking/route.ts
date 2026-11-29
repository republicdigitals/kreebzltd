import { NextResponse } from "next/server";
import { getTrackingConfig } from "@/lib/tracking-config";

/**
 * GET /api/tracking
 * Public marketing-pixel configuration. Pixel IDs are public by design —
 * they ship inside every page's markup on any site that runs them — so
 * this endpoint exposes nothing sensitive. Cached briefly at the edge.
 */
export async function GET() {
  const config = await getTrackingConfig();
  return NextResponse.json(config, {
    headers: { "Cache-Control": "public, max-age=60" },
  });
}
