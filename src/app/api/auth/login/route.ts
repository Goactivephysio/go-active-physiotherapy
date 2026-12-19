import { NextResponse, type NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { AdminUser } from "@/lib/models";
import { sameOrigin } from "@/lib/auth";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { SESSION_COOKIE, cookieOptions, signSession } from "@/lib/session";
import { verifyTurnstile } from "@/lib/turnstile";

export const runtime = "nodejs";
const Body = z.object({ email: z.string().email().max(200), password: z.string().min(1).max(200), turnstileToken: z.string().max(2048).optional() });

export async function POST(req: NextRequest) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "Invalid origin" }, { status: 403 });
  if (!rateLimit(`login:${clientIp(req)}`, 8, 15 * 60_000)) return NextResponse.json({ error: "Too many attempts. Try again in 15 minutes." }, { status: 429 });
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid email or password" }, { status: 400 });
  if (!(await verifyTurnstile(parsed.data.turnstileToken, clientIp(req)))) return NextResponse.json({ error: "Verification failed. Please try again." }, { status: 400 });
  const email = parsed.data.email.toLowerCase();
  try {
    await connectDB();
    // Bootstrap the first admin from environment variables (no public registration).
    if ((await AdminUser.estimatedDocumentCount()) === 0) {
      const envEmail = process.env.ADMIN_EMAIL?.toLowerCase(), envPass = process.env.ADMIN_INITIAL_PASSWORD;
      if (envEmail && envPass && envPass.length >= 10) {
        await AdminUser.create({ email: envEmail, name: "Administrator", passwordHash: await bcrypt.hash(envPass, 12) });
      }
    }
    const user = await AdminUser.findOne({ email }).select("+passwordHash");
    const ok = user && (await bcrypt.compare(parsed.data.password, user.get("passwordHash")));
    if (!ok) return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    user.set("lastLoginAt", new Date());
    await user.save();
    const res = NextResponse.json({ ok: true });
    res.cookies.set(SESSION_COOKIE, await signSession({ sub: String(user._id), email }), cookieOptions);
    return res;
  } catch (e) {
    console.error("[login]", (e as Error).message);
    return NextResponse.json({ error: "Login is temporarily unavailable" }, { status: 500 });
  }
}
