import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth-guard";

/**
 * Admin-managed marketing configuration. Values live in ServerConfig so
 * they can change without a redeploy. Keys are strictly whitelisted and
 * values strictly validated — this table also holds secrets, and nothing
 * here may become a write-anything primitive.
 */

const KEYS = ["GA_ID", "META_PIXEL_ID", "TIKTOK_PIXEL_ID", "X_PIXEL_ID", "X_EVENT_LEAD", "RESEND_FROM"] as const;
type Key = (typeof KEYS)[number];

const PATTERNS: Record<Exclude<Key, "RESEND_FROM">, RegExp> = {
  GA_ID: /^G-[A-Z0-9]{4,20}$/,
  META_PIXEL_ID: /^\d{8,25}$/,
  TIKTOK_PIXEL_ID: /^[A-Z0-9]{10,30}$/,
  X_PIXEL_ID: /^[a-z0-9]{5,20}$/,
  X_EVENT_LEAD: /^tw-[a-z0-9]{4,10}-[a-z0-9]{4,10}$/,
};

const FIELD_MAP: Record<string, Key> = {
  gaId: "GA_ID",
  metaPixelId: "META_PIXEL_ID",
  tiktokPixelId: "TIKTOK_PIXEL_ID",
  xPixelId: "X_PIXEL_ID",
  xEventLead: "X_EVENT_LEAD",
  resendFrom: "RESEND_FROM",
};

const updateSchema = z.object({
  gaId: z.string().trim().max(30).optional(),
  metaPixelId: z.string().trim().max(30).optional(),
  tiktokPixelId: z.string().trim().max(40).optional(),
  xPixelId: z.string().trim().max(30).optional(),
  xEventLead: z.string().trim().max(40).optional(),
  resendFrom: z.string().trim().max(200).optional(),
}).strict();

export async function GET() {
  const guard = await requireAdmin();
  if (guard.response) return guard.response;

  const rows = await prisma.serverConfig.findMany({ where: { key: { in: [...KEYS] } } });
  const map = Object.fromEntries(rows.map((r) => [r.key, r.value]));
  return NextResponse.json({
    gaId: map.GA_ID ?? "",
    metaPixelId: map.META_PIXEL_ID ?? "",
    tiktokPixelId: map.TIKTOK_PIXEL_ID ?? "",
    xPixelId: map.X_PIXEL_ID ?? "",
    xEventLead: map.X_EVENT_LEAD ?? "",
    resendFrom: map.RESEND_FROM ?? "",
  });
}

export async function PUT(request: NextRequest) {
  const guard = await requireAdmin();
  if (guard.response) return guard.response;

  const parsed = updateSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  for (const [field, key] of Object.entries(FIELD_MAP)) {
    const value = (parsed.data as Record<string, string | undefined>)[field];
    if (value === undefined) continue;

    const trimmed = value.trim();
    if (trimmed === "") {
      await prisma.serverConfig.deleteMany({ where: { key } });
      continue;
    }

    if (key === "RESEND_FROM") {
      // Display-name + address form; no whitespace control characters
      if (/[\r\n<>]/.test(trimmed.replace(/<[^>]+>/, ""))) {
        return NextResponse.json({ error: `Invalid value for ${field}` }, { status: 400 });
      }
    } else if (!PATTERNS[key as Exclude<Key, "RESEND_FROM">].test(trimmed)) {
      return NextResponse.json({ error: `Invalid value for ${field}` }, { status: 400 });
    }

    await prisma.serverConfig.upsert({
      where: { key },
      update: { value: trimmed },
      create: { key, value: trimmed },
    });
  }

  return NextResponse.json({ success: true });
}
