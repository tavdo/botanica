const COOKIE_NAME = "botanica_admin";
const SESSION_MAX_AGE = 60 * 60 * 24 * 7;

function getSecret(): string {
  return process.env.ADMIN_PASSWORD || "botanica-dev-secret";
}

async function hmacHex(payload: string, secret: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(payload));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function createAdminSession(): Promise<string> {
  const expires = Date.now() + SESSION_MAX_AGE * 1000;
  const payload = `admin:${expires}`;
  const sig = await hmacHex(payload, getSecret());
  return `${payload}.${sig}`;
}

export async function verifyAdminSession(
  token: string | undefined
): Promise<boolean> {
  if (!token) return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;

  const expected = await hmacHex(payload, getSecret());
  if (sig.length !== expected.length) return false;

  let match = true;
  for (let i = 0; i < sig.length; i++) {
    if (sig[i] !== expected[i]) match = false;
  }
  if (!match) return false;

  const expires = parseInt(payload.split(":")[1], 10);
  return !isNaN(expires) && Date.now() < expires;
}

export function verifyAdminPassword(password: string): boolean {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return password === "admin";
  return password === expected;
}

export { COOKIE_NAME, SESSION_MAX_AGE };
