import crypto from "crypto";

const ADMIN_PASSWORD = "Hope3434";
const ADMIN_COOKIE_NAME = "azegon_admin";

function base64url(input: string) {
  return Buffer.from(input).toString("base64url");
}

function unbase64url(input: string) {
  return Buffer.from(input, "base64url").toString("utf8");
}

function getSessionSecret() {
  return process.env.ADMIN_SESSION_SECRET ?? "azegon_dev_session_secret_change_me";
}

export function isValidAdminPassword(password: string) {
  // Password is defined by the user request.
  // In production, move this to an environment variable.
  return password === ADMIN_PASSWORD;
}

export function createAdminSessionToken(daysValid = 1) {
  const payload = {
    sub: "admin",
    exp: Date.now() + daysValid * 24 * 60 * 60 * 1000,
  };

  const payloadJson = JSON.stringify(payload);
  const payloadEnc = base64url(payloadJson);

  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payloadEnc)
    .digest("base64url");

  return `${payloadEnc}.${sig}`;
}

export function verifyAdminSessionToken(token?: string | null) {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length !== 2) return false;

  const [payloadEnc, sig] = parts;
  const expectedSig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payloadEnc)
    .digest("base64url");
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expectedSig))) {
    return false;
  }

  try {
    const payloadRaw = unbase64url(payloadEnc);
    const payload = JSON.parse(payloadRaw) as { exp?: number; sub?: string };
    if (payload.sub !== "admin") return false;
    if (!payload.exp || payload.exp < Date.now()) return false;
    return true;
  } catch {
    return false;
  }
}

export function getAdminCookieName() {
  return ADMIN_COOKIE_NAME;
}

