import prisma from "@/lib/prisma";

/**
 * Lead notification emails via the Resend API.
 *
 * Config resolution (first match wins):
 *   RESEND_API_KEY  — env, then ServerConfig (required; unset means no-op)
 *   RESEND_FROM     — env, then ServerConfig, then a sensible default
 *   recipient       — AgencySettings.notifyEmail, then agencyEmail,
 *                     then hello@kreebzltd.com
 * Sending can be switched off in admin settings (notifyNewLeads = false).
 *
 * Never throws: a broken email pipeline must not lose a lead.
 */

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

async function configValue(key: string): Promise<string | undefined> {
  if (process.env[key]) return process.env[key];
  try {
    const row = await prisma.serverConfig.findUnique({ where: { key } });
    return row?.value ?? undefined;
  } catch {
    return undefined;
  }
}

export interface LeadNotificationPayload {
  kind: string;
  name: string;
  email: string;
  phone?: string | null;
  interest?: string | null;
  message?: string | null;
  utmSource?: string | null;
  utmMedium?: string | null;
  utmCampaign?: string | null;
  referrer?: string | null;
  landingPage?: string | null;
}

export async function sendLeadNotification(payload: LeadNotificationPayload): Promise<void> {
  try {
    const [apiKey, settings] = await Promise.all([
      configValue("RESEND_API_KEY"),
      prisma.agencySettings.findUnique({ where: { id: "singleton" } }).catch(() => null),
    ]);

    if (!apiKey) return;
    if (settings && settings.notifyNewLeads === false) return;

    const to = settings?.notifyEmail || settings?.agencyEmail || "hello@kreebzltd.com";
    if (!to) return;

    const from =
      (await configValue("RESEND_FROM")) || "Kreebz Alerts <alerts@kreebzltd.com>";

    const rows: Array<[string, string | null | undefined]> = [
      ["Name", payload.name],
      ["Email", payload.email],
      ["Phone", payload.phone],
      ["Interest", payload.interest],
      ["Message", payload.message],
      ["Ad source", payload.utmSource],
      ["Ad medium", payload.utmMedium],
      ["Campaign", payload.utmCampaign],
      ["Referrer", payload.referrer],
      ["Landing page", payload.landingPage],
    ];

    const textBody = rows
      .filter(([, v]) => v)
      .map(([k, v]) => `${k}: ${v}`)
      .join("\n");

    const htmlRows = rows
      .filter(([, v]) => v)
      .map(
        ([k, v]) =>
          `<tr><td style="padding:6px 16px 6px 0;color:#888;font-size:13px;vertical-align:top;white-space:nowrap">${k}</td><td style="padding:6px 0;font-size:14px;color:#111">${escapeHtml(String(v)).replace(/\n/g, "<br/>")}</td></tr>`
      )
      .join("");

    const html = `<div style="font-family:Arial,Helvetica,sans-serif;max-width:560px">
  <p style="font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#f96300;margin:0 0 4px">New ${escapeHtml(payload.kind)}</p>
  <p style="font-size:18px;margin:0 0 16px;color:#111">${escapeHtml(payload.name)}</p>
  <table style="border-collapse:collapse">${htmlRows}</table>
  <p style="font-size:12px;color:#999;margin-top:24px">Reply directly to this email to reach ${escapeHtml(payload.name)}. Full details in the admin portal under Leads.</p>
</div>`;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: payload.email,
          subject: `New ${payload.kind}: ${payload.name}`,
          text: textBody,
          html,
        }),
        signal: controller.signal,
      });
      if (!res.ok) {
        console.error("[notify] Resend rejected notification:", res.status, await res.text().catch(() => ""));
      }
    } finally {
      clearTimeout(timer);
    }
  } catch (error) {
    console.error("[notify] Failed to send lead notification:", error);
  }
}
