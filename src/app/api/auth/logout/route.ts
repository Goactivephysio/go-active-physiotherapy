import { NextResponse, type NextRequest } from "next/server";
import { sameOrigin } from "@/lib/auth";
import { SESSION_COOKIE, cookieOptions } from "@/lib/session";

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "Invalid origin" }, { status: 403 });
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, "", { ...cookieOptions, maxAge: 0 });
  return res;
}
