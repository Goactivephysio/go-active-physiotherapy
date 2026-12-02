"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowDown, ArrowUp, Eye, EyeOff, Loader2, Pencil, Plus, Search, Star, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { RESOURCES, type Field } from "./config";
import { LocalImageField } from "./LocalImageField";

type Doc = Record<string, unknown> & { _id: string };

async function api(url: string, init?: RequestInit) {
  const res = await fetch(url, { ...init, headers: { "Content-Type": "application/json", ...init?.headers } });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401) { window.location.href = "/admin/login"; throw new Error("Session expired"); }
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data;
}

export function ResourceManager({ resource }: { resource: string }) {
  const cfg = RESOURCES[resource];
  const [items, setItems] = useState<Doc[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [editing, setEditing] = useState<Partial<Doc> | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try { setItems((await api(`/api/admin/${resource}`)).items); } catch (e) { toast.error((e as Error).message); } finally { setLoading(false); }
  }, [resource]);
  useEffect(() => { load(); }, [load]);

  const filtered = useMemo(() => items.filter((d) => JSON.stringify([d[cfg.titleField], d[cfg.subtitleField ?? ""]]).toLowerCase().includes(q.toLowerCase())), [items, q, cfg]);

  async function patch(d: Doc, body: Record<string, unknown>, msg: string) {
    try { await api(`/api/admin/${resource}/${d._id}`, { method: "PATCH", body: JSON.stringify(body) }); setItems((xs) => xs.map((x) => (x._id === d._id ? { ...x, ...body } : x))); toast.success(msg); }
    catch (e) { toast.error((e as Error).message); }
  }
  async function remove(d: Doc) {
    if (!confirm(`Delete “${String(d[cfg.titleField])}”? This cannot be undone.`)) return;
    try { await api(`/api/admin/${resource}/${d._id}`, { method: "DELETE" }); setItems((xs) => xs.filter((x) => x._id !== d._id)); toast.success("Deleted"); }
    catch (e) { toast.error((e as Error).message); }
  }
  async function move(i: number, dir: -1 | 1) {
    const j = i + dir; if (j < 0 || j >= items.length) return;
    const next = [...items]; [next[i], next[j]] = [next[j], next[i]]; setItems(next);
    try { await api(`/api/admin/${resource}/reorder`, { method: "POST", body: JSON.stringify({ ids: next.map((x) => x._id) }) }); }
    catch (e) { toast.error((e as Error).message); load(); }
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div><h1 className="text-2xl font-bold">{cfg.label}</h1><p className="text-sm">{items.length} total · {items.filter((x) => x.published).length} published</p></div>
        <div className="flex gap-2">
          <label className="relative"><span className="sr-only">Search</span><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search…" className="input !py-2.5 pl-9" /></label>
          <button onClick={() => setEditing({ ...cfg.defaults })} className="btn-primary !py-2.5"><Plus className="h-4 w-4" />New {cfg.singular}</button>
        </div>
      </div>

      {loading ? <div className="flex justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-brand" /></div> : (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          {filtered.length === 0 && <p className="p-10 text-center text-sm">Nothing here yet.</p>}
          <ul className="divide-y divide-slate-100">
            {filtered.map((d) => {
              const i = items.indexOf(d);
              const img = cfg.imageField ? (d[cfg.imageField] as string) : "";
              return (
                <li key={d._id} className="flex items-center gap-4 p-4 hover:bg-offwhite">
                  {cfg.reorder && !q && (
                    <div className="flex flex-col">
                      <button onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up" className="rounded p-0.5 text-slate-400 hover:text-navy disabled:opacity-30"><ArrowUp className="h-4 w-4" /></button>
                      <button onClick={() => move(i, 1)} disabled={i === items.length - 1} aria-label="Move down" className="rounded p-0.5 text-slate-400 hover:text-navy disabled:opacity-30"><ArrowDown className="h-4 w-4" /></button>
                    </div>
                  )}
                  {cfg.imageField && <div className="h-12 w-16 shrink-0 overflow-hidden rounded-lg bg-mint">{/* eslint-disable-next-line @next/next/no-img-element */}{img && <img src={img} alt="" className="h-full w-full object-cover" />}</div>}
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-navy">{String(d[cfg.titleField] ?? "")}</p>
                    {cfg.subtitleField && <p className="truncate text-xs">{String(d[cfg.subtitleField] ?? "")}</p>}
                  </div>
                  <span className={`hidden rounded-full px-2.5 py-1 text-xs font-semibold sm:inline ${d.published ? "bg-mint text-brand" : "bg-amber-50 text-amber-700"}`}>{d.published ? "Published" : "Draft"}</span>
                  <div className="flex gap-1">
                    {cfg.featured && <button onClick={() => patch(d, { featured: !d.featured }, d.featured ? "Unfeatured" : "Featured")} aria-label="Toggle featured" title="Featured" className="rounded-lg p-2 hover:bg-white"><Star className={`h-4 w-4 ${d.featured ? "fill-amber-400 text-amber-400" : "text-slate-400"}`} /></button>}
                    <button onClick={() => patch(d, { published: !d.published }, d.published ? "Unpublished" : "Published")} aria-label={d.published ? "Unpublish" : "Publish"} title={d.published ? "Unpublish" : "Publish"} className="rounded-lg p-2 text-slate-500 hover:bg-white">{d.published ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}</button>
                    <button onClick={() => setEditing(d)} aria-label="Edit" className="rounded-lg p-2 text-slate-500 hover:bg-white hover:text-brand"><Pencil className="h-4 w-4" /></button>
                    <button onClick={() => remove(d)} aria-label="Delete" className="rounded-lg p-2 text-slate-500 hover:bg-white hover:text-red-600"><Trash2 className="h-4 w-4" /></button>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {editing && <Editor resource={resource} doc={editing} onClose={() => setEditing(null)} onSaved={(d) => { setEditing(null); setItems((xs) => (xs.some((x) => x._id === d._id) ? xs.map((x) => (x._id === d._id ? d : x)) : [...xs, d])); }} />}
    </div>
  );
}

function Editor({ resource, doc, onClose, onSaved }: { resource: string; doc: Partial<Doc>; onClose: () => void; onSaved: (d: Doc) => void }) {
  const cfg = RESOURCES[resource];
  const [form, setForm] = useState<Record<string, unknown>>(doc);
  const [saving, setSaving] = useState(false);
  const set = (k: string, v: unknown) => setForm((f) => ({ ...f, [k]: v }));
  const titleVal = String(form[cfg.titleField] ?? "");

  async function save(e: React.FormEvent) {
    e.preventDefault(); setSaving(true);
    try {
      const body = { ...form };
      if ("slug" in Object.fromEntries(cfg.fields.map((f) => [f.name, 1])) && !body.slug) body.slug = titleVal.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      const res = doc._id ? await api(`/api/admin/${resource}/${doc._id}`, { method: "PATCH", body: JSON.stringify(body) }) : await api(`/api/admin/${resource}`, { method: "POST", body: JSON.stringify(body) });
      toast.success("Saved — website updated"); onSaved(res.item);
    } catch (err) { toast.error((err as Error).message); } finally { setSaving(false); }
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-navy/40 backdrop-blur-sm" onClick={onClose}>
      <form onSubmit={save} onClick={(e) => e.stopPropagation()} className="flex h-full w-full max-w-2xl flex-col bg-white shadow-2xl" role="dialog" aria-modal="true" aria-label={`Edit ${cfg.singular}`}>
        <div className="flex items-center justify-between border-b p-5"><h2 className="text-lg font-bold">{doc._id ? "Edit" : "New"} {cfg.singular}</h2><button type="button" onClick={onClose} aria-label="Close" className="rounded-lg p-2 hover:bg-mint"><X className="h-5 w-5" /></button></div>
        <div className="flex-1 space-y-5 overflow-y-auto p-5">{cfg.fields.map((f) => <FieldInput key={f.name} f={f} value={form[f.name]} onChange={(v) => set(f.name, v)} />)}</div>
        <div className="flex justify-end gap-2 border-t p-5"><button type="button" onClick={onClose} className="btn-outline">Cancel</button><button disabled={saving} className="btn-primary">{saving && <Loader2 className="h-4 w-4 animate-spin" />}Save</button></div>
      </form>
    </div>
  );
}

export function FieldInput({ f, value, onChange }: { f: Field; value: unknown; onChange: (v: unknown) => void }) {
  const id = `f-${f.name}`;
  switch (f.type) {
    case "boolean":
      return <label className="flex items-center gap-3 text-sm font-semibold text-navy"><input type="checkbox" checked={!!value} onChange={(e) => onChange(e.target.checked)} className="h-4 w-4 accent-[#258C38]" />{f.label}</label>;
    case "image":
      return <LocalImageField label={f.label} folder={f.folder} value={String(value ?? "")} onChange={onChange} />;
    case "select":
      return <div><label htmlFor={id} className="label">{f.label}</label><select id={id} className="input" value={String(value ?? "")} onChange={(e) => onChange(e.target.value)}><option value="">—</option>{f.options.map((o) => <option key={o}>{o}</option>)}</select></div>;
    case "number":
      return <div><label htmlFor={id} className="label">{f.label}</label><input id={id} type="number" min={f.min} max={f.max} className="input" value={Number(value ?? 0)} onChange={(e) => onChange(Number(e.target.value))} /></div>;
    case "list":
      return <div><label htmlFor={id} className="label">{f.label} <span className="font-normal text-slate-400">(one per line)</span></label><textarea id={id} rows={4} className="input" value={((value as string[]) ?? []).join("\n")} onChange={(e) => onChange(e.target.value.split("\n").map((s) => s.trim()).filter(Boolean))} />{f.help && <p className="mt-1 text-xs">{f.help}</p>}</div>;
    case "qa": {
      const list = (value as { q: string; a: string }[]) ?? [];
      return (
        <div><span className="label">{f.label}</span>
          <div className="space-y-3">
            {list.map((qa, i) => (
              <div key={i} className="space-y-2 rounded-xl border border-slate-200 p-3">
                <input className="input" placeholder="Question" value={qa.q} onChange={(e) => onChange(list.map((x, j) => (j === i ? { ...x, q: e.target.value } : x)))} />
                <textarea className="input" rows={2} placeholder="Answer" value={qa.a} onChange={(e) => onChange(list.map((x, j) => (j === i ? { ...x, a: e.target.value } : x)))} />
                <button type="button" className="text-xs font-semibold text-red-600" onClick={() => onChange(list.filter((_, j) => j !== i))}>Remove</button>
              </div>
            ))}
            <button type="button" className="btn-outline !px-4 !py-2 text-xs" onClick={() => onChange([...list, { q: "", a: "" }])}><Plus className="h-3.5 w-3.5" />Add FAQ</button>
          </div>
        </div>
      );
    }
    default: {
      const multiline = f.type === "textarea" || f.type === "html";
      return (
        <div>
          <label htmlFor={id} className="label">{f.label}{"required" in f && f.required ? " *" : ""}</label>
          {multiline ? <textarea id={id} rows={f.type === "html" ? 12 : 3} className={`input ${f.type === "html" ? "font-mono text-xs" : ""}`} value={String(value ?? "")} onChange={(e) => onChange(e.target.value)} required={"required" in f && f.required} />
            : <input id={id} type={f.type === "date" ? "date" : f.type === "url" ? "url" : "text"} className="input" value={String(value ?? "")} onChange={(e) => onChange(e.target.value)} required={"required" in f && f.required} />}
          {"help" in f && f.help && <p className="mt-1 text-xs">{f.help}</p>}
        </div>
      );
    }
  }
}
