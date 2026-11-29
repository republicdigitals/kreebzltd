"use client";

import { useEffect } from "react";
import { flushPixelBacklog } from "@/lib/analytics";

/**
 * Marketing pixels (GA4, Meta, TikTok, X), injected at runtime.
 *
 * IDs resolve from /api/tracking (env vars or ServerConfig) after mount,
 * so pasting a pixel ID in admin settings takes effect on the next page
 * load — no redeploy, and nothing is baked into static builds.
 * Conversion events reach the pixels through trackEvent in lib/analytics.
 */

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    ttq?: { track?: (event: string, params?: Record<string, unknown>) => void };
    twq?: (...args: unknown[]) => void;
  }
}

const alreadyLoaded = new Set<string>();

function injectScript(id: string, code: string) {
  if (alreadyLoaded.has(id) || document.getElementById(id)) return;
  alreadyLoaded.add(id);
  const script = document.createElement("script");
  script.id = id;
  script.type = "text/javascript";
  script.async = true;
  script.text = code;
  document.head.appendChild(script);
}

function hasConsent() {
  try {
    return localStorage.getItem("kreebz_cookie_consent") === "true";
  } catch {
    return false;
  }
}

let booted = false;

function bootPixels() {
  if (booted) return;
  booted = true;

  fetch("/api/tracking")
      .then((res) => (res.ok ? res.json() : null))
      .then((config) => {
        if (!config) return;

        // GA4 — only when the layout has not already injected it from env
        if (config.gaId && typeof window.gtag !== "function") {
          const gaScript = document.createElement("script");
          gaScript.async = true;
          gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${config.gaId}`;
          document.head.appendChild(gaScript);
          injectScript(
            "ga4-config",
            `window.dataLayer = window.dataLayer || [];
             function gtag(){dataLayer.push(arguments);}
             window.gtag = gtag;
             gtag('js', new Date());
             gtag('config', '${config.gaId}');`
          );
        }

        if (config.metaPixelId) {
          injectScript(
            "meta-pixel",
            `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
             n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
             n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
             t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
             document,'script','https://connect.facebook.net/en_US/fbevents.js');
             fbq('init', '${config.metaPixelId}');
             fbq('track', 'PageView');`
          );
        }

        if (config.tiktokPixelId) {
          injectScript(
            "tiktok-pixel",
            `!function (w, d, t) {
               w.TiktokAnalyticsObject = t;
               var ttq = w[t] = w[t] || [];
               ttq.methods = ["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"];
               ttq.setAndDefer = function (obj, method) {
                 obj[method] = function () {
                   obj.push([method].concat(Array.prototype.slice.call(arguments, 0)));
                 };
               };
               for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]);
               ttq.instance = function (pixelId) {
                 var instance = [];
                 for (var j = 0; j < ttq.methods.length; j++) ttq.setAndDefer(instance, ttq.methods[j]);
                 instance._pixelId = pixelId;
                 return instance;
               };
               ttq.load = function (pixelId) {
                 var url = "https://analytics.tiktok.com/i18n/pixel/events.js?sdkid=" + pixelId + "&lib=" + t;
                 var script = d.createElement("script");
                 script.type = "text/javascript";
                 script.async = true;
                 script.src = url;
                 var first = d.getElementsByTagName("script")[0];
                 first.parentNode.insertBefore(script, first);
               };
               ttq.load('${config.tiktokPixelId}');
               ttq.page();
             }(window, document, 'ttq');`
          );
        }

        if (config.xEventLead) {
          (window as unknown as { __xEventLead?: string }).__xEventLead = config.xEventLead;
        }

        if (config.xPixelId) {
          injectScript(
            "x-pixel",
            `!function(e,t,n,s,u,a){e.twq||(s=e.twq=function(){s.exe?s.exe.apply(s,arguments):
             s.queue.push(arguments);},s.version='1.1',s.queue=[],u=t.createElement(n),
             u.async=!0,u.src='https://static.ads-twitter.com/uwt.js',
             a=t.getElementsByTagName(n)[0],a.parentNode.insertBefore(u,a))}(window,document,'script');
             twq('config','${config.xPixelId}');`
          );
        }
      })
      .catch(() => {
        // marketing pixels must never affect the site
      })
      .finally(() => {
        // Even a failed boot must not drop funnel events — flushing marks
        // pixels ready so later events fire into whatever did load.
        flushPixelBacklog();
      });
}

export default function Pixels() {
  useEffect(() => {
    // Marketing trackers load only after the visitor accepts cookies.
    // If they accept during this session, the banner's event boots them
    // immediately — no reload, no lost attribution on the landing page.
    if (hasConsent()) {
      bootPixels();
      return;
    }
    const onConsent = () => bootPixels();
    window.addEventListener("kreebz:consent", onConsent, { once: true });
    return () => window.removeEventListener("kreebz:consent", onConsent);
  }, []);

  return null;
}
