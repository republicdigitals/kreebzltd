"use client";

/**
 * Lightweight analytics event helper.
 * Pushes events to Google Analytics (gtag) when available and always
 * mirrors them to the dataLayer so a tag manager can pick them up.
 *
 * Event names follow the conversion-funnel brief:
 * view_project, click_primary_cta, click_brochure_cta,
 * click_consultation_cta, click_phone, click_whatsapp, click_email,
 * start_enquiry_form, submit_enquiry_form, enquiry_form_error,
 * view_confirmation, brochure_sent, consultation_booked.
 */

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    ttq?: { track?: (event: string, params?: Record<string, unknown>) => void };
    twq?: (...args: unknown[]) => void;
    __pixelsReady?: boolean;
    __pixelBacklog?: Array<{ event: string; params: AnalyticsParams }>;
  }
}

/**
 * Funnel events mapped to each platform's native conversion event, so a
 * lead can be attributed back to the exact ad in Meta, TikTok, and X.
 */
const PIXEL_EVENTS: Record<string, { meta?: string; tiktok?: string }> = {
  submit_enquiry_form: { meta: "Lead", tiktok: "SubmitForm" },
  view_confirmation: { meta: "Lead" },
  click_whatsapp: { meta: "Contact", tiktok: "Contact" },
  click_phone: { meta: "Contact", tiktok: "Contact" },
  brochure_sent: { meta: "Lead", tiktok: "SubmitForm" },
};

export type AnalyticsParams = Record<string, string | number | boolean | undefined>;

function analyticsAllowed(): boolean {
  try {
    return localStorage.getItem("kreebz_cookie_consent") === "true";
  } catch {
    return false;
  }
}

export function trackEvent(event: string, params: AnalyticsParams = {}) {
  if (typeof window === "undefined") return;

  // Consent is checked on every call, not once at boot: a mid-session
  // decline stops all forwarding immediately (client-side navigation
  // keeps loaded pixels alive), and activity from before consent was
  // given is never recorded anywhere — not even in the backlog.
  if (!analyticsAllowed()) return;

  // With consent granted, events fired while the pixel SDKs are still
  // booting (e.g. view_project on a direct landing) are buffered and
  // replayed by flushPixelBacklog once they are in place.
  if (!window.__pixelsReady) {
    window.__pixelBacklog = window.__pixelBacklog || [];
    if (window.__pixelBacklog.length < 100) {
      window.__pixelBacklog.push({ event, params });
    }
  }

  const payload = { event, ...params };

  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(payload);
  } catch {
    // never let analytics break the page
  }

  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", event, params);
    }
  } catch {
    // no-op
  }

  const pixel = PIXEL_EVENTS[event];
  if (pixel) {
    try {
      if (pixel.meta && typeof window.fbq === "function") {
        window.fbq("track", pixel.meta);
      }
    } catch {
      // no-op
    }
    try {
      if (pixel.tiktok && typeof window.ttq?.track === "function") {
        window.ttq.track(pixel.tiktok);
      }
    } catch {
      // no-op
    }
    try {
      // X conversion events are keyed to an event ID created in the ads
      // manager; the runtime config publishes it when present.
      if (typeof window.twq === "function" && event === "submit_enquiry_form") {
        const xEvent = (window as unknown as { __xEventLead?: string }).__xEventLead;
        if (xEvent) window.twq("event", xEvent);
      }
    } catch {
      // no-op
    }
  }
}

/** Replays buffered events once the pixel SDKs are ready. Called by the
 * Pixels bootstrap; safe to call any number of times. */
export function flushPixelBacklog() {
  if (typeof window === "undefined") return;
  window.__pixelsReady = true;
  const backlog = window.__pixelBacklog ?? [];
  window.__pixelBacklog = [];
  for (const item of backlog) {
    trackEvent(item.event, item.params);
  }
}
