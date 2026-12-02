"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { LocalImageField } from "./LocalImageField";
import type { Settings } from "@/lib/types";

type Path = (string | number)[];
const get = (o: unknown, p: Path): unknown => p.reduce<unknown>((a, k) => (a as Record<string, unknown>)?.[k as string], o);
function setIn<T>(o: T, p: Path, v: unknown): T {
  if (!p.length) return v as T;
  const [k, ...rest] = p;
  const copy = (Array.isArray(o) ? [...o] : { ...(o as object) }) as Record<string | number, unknown>;
  copy[k] = setIn(copy[k], rest, v);
  return copy as T;
}

const Ctx = createContext<{ s: Settings; up: (p: Path, v: unknown) => void } | null>(null);
function T({ p, label, area }: { p: Path; label: string; area?: boolean }) {
  const { s, up } = useContext(Ctx)!;
  const id = `s-${p.join("-")}`;
  return (
    <div><label htmlFor={id} className="label">{label}</label>
      {area ? <textarea id={id} rows={3} className="input" value={String(get(s, p) ?? "")} onChange={(e) => up(p, e.target.value)} />
        : <input id={id} className="input" value={String(get(s, p) ?? "")} onChange={(e) => up(p, e.target.value)} />}
    </div>
  );
}
function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="rounded-2xl border border-slate-200 bg-white p-6"><h2 className="mb-5 text-lg font-bold">{title}</h2><div className="grid gap-4 md:grid-cols-2">{children}</div></section>;
}

export function SettingsEditor() {
  const [s, setS] = useState<Settings | null>(null);
  const [saving, setSaving] = useState(false);
  useEffect(() => { fetch("/api/admin/settings").then((r) => r.json()).then((d) => setS(d.settings)).catch(() => toast.error("Failed to load settings")); }, []);
  if (!s) return <div className="flex justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-brand" /></div>;

  const up = (p: Path, v: unknown) => setS((x) => setIn(x!, p, v));

  async function save() {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(s) });
      if (!res.ok) throw new Error((await res.json()).error || "Save failed");
      toast.success("Settings saved â€” website updated");
    } catch (e) { toast.error((e as Error).message); } finally { setSaving(false); }
  }

  return (
    <Ctx.Provider value={{ s, up }}><div className="space-y-6">
      <div className="flex items-center justify-between"><h1 className="text-2xl font-bold">Website Settings</h1><button onClick={save} disabled={saving} className="btn-primary">{saving && <Loader2 className="h-4 w-4 animate-spin" />}Save changes</button></div>
      <Card title="Branding">
        <T p={["siteName"]} label="Site name" /><T p={["tagline"]} label="Tagline" />
        <LocalImageField label="Logo (leave empty for built-in SVG logo)" folder="misc" value={s.logoUrl} onChange={(v) => up(["logoUrl"], v)} />
      </Card>
      <Card title="Homepage hero">
        {[0, 1, 2].map((i) => <T key={i} p={["hero", "titleLines", i]} label={`Headline line ${i + 1}`} />)}
        <T p={["hero", "text"]} label="Supporting text" area />
        <T p={["hero", "primaryCta"]} label="Primary button" /><T p={["hero", "secondaryCta"]} label="Secondary button" />
        <LocalImageField label="Hero image" folder="pages" value={s.hero.image} onChange={(v) => up(["hero", "image"], v)} />
      </Card>
      <Card title="About section">
        <T p={["about", "heading"]} label="Heading" /><T p={["about", "text"]} label="Text" area />
        <T p={["about", "mission"]} label="Mission" area /><T p={["about", "vision"]} label="Vision" area />
        <LocalImageField label="About image" folder="pages" value={s.about.image} onChange={(v) => up(["about", "image"], v)} />
      </Card>
      <Card title="Contact information">
        <T p={["phone"]} label="Phone (display)" /><T p={["phoneHref"]} label="Phone (dial, e.g. +12896331222)" />
        <T p={["fax"]} label="Fax" /><T p={["email"]} label="Email" /><T p={["whatsapp"]} label="WhatsApp number (blank = hidden)" />
        <T p={["address", "line1"]} label="Street address" /><T p={["address", "city"]} label="City" /><T p={["address", "region"]} label="Province" />
        <T p={["address", "postal"]} label="Postal code" /><T p={["address", "note"]} label="Location note" />
        <T p={["mapsUrl"]} label="Google Maps link" /><T p={["mapEmbedQuery"]} label="Map embed address" />
      </Card>
      <Card title="Business hours">
        {s.hours.map((h, i) => (
          <div key={h.day} className="flex items-end gap-2">
            <span className="w-24 pb-3 text-sm font-semibold text-navy">{h.day}</span>
            <input className="input" aria-label={`${h.day} open`} value={h.open} disabled={h.closed} onChange={(e) => up(["hours", i, "open"], e.target.value)} />
            <input className="input" aria-label={`${h.day} close`} value={h.close} disabled={h.closed} onChange={(e) => up(["hours", i, "close"], e.target.value)} />
            <label className="flex items-center gap-1 pb-3 text-xs"><input type="checkbox" checked={!!h.closed} onChange={(e) => up(["hours", i, "closed"], e.target.checked)} />Closed</label>
          </div>
        ))}
        <T p={["hoursSummary"]} label="Hours summary (top bar)" />
      </Card>
      <Card title="Booking & reviews">
        <T p={["bookingUrl"]} label="Booking URL (Jane App)" /><T p={["googleReviewsUrl"]} label="Google reviews URL" />
        <T p={["googleRating"]} label="Google rating" />
        <label className="flex items-center gap-3 text-sm font-semibold text-navy"><input type="checkbox" checked={s.showGoogleRating} onChange={(e) => up(["showGoogleRating"], e.target.checked)} />Show Google rating</label>
      </Card>
      <Card title="Social media">
        {(["facebook", "instagram", "linkedin", "youtube"] as const).map((k) => <T key={k} p={["social", k]} label={k[0].toUpperCase() + k.slice(1)} />)}
      </Card>
      <Card title="Direct billing insurers">
        <div className="md:col-span-2 space-y-2">
          {s.insurers.map((n, i) => (
            <div key={i} className="flex gap-2"><input className="input" value={n} onChange={(e) => up(["insurers", i], e.target.value)} /><button aria-label="Remove" onClick={() => up(["insurers"], s.insurers.filter((_, j) => j !== i))} className="rounded-lg p-2 text-red-600 hover:bg-red-50"><Trash2 className="h-4 w-4" /></button></div>
          ))}
          <button onClick={() => up(["insurers"], [...s.insurers, ""])} className="btn-outline !px-4 !py-2 text-xs"><Plus className="h-3.5 w-3.5" />Add insurer</button>
        </div>
      </Card>
      <Card title="Default SEO">
        <T p={["seo", "defaultTitle"]} label="Default title" /><T p={["seo", "defaultDescription"]} label="Default description" area />
        <LocalImageField label="Social share image" folder="misc" value={s.seo.ogImage} onChange={(v) => up(["seo", "ogImage"], v)} />
      </Card>
      <div className="flex justify-end"><button onClick={save} disabled={saving} className="btn-primary">{saving && <Loader2 className="h-4 w-4 animate-spin" />}Save changes</button></div>
    </div></Ctx.Provider>
  );
}
