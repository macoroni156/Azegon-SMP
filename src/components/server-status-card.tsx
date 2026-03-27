"use client";

import { useEffect, useMemo, useState } from "react";

type StatusState = {
  online: boolean;
  playersOnline: number;
  maxPlayers: number;
  serverVersion: string;
  checkedAt: string;
};

export function ServerStatusCard({
  host,
  port,
  versionText,
  discordUrl,
}: {
  host: string;
  port: number;
  versionText: string;
  discordUrl: string;
}) {
  const [status, setStatus] = useState<StatusState>({
    online: false,
    playersOnline: 0,
    maxPlayers: 0,
    serverVersion: versionText,
    checkedAt: "",
  });
  const [loading, setLoading] = useState(true);

  const serverAddress = useMemo(() => `${host}:${port}`, [host, port]);

  useEffect(() => {
    let mounted = true;

    async function load() {
      try {
        const res = await fetch("/api/status", { cache: "no-store" });
        const next = (await res.json()) as StatusState;
        if (mounted) {
          setStatus(next);
          setLoading(false);
        }
      } catch {
        if (mounted) setLoading(false);
      }
    }

    void load();
    const interval = setInterval(load, 30000);
    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, []);

  return (
    <aside className="rounded-3xl border border-white/10 bg-black/35 p-6 backdrop-blur-md">
      <h3 className="text-2xl font-bold">Live Server Status</h3>
      <p className="mt-2 text-sm text-zinc-200">Address: {serverAddress}</p>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs uppercase tracking-widest text-zinc-300">Status</p>
          <p className={`mt-1 text-lg font-extrabold ${status.online ? "text-emerald-300" : "text-rose-300"}`}>
            {loading ? "Checking..." : status.online ? "Online" : "Offline"}
          </p>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs uppercase tracking-widest text-zinc-300">Players</p>
          <p className="mt-1 text-lg font-extrabold text-cyan-200">
            {loading ? "..." : `${status.playersOnline}/${status.maxPlayers || "?"}`}
          </p>
        </div>
      </div>

      <p className="mt-3 text-xs text-zinc-300">
        Version: {status.serverVersion || versionText} {status.checkedAt ? `• Updated ${new Date(status.checkedAt).toLocaleTimeString()}` : ""}
      </p>

      <a
        href={discordUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-block rounded-xl px-4 py-2 text-sm font-semibold text-black"
        style={{ background: "linear-gradient(135deg, var(--brand-secondary), var(--brand-accent))" }}
      >
        Join Discord
      </a>
    </aside>
  );
}

