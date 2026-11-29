"use client";

import { useState } from "react";

/**
 * Quiet editorial signup strip — "be told first when something new lists".
 * Single email field with an interest select; no box-in-box card chrome.
 */
export default function ListingAlertSignup() {
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState("everything");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state === "loading") return;
    setState("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/alerts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          interest,
          website: (new FormData(e.currentTarget).get("website") as string) ?? "",
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setErrorMsg(data?.error || "Something went wrong — try again.");
        setState("error");
        return;
      }
      setState("done");
    } catch {
      setErrorMsg("Network error — try again.");
      setState("error");
    }
  };

  if (state === "done") {
    return (
      <div className="border-t border-border py-10">
        <p className="font-serif font-light text-2xl text-off-white">You&apos;re on the list.</p>
        <p className="mt-2 text-sm text-muted">We&apos;ll write only when something genuinely new lists — never noise.</p>
      </div>
    );
  }

  return (
    <div className="border-t border-border py-10">
      <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
        <div>
          <h2 className="font-serif font-light text-2xl lg:text-3xl text-off-white leading-snug">
            The best homes never stay listed long.
          </h2>
          <p className="mt-2 text-sm text-muted">Leave your email — be told first when something new lists.</p>
        </div>
        <form onSubmit={submit} className="flex flex-col sm:flex-row gap-3">
          <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
          <select
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            className="bg-transparent border border-border px-4 py-3 text-sm text-off-white focus:border-off-white outline-none transition-colors"
            aria-label="What are you looking for"
          >
            <option value="everything">Everything</option>
            <option value="buying">Buying</option>
            <option value="leasing">Leasing</option>
            <option value="investing">Investing</option>
          </select>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email"
            className="flex-1 bg-transparent border border-border px-4 py-3 text-sm text-off-white placeholder:text-muted focus:border-off-white outline-none transition-colors"
          />
          <button
            type="submit"
            disabled={state === "loading"}
            className="bg-gold text-ink-fixed text-sm font-medium px-6 py-3 hover:bg-gold-hover transition-colors disabled:opacity-60"
          >
            {state === "loading" ? "Joining…" : "Notify me"}
          </button>
        </form>
      </div>
      {state === "error" && <p className="mt-3 text-sm text-red-500">{errorMsg}</p>}
    </div>
  );
}
