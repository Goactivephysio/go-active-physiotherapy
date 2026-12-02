"use client";
import { useCallback, useEffect, useState } from "react";
import { Loader2, Mail, Phone, Trash2 } from "lucide-react";
import { toast } from "sonner";

type E = { _id: string; name: string; email: string; phone?: string; service?: string; message?: string; status: "new" | "read" | "resolved"; createdAt: string };
const badge = { new: "bg-ocean/10 text-ocean", read: "bg-amber-50 text-amber-700", resolved: "bg-mint text-brand" };

export function EnquiriesManager() {
  const [items, setItems] = useState<E[]>([]);
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const r = await fetch(`/api/admin/enquiries?page=${page}${status ? `&status=${status}` : ""}`);
    const d = await r.json();
    if (r.ok) { setItems(d.items); setPages(d.pages); } else toast.error(d.error || "Failed to load");
    setLoading(false);
  }, [page, status]);
  useEffect(() => { load(); }, [load]);

  async function setSt(e: E, s: E["status"]) {
    const r = await fetch(`/api/admin/enquiries/${e._id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: s }) });
    if (r.ok) setItems((xs) => xs.map((x) => (x._id === e._id ? { ...x, status: s } : x))); else toast.error("Update failed");
  }
  async function del(e: E) {
    if (!confirm(`Delete enquiry from ${e.name}?`)) return;
    const r = await fetch(`/api/admin/enquiries/${e._id}`, { method: "DELETE" });
    if (r.ok) { setItems((xs) => xs.filter((x) => x._id !== e._id)); toast.success("Deleted"); } else toast.error("Delete failed");
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Enquiries</h1>
        <div className="flex gap-1 rounded-full bg-white p-1 shadow-sm">
          {["", "new", "read", "resolved"].map((s) => <button key={s} onClick={() => { setStatus(s); setPage(1); }} className={`rounded-full px-4 py-1.5 text-sm font-semibold capitalize ${status === s ? "bg-navy text-white" : "text-navy"}`}>{s || "All"}</button>)}
        </div>
      </div>
      {loading ? <div className="flex justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-brand" /></div> : (
        <ul className="space-y-3">
          {items.length === 0 && <li className="rounded-2xl bg-white p-10 text-center text-sm">No enquiries.</li>}
          {items.map((e) => (
            <li key={e._id} className="rounded-2xl border border-slate-200 bg-white">
              <button className="flex w-full items-center gap-4 p-4 text-left" onClick={() => { setOpen(open === e._id ? null : e._id); if (e.status === "new") setSt(e, "read"); }} aria-expanded={open === e._id}>
                <span className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${badge[e.status]}`}>{e.status}</span>
                <span className="min-w-0 flex-1"><span className="block truncate font-semibold text-navy">{e.name}{e.service ? ` · ${e.service}` : ""}</span><span className="block truncate text-xs">{e.message}</span></span>
                <time className="hidden text-xs sm:block">{new Date(e.createdAt).toLocaleString("en-CA")}</time>
              </button>
              {open === e._id && (
                <div className="border-t p-4 text-sm">
                  <p className="flex flex-wrap gap-4"><a href={`mailto:${e.email}`} className="flex items-center gap-1 font-semibold text-brand"><Mail className="h-4 w-4" />{e.email}</a>{e.phone && <a href={`tel:${e.phone}`} className="flex items-center gap-1 font-semibold text-brand"><Phone className="h-4 w-4" />{e.phone}</a>}</p>
                  <p className="mt-3 whitespace-pre-wrap text-navy">{e.message || "—"}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {(["new", "read", "resolved"] as const).map((s) => <button key={s} onClick={() => setSt(e, s)} className={`rounded-full border px-3 py-1 text-xs font-semibold capitalize ${e.status === s ? "border-navy bg-navy text-white" : "border-slate-200"}`}>Mark {s}</button>)}
                    <button onClick={() => del(e)} className="ml-auto flex items-center gap-1 text-xs font-semibold text-red-600"><Trash2 className="h-3.5 w-3.5" />Delete</button>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
      {pages > 1 && <div className="mt-6 flex justify-center gap-2">{Array.from({ length: pages }).map((_, i) => <button key={i} onClick={() => setPage(i + 1)} className={`h-9 w-9 rounded-full text-sm font-semibold ${page === i + 1 ? "bg-navy text-white" : "bg-white"}`}>{i + 1}</button>)}</div>}
    </div>
  );
}
