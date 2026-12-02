// Edge-safe session helpers (used by proxy.ts and server code).
import { SignJWT, jwtVerify } from "jose";

export const SESSION_COOKIE = "ga_admin";
export const SESSION_TTL = 60 * 60 * 8; // 8 hours

const key = () => {
  const s = process.env.AUTH_SECRET;
  if (!s || s.length < 32) throw new Error("AUTH_SECRET must be set (32+ chars)");
  return new TextEncoder().encode(s);
};

export type Session = { sub: string; email: string };

export async function signSession(s: Session) {
  return new SignJWT({ email: s.email }).setProtectedHeader({ alg: "HS256" }).setSubject(s.sub)
    .setIssuedAt().setExpirationTime(`${SESSION_TTL}s`).sign(key());
}

export async function verifySession(token?: string): Promise<Session | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, key(), { algorithms: ["HS256"] });
    return { sub: String(payload.sub), email: String(payload.email) };
  } catch { return null; }
}

export const cookieOptions = {
  httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict" as const, path: "/", maxAge: SESSION_TTL,
};
