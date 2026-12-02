import { NextResponse, type NextRequest } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { isResource, resources } from "@/lib/resources";
import { clean, dbError, invalidate } from "@/lib/admin-api";

export const runtime = "nodejs";
type Ctx = { params: Promise<{ resource: string }> };

export async function GET(req: NextRequest, ctx: Ctx) {
  const denied = await requireAdmin(req); if (denied) return denied;
  const { resource } = await ctx.params;
  if (!isResource(resource)) return NextResponse.json({ error: "Not found" }, { status: 404 });
  try {
    await connectDB();
    const r = resources[resource];
    if (r.seed.length && (await r.model.estimatedDocumentCount()) === 0) await r.model.insertMany(r.seed, { ordered: false }).catch(() => {});
    const items = await r.model.find().select("-__v").sort(r.sort).lean();
    return NextResponse.json({ items }, { headers: { "Cache-Control": "no-store" } });
  } catch (e) { return dbError(e); }
}

export async function POST(req: NextRequest, ctx: Ctx) {
  const denied = await requireAdmin(req); if (denied) return denied;
  const { resource } = await ctx.params;
  if (!isResource(resource)) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const body = clean(await req.json().catch(() => null));
  if (!body) return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  try {
    await connectDB();
    const r = resources[resource];
    if (body.order === undefined && "order" in r.model.schema.paths) body.order = await r.model.countDocuments();
    const item = await r.model.create(body);
    invalidate(r.tag);
    return NextResponse.json({ item }, { status: 201 });
  } catch (e) { return dbError(e); }
}
