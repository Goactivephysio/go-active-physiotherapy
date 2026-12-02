import "server-only";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

export function invalidate(tag: string) {
  revalidateTag(tag, { expire: 0 });
  revalidatePath("/", "layout");
}

const BLOCKED = new Set(["_id", "__v", "createdAt", "updatedAt"]);
export function clean(body: unknown) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  const out = Object.fromEntries(Object.entries(body).filter(([k]) => !BLOCKED.has(k) && !k.startsWith("$")));
  for (const k of ["content", "body"]) if (typeof out[k] === "string") out[k] = sanitizeHtml(out[k] as string);
  return out;
}

/** Defence-in-depth for admin-authored HTML: strip scripts, embeds, inline handlers and javascript: URLs. */
export function sanitizeHtml(html: string) {
  return html
    .replace(/<\s*(script|style|iframe|object|embed|form|meta|link)[\s\S]*?(<\s*\/\s*\1\s*>|\/?>)/gi, "")
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/(href|src)\s*=\s*("|')\s*javascript:[^"']*\2/gi, '$1="#"');
}

export function dbError(e: unknown) {
  const err = e as { code?: number; name?: string; message?: string };
  if (err.code === 11000) return NextResponse.json({ error: "That slug is already in use" }, { status: 409 });
  if (err.name === "ValidationError" || err.name === "CastError") return NextResponse.json({ error: err.message }, { status: 400 });
  console.error("[admin]", e);
  return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
}
