"use client";

import { useEffect, useState } from "react";

type Consent = "true" | "false" | null;

/**
 * Working cookie-preference controls for the Cookie Policy page.
 * Accepting boots the marketing pixels in-session (no reload needed);
 * declining stops future tracking — already-loaded scripts cannot be
 * unloaded, so a decline takes full effect on the next page load.
 */
export default function CookiePreferencesControls() {
  const [consent, setConsent] = useState<Consent | undefined>(undefined);

  useEffect(() => {
    // Hydration-safe: the server never knows the stored choice, so the
    // controls render only after mount. Deferred so the effect body stays
    // subscription-style rather than a synchronous cascading setState.
    const timer = setTimeout(() => {
      setConsent(localStorage.getItem("kreebz_cookie_consent") as Consent);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  if (consent === undefined) return null;

  const choose = (value: "true" | "false") => {
    localStorage.setItem("kreebz_cookie_consent", value);
    setConsent(value);
    if (value === "true") {
      window.dispatchEvent(new Event("kreebz:consent"));
    }
  };

  return (
    <div className="border border-border p-6 md:p-8 mb-12">
      <p className="text-sm text-muted mb-1">Your current choice</p>
      <p className="text-lg text-off-white mb-6">
        {consent === "true"
          ? "Analytics cookies accepted"
          : consent === "false"
            ? "Analytics cookies declined"
            : "No choice made yet"}
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={() => choose("true")}
          className={`px-6 py-3 text-sm font-medium transition-colors ${
            consent === "true"
              ? "bg-gold text-ink-fixed"
              : "border border-white/25 text-white hover:border-white"
          }`}
        >
          Accept analytics cookies
        </button>
        <button
          onClick={() => choose("false")}
          className={`px-6 py-3 text-sm font-medium transition-colors ${
            consent === "false"
              ? "bg-gold text-ink-fixed"
              : "border border-white/25 text-white hover:border-white"
          }`}
        >
          Decline analytics cookies
        </button>
      </div>
      {consent === "false" && (
        <p className="text-xs text-muted mt-4">
          No further activity is tracked from this moment. Scripts already
          loaded in this tab are fully gone on your next page load.
        </p>
      )}
    </div>
  );
}
