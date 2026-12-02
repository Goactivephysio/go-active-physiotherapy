import { NextResponse, type NextRequest } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { SiteSettings } from "@/lib/models";
import { loadSettingsRaw } from "@/lib/data";
import { dbError, invalidate } from "@/lib/admin-api";
import { cleanupUploads } from "@/lib/uploads";

export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  const denied = await requireAdmin(req); if (denied) return denied;
  return NextResponse.json({ settings: await loadSettingsRaw() }, { headers: { "Cache-Control": "no-store" } });
}

export async function PUT(req: NextRequest) {
  const denied = await requireAdmin(req); if (denied) return denied;
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object" || Array.isArray(body) || JSON.stringify(body).length > 200_000) {
    return NextResponse.json({ error: "Invalid settings" }, { status: 400 });
  }
  try {
    await connectDB();
    const prev = await loadSettingsRaw();
    await SiteSettings.updateOne({ key: "site" }, { $set: { data: body } }, { upsert: true });
    const oldImgs = [prev.logoUrl, prev.hero.image, prev.about.image, prev.seo.ogImage];
    await cleanupUploads(oldImgs);
    invalidate("settings");
    return NextResponse.json({ ok: true });
  } catch (e) { return dbError(e); }
}
