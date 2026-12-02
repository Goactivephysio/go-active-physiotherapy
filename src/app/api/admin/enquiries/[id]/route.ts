import { NextResponse, type NextRequest } from "next/server";
import { isValidObjectId } from "mongoose";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { ContactEnquiry } from "@/lib/models";
import { dbError } from "@/lib/admin-api";

export const runtime = "nodejs";
type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: NextRequest, ctx: Ctx) {
  const denied = await requireAdmin(req); if (denied) return denied;
  const { id } = await ctx.params;
  const { status } = (await req.json().catch(() => ({}))) as { status?: string };
  if (!isValidObjectId(id) || !["new", "read", "resolved"].includes(status || "")) return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  try { await connectDB(); await ContactEnquiry.updateOne({ _id: id }, { $set: { status } }); return NextResponse.json({ ok: true }); }
  catch (e) { return dbError(e); }
}

export async function DELETE(req: NextRequest, ctx: Ctx) {
  const denied = await requireAdmin(req); if (denied) return denied;
  const { id } = await ctx.params;
  if (!isValidObjectId(id)) return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  try { await connectDB(); await ContactEnquiry.deleteOne({ _id: id }); return NextResponse.json({ ok: true }); }
  catch (e) { return dbError(e); }
}
