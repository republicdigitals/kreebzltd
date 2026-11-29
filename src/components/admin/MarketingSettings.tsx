"use client";

import { useState, useEffect } from "react";
import { Save, Loader2, Check } from "lucide-react";

const INPUT_CLASS =
  "w-full bg-obsidian border border-border rounded-none px-4 py-2 text-off-white focus:outline-none focus:border-gold transition-colors";

type MarketingForm = {
  gaId: string;
  metaPixelId: string;
  tiktokPixelId: string;
  xPixelId: string;
  xEventLead: string;
  resendFrom: string;
};

const FIELDS: Array<{
  key: keyof MarketingForm;
  label: string;
  placeholder: string;
  hint: string;
}> = [
  {
    key: "metaPixelId",
    label: "Meta pixel ID",
    placeholder: "1234567890123456",
    hint: "Meta Events Manager → Data sources → your pixel → Settings. Powers Instagram and Facebook ad attribution.",
  },
  {
    key: "tiktokPixelId",
    label: "TikTok pixel ID",
    placeholder: "C4AB8D2E1F…",
    hint: "TikTok Ads Manager → Tools → Events → Web events. Uppercase letters and numbers.",
  },
  {
    key: "xPixelId",
    label: "X pixel ID",
    placeholder: "oab12",
    hint: "X Ads → Tools → Events manager. Lowercase letters and numbers.",
  },
  {
    key: "xEventLead",
    label: "X lead event ID (optional)",
    placeholder: "tw-oab12-cd345",
    hint: "Only needed for X conversion tracking: create a 'lead' conversion event in X Ads and paste its ID here.",
  },
  {
    key: "gaId",
    label: "Google Analytics ID",
    placeholder: "G-XXXXXXXXXX",
    hint: "Optional with social-only campaigns, but free and useful: Google Analytics → Admin → Data streams.",
  },
  {
    key: "resendFrom",
    label: "Notification sender address",
    placeholder: "Kreebz Alerts <alerts@kreebzltd.com>",
    hint: "The address lead alerts come from. Must match a domain verified in Resend.",
  },
];

export default function MarketingSettings() {
  const [form, setForm] = useState<MarketingForm>({
    gaId: "",
    metaPixelId: "",
    tiktokPixelId: "",
    xPixelId: "",
    xEventLead: "",
    resendFrom: "",
  });
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/admin/tracking", { credentials: "same-origin" })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data) => {
        setForm({
          gaId: data.gaId ?? "",
          metaPixelId: data.metaPixelId ?? "",
          tiktokPixelId: data.tiktokPixelId ?? "",
          xPixelId: data.xPixelId ?? "",
          xEventLead: data.xEventLead ?? "",
          resendFrom: data.resendFrom ?? "",
        });
        setLoading(false);
      })
      .catch(() => {
        setLoadFailed(true);
        setLoading(false);
      });
  }, []);

  const save = async () => {
    setSaveState("saving");
    setError(null);
    try {
      const res = await fetch("/api/admin/tracking", {
        method: "PUT",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error || `${res.status}`);
      }
      setSaveState("saved");
      setTimeout(() => setSaveState("idle"), 2500);
    } catch (err) {
      setError(`Save failed. ${err}`);
      setSaveState("error");
      setTimeout(() => setSaveState("idle"), 3000);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center gap-3 text-muted py-8">
        <Loader2 size={18} className="animate-spin" /> Loading marketing settings…
      </div>
    );
  }

  // Never render the form when values are unknown — saving a blank form
  // would delete every configured pixel.
  if (loadFailed) {
    return (
      <div className="py-8 space-y-3">
        <p className="text-sm text-red-400">Could not load current marketing settings.</p>
        <button
          onClick={() => window.location.reload()}
          className="text-sm text-gold hover:underline"
        >
          Reload the page to try again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <p className="text-sm text-muted leading-relaxed">
        Paste each pixel ID once here. The pixels load on every page within a minute of saving —
        no redeploy, no developer. Lead events (enquiry submitted, WhatsApp tapped) are already
        wired to flow into Meta and TikTok automatically.
      </p>

      {FIELDS.map(({ key, label, placeholder, hint }) => (
        <div key={key}>
          <label className="text-sm font-medium text-off-white block mb-2">{label}</label>
          <input
            className={INPUT_CLASS}
            value={form[key]}
            placeholder={placeholder}
            onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
            spellCheck={false}
            autoComplete="off"
          />
          <p className="text-xs text-muted mt-1.5">{hint}</p>
        </div>
      ))}

      {error && <p className="text-sm text-red-400">{error}</p>}

      <button
        onClick={save}
        disabled={saveState === "saving"}
        className="inline-flex items-center gap-2 bg-gold text-black px-6 py-2.5 text-sm font-semibold hover:bg-gold-light transition-colors disabled:opacity-60"
      >
        {saveState === "saving" ? (
          <Loader2 size={15} className="animate-spin" />
        ) : saveState === "saved" ? (
          <Check size={15} />
        ) : (
          <Save size={15} />
        )}
        {saveState === "saved" ? "Saved" : "Save marketing settings"}
      </button>
    </div>
  );
}
