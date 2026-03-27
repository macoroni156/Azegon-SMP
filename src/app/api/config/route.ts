import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { loadSiteConfig, saveSiteConfig } from "@/lib/config";
import { getAdminCookieName, verifyAdminSessionToken } from "@/lib/auth";
import { SiteConfigSchema } from "@/lib/site-config";

async function isAuthed() {
  const cookieStore = await cookies();
  const token = cookieStore.get(getAdminCookieName())?.value;
  return verifyAdminSessionToken(token);
}

export async function GET() {
  const config = await loadSiteConfig();
  return NextResponse.json(config);
}

export async function PUT(request: Request) {
  if (!(await isAuthed())) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const raw = (await request.json()) as unknown;
    const validated = SiteConfigSchema.parse(raw);
    await saveSiteConfig(validated);
    return NextResponse.json({ ok: true, config: validated });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid config payload" }, { status: 400 });
  }
}

