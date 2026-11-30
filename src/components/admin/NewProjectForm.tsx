"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, X } from "lucide-react";

export default function NewProjectForm() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [summary, setSummary] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || saving) return;
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), location: location.trim() || undefined, summary: summary.trim() || undefined }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error ?? "Failed to create project");
        setSaving(false);
        return;
      }
      router.push(`/admin/projects/${data.slug}`);
      router.refresh();
    } catch {
      setError("Network error — try again");
      setSaving(false);
    }
  };

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-2 bg-neutral-900 text-white px-5 py-3 rounded-lg text-sm font-medium hover:bg-neutral-700 transition-colors"
      >
        <Plus className="w-4 h-4" /> New project
      </button>
    );
  }

  return (
    <form onSubmit={submit} className="bg-white border border-neutral-200 rounded-xl p-5 sm:p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-neutral-900">New project</h2>
        <button type="button" onClick={() => setOpen(false)} className="p-2 text-neutral-400 hover:text-neutral-900" aria-label="Close">
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="space-y-2">
        <label className="text-xs uppercase tracking-wider text-neutral-400">Project name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. The Marina Residences"
          className="w-full bg-white border border-neutral-300 focus:border-neutral-900 rounded-lg px-4 py-3 text-neutral-900 transition-colors"
          autoFocus
        />
      </div>
      <div className="space-y-2">
        <label className="text-xs uppercase tracking-wider text-neutral-400">Location</label>
        <input
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="e.g. Banana Island, Ikoyi"
          className="w-full bg-white border border-neutral-300 focus:border-neutral-900 rounded-lg px-4 py-3 text-neutral-900 transition-colors"
        />
      </div>
      <div className="space-y-2">
        <label className="text-xs uppercase tracking-wider text-neutral-400">Summary <span className="normal-case text-neutral-300">(optional)</span></label>
        <textarea
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          rows={3}
          placeholder="One or two sentences shown on the project page"
          className="w-full bg-white border border-neutral-300 focus:border-neutral-900 rounded-lg px-4 py-3 text-neutral-900 transition-colors resize-none"
        />
      </div>
      {error ? <p className="text-sm text-red-500">{error}</p> : null}
      <button
        type="submit"
        disabled={!name.trim() || saving}
        className="w-full sm:w-auto inline-flex justify-center items-center gap-2 bg-neutral-900 text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-neutral-700 transition-colors disabled:opacity-40"
      >
        {saving ? "Creating…" : "Create project"}
      </button>
    </form>
  );
}
