"use client";

import { useState } from "react";
import Navigation from "@/components/Navigation";
import AuthShell, { AuthField, AuthFooterLink } from "@/components/auth/AuthShell";
import { Suspense } from "react";
import { Loader2 } from "lucide-react";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to register");
      }

      // No auto sign-in: probing signIn right after registering would reveal
      // whether the email was newly created vs already registered. Show a
      // neutral confirmation — identical for every outcome.
      setDone(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-white flex flex-col font-sans">
      <Suspense fallback={null}>
        <Navigation />
      </Suspense>
      <AuthShell
        headlineRoman="Create your account."
        headlineItalic="Save homes, track enquiries, reach one principal."
      >
        {done ? (
          <div role="status" aria-live="polite">
            <span className="block h-0.5 w-8 bg-[#f96300] mb-6" aria-hidden="true" />
            <h2 className="font-editorial font-light text-3xl text-black">
              Check your details, then sign in.
            </h2>
            <p className="text-black/60 mt-4 text-sm leading-relaxed">
              If the account was created, you can now sign in with your email and
              password. Saved residences and enquiries will follow you across devices.
            </p>
            <a
              href="/login"
              className="mt-8 inline-block bg-[#f96300] hover:bg-black text-white font-medium py-3.5 px-8 transition-colors"
            >
              Continue to sign in
            </a>
          </div>
        ) : (
          <>
            <h2 className="font-editorial font-light text-3xl text-black">Register</h2>
            <p className="text-black/55 mt-2 mb-8 text-sm">
              Save residences and track every enquiry in one place.
            </p>

            {error && (
              <div className="border-l-2 border-[#c13515] bg-[#c13515]/[0.06] text-[#c13515] px-4 py-3 text-sm mb-6" role="alert">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <AuthField
                label="Full name"
                type="text"
                autoComplete="name"
                disabled={loading}
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
              />

              <AuthField
                label="Email address"
                type="email"
                autoComplete="email"
                disabled={loading}
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />

              <AuthField
                label="Password"
                type="password"
                autoComplete="new-password"
                disabled={loading}
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="8 characters minimum"
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#f96300] hover:bg-black text-white font-medium py-3.5 px-4 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed mt-2"
              >
                {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
                {loading ? "Creating account..." : "Create account"}
              </button>
            </form>

            <AuthFooterLink
              prompt="Already have an account?"
              href="/login"
              label="Sign in"
            />
          </>
        )}
      </AuthShell>
    </main>
  );
}
