import { NextResponse, type NextRequest } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { ContactEnquiry } from "@/lib/models";
import { dbError } from "@/lib/admin-api";

export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  const denied = await requireAdmin(req); if (denied) return denied;
  const sp = req.nextUrl.searchParams;
  const page = Math.max(1, Number(sp.get("page")) || 1), limit = 20;
  const status = sp.get("status");
  const filter = status && ["new", "read", "resolved"].includes(status) ? { status } : {};
  try {
    await connectDB();
    const [items, total] = await Promise.all([
      ContactEnquiry.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).select("-__v").lean(),
      ContactEnquiry.countDocuments(filter),
    ]);
    return NextResponse.json({ items, total, page, pages: Math.max(1, Math.ceil(total / limit)) }, { headers: { "Cache-Control": "private, no-store" } });
  } catch (e) { return dbError(e); }
}
