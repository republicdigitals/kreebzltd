import prisma from "@/lib/prisma";

/**
 * Marketing pixel configuration, resolved server-side at render time.
 * Values come from environment variables first, then the ServerConfig
 * table, so pixel IDs can be pasted in admin settings without a redeploy.
 * Pixel IDs are public by design (they ship to every browser).
 */

export interface TrackingConfig {
  gaId?: string;
  metaPixelId?: string;
  tiktokPixelId?: string;
  xPixelId?: string;
  xEventLead?: string;
}

// Strict validation — a malformed ID must never be able to break out of
// the inline bootstrap snippets.
const PATTERNS: Record<string, RegExp> = {
  GA_ID: /^G-[A-Z0-9]{4,20}$/,
  META_PIXEL_ID: /^\d{8,25}$/,
  TIKTOK_PIXEL_ID: /^[A-Z0-9]{10,30}$/,
  X_PIXEL_ID: /^[a-z0-9]{5,20}$/,
  X_EVENT_LEAD: /^tw-[a-z0-9]{4,10}-[a-z0-9]{4,10}$/,
};

const ENV_FALLBACKS: Record<string, string> = {
  GA_ID: "NEXT_PUBLIC_GA_ID",
};

let cache: { at: number; config: TrackingConfig } | null = null;
const CACHE_MS = 60_000;

export async function getTrackingConfig(): Promise<TrackingConfig> {
  if (cache && Date.now() - cache.at < CACHE_MS) return cache.config;

  const keys = Object.keys(PATTERNS);
  const config: Record<string, string | undefined> = {};

  try {
    const rows = await prisma.serverConfig.findMany({ where: { key: { in: keys } } });
    const dbMap = Object.fromEntries(rows.map((r) => [r.key, r.value]));
    for (const key of keys) {
      const envKey = ENV_FALLBACKS[key] ?? key;
      const raw = process.env[envKey] || dbMap[key] || undefined;
      if (raw && PATTERNS[key].test(raw.trim())) {
        config[key] = raw.trim();
      }
    }
  } catch (error) {
    console.error("[tracking-config] lookup failed:", error);
    for (const key of keys) {
      const envKey = ENV_FALLBACKS[key] ?? key;
      const raw = process.env[envKey];
      if (raw && PATTERNS[key].test(raw.trim())) config[key] = raw.trim();
    }
  }

  const resolved: TrackingConfig = {
    gaId: config.GA_ID,
    metaPixelId: config.META_PIXEL_ID,
    tiktokPixelId: config.TIKTOK_PIXEL_ID,
    xPixelId: config.X_PIXEL_ID,
    xEventLead: config.X_EVENT_LEAD,
  };
  cache = { at: Date.now(), config: resolved };
  return resolved;
}
