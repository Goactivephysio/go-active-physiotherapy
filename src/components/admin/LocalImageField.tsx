"use client";
import { useRef, useState } from "react";
import { ImagePlus, Loader2, RefreshCw, Trash2 } from "lucide-react";
import { toast } from "sonner";

const ACCEPT = ["image/png", "image/jpeg", "image/webp", "image/gif"];
const MAX_ORIGINAL = 8 * 1024 * 1024;
const TARGET = 3.5 * 1024 * 1024; // stay under Vercel's ~4.5 MB request limit

/** Resize/re-encode large images in the browser before upload. GIFs pass through untouched (animation). */
async function compress(file: File): Promise<Blob> {
  if (file.type === "image/gif" || (file.size < 1.5 * 1024 * 1024 && file.type !== "image/png")) return file;
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, 2400 / Math.max(bmp.width, bmp.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bmp.width * scale); canvas.height = Math.round(bmp.height * scale);
  canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
  for (const q of [0.86, 0.75, 0.6]) {
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/webp", q));
    if (blob && (blob.size <= TARGET || q === 0.6)) return blob.size < file.size ? blob : file;
  }
  return file;
}

function xhrUpload(fd: FormData, onProgress: (p: number) => void) {
  return new Promise<{ url: string }>((resolve, reject) => {
    const x = new XMLHttpRequest();
    x.open("POST", "/api/upload");
    x.upload.onprogress = (e) => e.lengthComputable && onProgress(Math.round((e.loaded / e.total) * 100));
    x.onload = () => {
      let data: { url?: string; error?: string } = {};
      try { data = JSON.parse(x.responseText); } catch {}
      if (x.status >= 200 && x.status < 300 && data.url) resolve({ url: data.url });
      else reject(new Error(data.error || `Upload failed (${x.status})`));
    };
    x.onerror = () => reject(new Error("Network error"));
    x.send(fd);
  });
}

export function LocalImageField({ value, onChange, folder, label }: { value: string; onChange: (url: string) => void; folder: string; label: string }) {
  const input = useRef<HTMLInputElement>(null);
  const [progress, setProgress] = useState<number | null>(null);

  async function pick(file?: File) {
    if (!file) return;
    if (!ACCEPT.includes(file.type)) return toast.error("Please choose a PNG, JPEG, WEBP or GIF image");
    if (file.size > MAX_ORIGINAL) return toast.error("Image must be 8 MB or smaller");
    try {
      setProgress(0);
      const blob = await compress(file);
      const ext = blob.type === "image/webp" && file.type !== "image/webp" ? "webp" : file.name.split(".").pop();
      const fd = new FormData();
      fd.append("file", new File([blob], `upload.${ext}`, { type: blob.type || file.type }));
      fd.append("folder", folder);
      const { url } = await xhrUpload(fd, setProgress);
      onChange(url);
      toast.success("Image uploaded");
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setProgress(null);
      if (input.current) input.current.value = "";
    }
  }

  return (
    <div>
      <span className="label">{label}</span>
      <div className="flex items-start gap-4">
        <div className="relative flex h-28 w-40 shrink-0 items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-slate-200 bg-offwhite">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {value ? <img src={value} alt="" className="h-full w-full object-cover" /> : <ImagePlus className="h-8 w-8 text-slate-300" aria-hidden />}
          {progress !== null && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/85 text-xs font-semibold text-navy">
              <Loader2 className="mb-1 h-5 w-5 animate-spin text-brand" />{progress}%
            </div>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <input ref={input} type="file" accept={ACCEPT.join(",")} className="hidden" onChange={(e) => pick(e.target.files?.[0])} />
          <button type="button" disabled={progress !== null} onClick={() => input.current?.click()} className="btn-outline !px-4 !py-2 text-xs">
            {value ? <><RefreshCw className="h-3.5 w-3.5" />Replace</> : <><ImagePlus className="h-3.5 w-3.5" />Upload image</>}
          </button>
          {value && <button type="button" onClick={() => onChange("")} className="btn !px-4 !py-2 text-xs text-red-600 hover:bg-red-50"><Trash2 className="h-3.5 w-3.5" />Remove</button>}
          <input value={value} onChange={(e) => onChange(e.target.value)} placeholder="or paste image URL" className="input !py-1.5 text-xs" aria-label={`${label} URL`} />
          <span className="text-[11px] text-slate-400">PNG, JPEG, WEBP, GIF · max 8 MB</span>
        </div>
      </div>
    </div>
  );
}
