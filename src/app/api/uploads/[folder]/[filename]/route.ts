import { connectDB } from "@/lib/db";
import { StoredUpload } from "@/lib/models";
import { FILENAME_RE, UPLOAD_FOLDERS } from "@/lib/uploads";

export const runtime = "nodejs";

export async function GET(_req: Request, ctx: { params: Promise<{ folder: string; filename: string }> }) {
  const { folder, filename } = await ctx.params;
  // Strict whitelist + pattern: no traversal possible.
  if (!(UPLOAD_FOLDERS as readonly string[]).includes(folder) || !FILENAME_RE.test(filename)) return new Response("Not found", { status: 404 });
  try {
    await connectDB();
    const doc = await StoredUpload.findOne({ folder, filename }).select("+data mimeType size").lean<{ data: { buffer: ArrayBuffer } | Buffer; mimeType: string; size: number }>();
    if (!doc) return new Response("Not found", { status: 404 });
    const raw = doc.data as unknown as { buffer?: Uint8Array } & Uint8Array;
    const bytes = Buffer.isBuffer(raw) ? raw : Buffer.from((raw as { buffer: Uint8Array }).buffer ?? raw);
    return new Response(new Uint8Array(bytes), {
      headers: {
        "Content-Type": doc.mimeType, "Content-Length": String(bytes.length),
        "Cache-Control": "public, max-age=31536000, immutable", "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response("Unavailable", { status: 503 });
  }
}
