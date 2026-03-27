import { NextResponse } from "next/server";
import {
  createAdminSessionToken,
  getAdminCookieName,
  isValidAdminPassword,
} from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { password?: string };
    const password = body.password ?? "";

    if (!isValidAdminPassword(password)) {
      return NextResponse.json({ ok: false, error: "Invalid password." }, { status: 401 });
    }

    const token = createAdminSessionToken(2);
    const response = NextResponse.json({ ok: true });
    response.cookies.set(getAdminCookieName(), token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 2,
    });

    return response;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }
}

