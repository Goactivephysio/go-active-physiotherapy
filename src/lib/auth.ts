import "server-only";
import { cookies } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, verifySession } from "./session";

export async function getAdmin() {
  const jar = await cookies();
  return verifySession(jar.get(SESSION_COOKIE)?.value);
}

/** Same-origin check for state-changing requests (CSRF defence on top of SameSite=strict). */
export function sameOrigin(req: NextRequest) {
  if (req.method === "GET" || req.method === "HEAD") return true;
  const origin = req.headers.get("origin");
  if (!origin) return false;
  try { return new URL(origin).host === req.headers.get("host"); } catch { return false; }
}

/** Guard for admin route handlers. Returns a response on failure, or null when allowed. */
export async function requireAdmin(req: NextRequest) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "Invalid origin" }, { status: 403 });
  const s = await getAdmin();
  if (!s) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return null;
}
