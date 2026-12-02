import "server-only";
import { StoredUpload, SiteSettings } from "./models";
import { resources } from "./resources";

export const UPLOAD_FOLDERS = ["services", "conditions", "team", "blogs", "gallery", "pages", "testimonials", "misc"] as const;
export const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;
export const FILENAME_RE = /^\d{13}-[a-f0-9]{16}\.(png|jpg|webp|gif)$/;

const SIGS: { mime: string; ext: string; test: (b: Buffer) => boolean }[] = [
  { mime: "image/png", ext: "png", test: (b) => b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) },
  { mime: "image/jpeg", ext: "jpg", test: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  { mime: "image/gif", ext: "gif", test: (b) => ["GIF87a", "GIF89a"].includes(b.subarray(0, 6).toString("ascii")) },
  { mime: "image/webp", ext: "webp", test: (b) => b.subarray(0, 4).toString("ascii") === "RIFF" && b.subarray(8, 12).toString("ascii") === "WEBP" },
];

/** Detect type from magic bytes; must agree with the declared MIME. */
export function sniffImage(buf: Buffer, declared: string) {
  const hit = SIGS.find((s) => s.test(buf));
  if (!hit) return null;
  const norm = declared === "image/jpg" ? "image/jpeg" : declared;
  return hit.mime === norm ? hit : null;
}

export const parseUploadUrl = (url: unknown) => {
  if (typeof url !== "string") return null;
  const m = url.match(/^\/api\/uploads\/([a-z]+)\/([^/?#]+)$/);
  return m && (UPLOAD_FOLDERS as readonly string[]).includes(m[1]) && FILENAME_RE.test(m[2]) ? { folder: m[1], filename: m[2] } : null;
};

/** Delete stored images that no content document references any more. */
export async function cleanupUploads(urls: unknown[]) {
  const targets = urls.map(parseUploadUrl).filter(Boolean) as { folder: string; filename: string }[];
  for (const t of targets) {
    const url = `/api/uploads/${t.folder}/${t.filename}`;
    let used = false;
    for (const r of Object.values(resources)) {
      for (const f of r.imageFields) if (await r.model.exists({ [f]: url })) { used = true; break; }
      if (!used && (await r.model.exists({ $or: [{ content: { $regex: url } }, { body: { $regex: url } }] }).catch(() => null))) used = true;
      if (used) break;
    }
    if (!used) {
      const s = await SiteSettings.findOne({ key: "site" }).lean<{ data: unknown }>();
      used = JSON.stringify(s?.data ?? {}).includes(url);
    }
    if (!used) await StoredUpload.deleteOne(t);
  }
}
