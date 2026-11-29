"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import Navigation from "@/components/Navigation";
import AuthShell, { AuthField, AuthFooterLink } from "@/components/auth/AuthShell";
import { Suspense } from "react";
import { Loader2 } from "lucide-react";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const searchParams = useSearchParams();
  const justRegistered = searchParams.get("registered") === "1";
  const callbackUrl = searchParams.get("callbackUrl") ?? "/account";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    setError("");

    try {
      const result = await signIn("credentials", {
        redirect: false,
        email,
        password,
      });

      if (result?.error) {
        setError("Invalid email or password");
        setLoading(false);
      } else {
        // Full document navigation: guarantees the fresh session cookie is
        // sent and avoids stale client-side router cache after sign-in.
        // URL-parse the callback so backslash tricks ("/\\evil.com" parses
        // as protocol-relative) can’t smuggle an external redirect through.
        let target = "/account";
        try {
          const url = new URL(callbackUrl, window.location.origin);
          if (url.origin === window.location.origin) {
            target = url.pathname + url.search + url.hash;
          }
        } catch {
          // malformed input — fall through to the default
        }
        // Admins land on the admin dashboard regardless of where they started;
        // everyone else continues to their account or original destination.
        try {
          const sessionRes = await fetch("/api/auth/session");
          const session = await sessionRes.json();
          if (session?.user?.role === "ADMIN") {
            target = "/admin";
          }
        } catch {
          // session lookup failed — keep the default target
        }
        window.location.assign(target);
      }
    } catch {
      setError("Sign-in failed. Check your connection and try again.");
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-white flex flex-col font-sans">
      <Suspense fallback={null}>
        <Navigation />
      </Suspense>
      <AuthShell
        headlineRoman="Welcome back."
        headlineItalic="Your file is where you left it."
      >
        <h2 className="font-editorial font-light text-3xl text-black">Sign in</h2>
        <p className="text-black/55 mt-2 mb-8 text-sm">
          Access saved residences, enquiries and your principal&apos;s line.
        </p>

        {justRegistered && (
          <div className="border-l-2 border-[#f96300] bg-black/[0.03] text-black/80 px-4 py-3 text-sm mb-6">
            If your account was created, you can sign in below.
          </div>
        )}

        {error && (
          <div className="border-l-2 border-[#c13515] bg-[#c13515]/[0.06] text-[#c13515] px-4 py-3 text-sm mb-6" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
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
            autoComplete="current-password"
            disabled={loading}
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#f96300] hover:bg-black text-white font-medium py-3.5 px-4 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed mt-2"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <AuthFooterLink
          prompt="Don't have an account?"
          href="/register"
          label="Create one"
        />
      </AuthShell>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
