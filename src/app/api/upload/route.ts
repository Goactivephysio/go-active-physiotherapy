import { NextResponse, type NextRequest } from "next/server";
import { randomBytes } from "node:crypto";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { StoredUpload } from "@/lib/models";
import { MAX_UPLOAD_BYTES, UPLOAD_FOLDERS, sniffImage } from "@/lib/uploads";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const denied = await requireAdmin(req);
  if (denied) return denied;
  try {
    const form = await req.formData();
    const file = form.get("file");
    const folder = String(form.get("folder") || "misc");
    if (!(UPLOAD_FOLDERS as readonly string[]).includes(folder)) return NextResponse.json({ error: "Invalid folder" }, { status: 400 });
    if (!(file instanceof File)) return NextResponse.json({ error: "No file provided" }, { status: 400 });
    if (file.size > MAX_UPLOAD_BYTES) return NextResponse.json({ error: "Image must be 8 MB or smaller" }, { status: 413 });
    const buf = Buffer.from(await file.arrayBuffer());
    const kind = sniffImage(buf, file.type);
    if (!kind) return NextResponse.json({ error: "Only PNG, JPEG, WEBP or GIF images are allowed" }, { status: 415 });
    const filename = `${Date.now()}-${randomBytes(8).toString("hex")}.${kind.ext}`;
    await connectDB();
    await StoredUpload.create({ folder, filename, mimeType: kind.mime, size: buf.length, data: buf });
    return NextResponse.json({ success: true, url: `/api/uploads/${folder}/${filename}`, filename, size: buf.length, folder });
  } catch (e) {
    console.error("[upload]", e);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
