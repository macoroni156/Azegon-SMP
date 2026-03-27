import { NextResponse } from "next/server";
import getStatus from "minecraft-server-status";
import { loadSiteConfig } from "@/lib/config";

type McapiResponse = {
  online?: boolean;
  players?: {
    now?: number;
    max?: number;
  };
  server?: {
    name?: string;
  };
  motd?: string;
};

function fetchServerStatus(host: string, port: number) {
  return new Promise<McapiResponse>((resolve, reject) => {
    let settled = false;

    const timeout = setTimeout(() => {
      if (!settled) {
        settled = true;
        reject(new Error("Status timeout"));
      }
    }, 8000);

    try {
      getStatus(host, port, (response) => {
        if (settled) return;
        settled = true;
        clearTimeout(timeout);
        resolve(response as McapiResponse);
      });
    } catch (error) {
      if (!settled) {
        settled = true;
        clearTimeout(timeout);
        reject(error);
      }
    }
  });
}

export async function GET() {
  try {
    const config = await loadSiteConfig();
    const status = await fetchServerStatus(config.server.host, config.server.port);

    const online = Boolean(status.online);
    const playersOnline = Number(status.players?.now ?? 0);
    const maxPlayers = Number(status.players?.max ?? 0);
    const serverVersion = status.server?.name ?? "1.21+";

    return NextResponse.json({
      online,
      playersOnline,
      maxPlayers,
      serverVersion,
      motd: status.motd ?? "",
      checkedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      {
        online: false,
        playersOnline: 0,
        maxPlayers: 0,
        serverVersion: "1.21+",
        motd: "",
        checkedAt: new Date().toISOString(),
      },
      { status: 200 },
    );
  }
}

