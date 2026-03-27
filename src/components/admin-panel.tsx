"use client";

import { useMemo, useState } from "react";
import type { SiteConfig } from "@/lib/site-config";

export function AdminPanel({ initialConfig }: { initialConfig: SiteConfig }) {
  const [password, setPassword] = useState("");
  const [authed, setAuthed] = useState(false);
  const [config, setConfig] = useState<SiteConfig>(initialConfig);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const serverAddress = useMemo(
    () => `${config.server.host}:${config.server.port}`,
    [config.server.host, config.server.port],
  );

  async function login() {
    setMessage("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (!res.ok) {
      setMessage("Login failed. Check password.");
      return;
    }
    setAuthed(true);
    setMessage("Logged in. You can now save changes.");
  }

  async function save() {
    setSaving(true);
    setMessage("");
    const res = await fetch("/api/config", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(config),
    });
    const data = (await res.json()) as { ok?: boolean; error?: string };
    setSaving(false);
    if (!res.ok || !data.ok) {
      setMessage(data.error ?? "Failed to save.");
      return;
    }
    setMessage("Saved successfully.");
  }

  async function uploadHero(file: File) {
    if (!authed) {
      setMessage("Login first to upload images.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/admin/upload", { method: "POST", body: formData });
    const data = (await res.json()) as { ok?: boolean; path?: string; error?: string };
    if (!res.ok || !data.ok || !data.path) {
      setMessage(data.error ?? "Upload failed.");
      return;
    }

    setConfig((prev) => ({
      ...prev,
      images: { ...prev.images, hero: data.path },
      hero: { ...prev.hero, heroImage: data.path },
    }));
    setMessage("Image uploaded. Save to publish.");
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-5xl p-6 text-white">
      <div className="rounded-2xl border border-white/10 bg-black/30 p-6">
        <h1 className="text-3xl font-black">Azegon SMP Admin Panel</h1>
        <p className="mt-2 text-sm text-zinc-300">Edit text, colors, server address, links, and images.</p>
        <div className="mt-5 flex flex-wrap items-end gap-3">
          <div>
            <label className="block text-xs uppercase tracking-widest text-zinc-300">Admin Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 rounded-lg border border-white/20 bg-black/30 px-3 py-2" />
          </div>
          <button onClick={login} className="rounded-lg px-4 py-2 font-semibold text-black" style={{ background: "linear-gradient(135deg, var(--brand-primary), var(--brand-accent))" }}>Login</button>
          <button onClick={save} disabled={!authed || saving} className="rounded-lg border border-white/25 bg-white/10 px-4 py-2 font-semibold disabled:opacity-50">{saving ? "Saving..." : "Save All Changes"}</button>
          <span className="text-sm text-zinc-200">{message}</span>
        </div>
      </div>

      <section className="mt-6 grid gap-6 md:grid-cols-2">
        <EditorField label="Site Name" value={config.siteName} onChange={(value) => setConfig({ ...config, siteName: value })} />
        <EditorField label="Tagline" value={config.tagline} onChange={(value) => setConfig({ ...config, tagline: value })} />
        <EditorField label="Discord URL" value={config.discordUrl} onChange={(value) => setConfig({ ...config, discordUrl: value })} />
        <EditorField label="Server Host" value={config.server.host} onChange={(value) => setConfig({ ...config, server: { ...config.server, host: value } })} />
        <EditorField label="Server Port" type="number" value={String(config.server.port)} onChange={(value) => setConfig({ ...config, server: { ...config.server, port: Number(value || 25565) } })} />
        <EditorField label="Hero Title" value={config.hero.title} onChange={(value) => setConfig({ ...config, hero: { ...config.hero, title: value } })} />
        <EditorField label="Hero Subtitle" value={config.hero.subtitle} onChange={(value) => setConfig({ ...config, hero: { ...config.hero, subtitle: value } })} />
        <EditorField label="Primary CTA Text" value={config.hero.primaryCtaText} onChange={(value) => setConfig({ ...config, hero: { ...config.hero, primaryCtaText: value } })} />
        <EditorField label="Secondary CTA Text" value={config.hero.secondaryCtaText} onChange={(value) => setConfig({ ...config, hero: { ...config.hero, secondaryCtaText: value } })} />
        <EditorField label="Primary Color" value={config.colors.primary} onChange={(value) => setConfig({ ...config, colors: { ...config.colors, primary: value } })} />
        <EditorField label="Secondary Color" value={config.colors.secondary} onChange={(value) => setConfig({ ...config, colors: { ...config.colors, secondary: value } })} />
        <EditorField label="Accent Color" value={config.colors.accent} onChange={(value) => setConfig({ ...config, colors: { ...config.colors, accent: value } })} />
        <EditorField label="Background Tint" value={config.colors.backgroundTint} onChange={(value) => setConfig({ ...config, colors: { ...config.colors, backgroundTint: value } })} />

        <div className="md:col-span-2 rounded-xl border border-white/10 bg-black/30 p-4">
          <label className="text-xs uppercase tracking-widest text-zinc-300">About Text</label>
          <textarea value={config.aboutText} onChange={(e) => setConfig({ ...config, aboutText: e.target.value })} rows={6} className="mt-2 w-full rounded-lg border border-white/20 bg-black/40 p-3" />
        </div>

        <div className="md:col-span-2 rounded-xl border border-white/10 bg-black/30 p-4">
          <label className="text-xs uppercase tracking-widest text-zinc-300">Footer Text</label>
          <input value={config.footerText} onChange={(e) => setConfig({ ...config, footerText: e.target.value })} className="mt-2 w-full rounded-lg border border-white/20 bg-black/40 p-3" />
        </div>

        <div className="md:col-span-2 rounded-xl border border-white/10 bg-black/30 p-4">
          <label className="text-xs uppercase tracking-widest text-zinc-300">Feature Cards (JSON)</label>
          <textarea rows={8} value={JSON.stringify(config.features, null, 2)} onChange={(e) => { try { setConfig({ ...config, features: JSON.parse(e.target.value) as SiteConfig["features"] }); } catch {} }} className="mt-2 w-full rounded-lg border border-white/20 bg-black/40 p-3 font-mono text-sm" />
        </div>

        <div className="md:col-span-2 rounded-xl border border-white/10 bg-black/30 p-4">
          <label className="text-xs uppercase tracking-widest text-zinc-300">FAQ (JSON)</label>
          <textarea rows={8} value={JSON.stringify(config.faq, null, 2)} onChange={(e) => { try { setConfig({ ...config, faq: JSON.parse(e.target.value) as SiteConfig["faq"] }); } catch {} }} className="mt-2 w-full rounded-lg border border-white/20 bg-black/40 p-3 font-mono text-sm" />
        </div>

        <div className="md:col-span-2 rounded-xl border border-white/10 bg-black/30 p-4">
          <label className="text-xs uppercase tracking-widest text-zinc-300">Hero Image Upload</label>
          <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={(e) => { const file = e.target.files?.[0]; if (file) void uploadHero(file); }} className="mt-2 block w-full text-sm" />
          <p className="mt-2 text-xs text-zinc-300">Current hero image: {config.images.hero || "/hero-default.svg"} | Server: {serverAddress}</p>
        </div>
      </section>
    </main>
  );
}

function EditorField({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: "text" | "number";
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-black/30 p-4">
      <label className="text-xs uppercase tracking-widest text-zinc-300">{label}</label>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} className="mt-2 w-full rounded-lg border border-white/20 bg-black/40 p-3" />
    </div>
  );
}

