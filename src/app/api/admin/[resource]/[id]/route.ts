import { NextResponse, type NextRequest } from "next/server";
import { isValidObjectId } from "mongoose";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { isResource, resources } from "@/lib/resources";
import { clean, dbError, invalidate } from "@/lib/admin-api";
import { cleanupUploads } from "@/lib/uploads";

export const runtime = "nodejs";
type Ctx = { params: Promise<{ resource: string; id: string }> };

async function resolve(req: NextRequest, ctx: Ctx) {
  const denied = await requireAdmin(req);
  if (denied) return { denied };
  const { resource, id } = await ctx.params;
  if (!isResource(resource) || !isValidObjectId(id)) return { denied: NextResponse.json({ error: "Not found" }, { status: 404 }) };
  await connectDB();
  return { r: resources[resource], id };
}

export async function PATCH(req: NextRequest, ctx: Ctx) {
  try {
    const { denied, r, id } = await resolve(req, ctx); if (denied) return denied;
    const body = clean(await req.json().catch(() => null));
    if (!body) return NextResponse.json({ error: "Invalid body" }, { status: 400 });
    const before = await r!.model.findById(id).lean<Record<string, unknown>>();
    if (!before) return NextResponse.json({ error: "Not found" }, { status: 404 });
    const item = await r!.model.findByIdAndUpdate(id, { $set: body }, { new: true, runValidators: true }).lean();
    const replaced = r!.imageFields.filter((f) => f in body && before[f] !== body[f]).map((f) => before[f]);
    if (replaced.length) await cleanupUploads(replaced);
    invalidate(r!.tag);
    return NextResponse.json({ item });
  } catch (e) { return dbError(e); }
}

export async function DELETE(req: NextRequest, ctx: Ctx) {
  try {
    const { denied, r, id } = await resolve(req, ctx); if (denied) return denied;
    const doc = await r!.model.findByIdAndDelete(id).lean<Record<string, unknown>>();
    if (!doc) return NextResponse.json({ error: "Not found" }, { status: 404 });
    await cleanupUploads(r!.imageFields.map((f) => doc[f]));
    invalidate(r!.tag);
    return NextResponse.json({ ok: true });
  } catch (e) { return dbError(e); }
}
