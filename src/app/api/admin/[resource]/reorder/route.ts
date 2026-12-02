import { NextResponse, type NextRequest } from "next/server";
import { isValidObjectId } from "mongoose";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { isResource, resources } from "@/lib/resources";
import { dbError, invalidate } from "@/lib/admin-api";

export const runtime = "nodejs";

export async function POST(req: NextRequest, ctx: { params: Promise<{ resource: string }> }) {
  const denied = await requireAdmin(req); if (denied) return denied;
  const { resource } = await ctx.params;
  if (!isResource(resource)) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const body = await req.json().catch(() => null);
  const ids: unknown = body?.ids;
  if (!Array.isArray(ids) || ids.length > 500 || !ids.every((i) => typeof i === "string" && isValidObjectId(i))) {
    return NextResponse.json({ error: "Invalid ids" }, { status: 400 });
  }
  try {
    await connectDB();
    const r = resources[resource];
    await r.model.bulkWrite(ids.map((id, order) => ({ updateOne: { filter: { _id: id }, update: { $set: { order } } } })));
    invalidate(r.tag);
    return NextResponse.json({ ok: true });
  } catch (e) { return dbError(e); }
}
