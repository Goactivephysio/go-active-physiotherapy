import "server-only";
import { unstable_cache } from "next/cache";
import { connectDB, hasDb } from "./db";
import { SiteSettings } from "./models";
import { resources, type ResourceKey } from "./resources";
import { seedSettings } from "./seed-data";
import type { ServiceDoc, ConditionDoc, PractitionerDoc, BlogDoc, FAQDoc, TestimonialDoc, GalleryDoc, PageDoc, Settings } from "./types";

const REVALIDATE = 3600;
const seeded = new Set<string>();

/** First-run convenience: populate an empty collection with migrated content. */
async function ensureSeed(key: ResourceKey) {
  if (seeded.has(key)) return;
  const r = resources[key];
  if (r.seed.length && (await r.model.estimatedDocumentCount()) === 0) {
    // Upsert on a natural key so concurrent first requests (e.g. parallel build workers) can't create duplicates.
    const ops = (r.seed as Record<string, unknown>[]).map((doc) => {
      const filter = doc.slug ? { slug: doc.slug } : doc.q ? { q: doc.q } : { name: doc.name, text: doc.text };
      return { updateOne: { filter, update: { $setOnInsert: doc }, upsert: true } };
    });
    await r.model.bulkWrite(ops, { ordered: false }).catch((e) => console.error(`[seed] ${key}`, (e as Error).message));
  }
  seeded.add(key);
}

const plain = <T,>(v: unknown): T => JSON.parse(JSON.stringify(v));

/** Keep the first document per natural key, so duplicate rows in the DB never show twice on the site. */
function unique<T>(docs: T[]): T[] {
  const seen = new Set<string>();
  return docs.filter((d) => {
    const r = d as Record<string, unknown>;
    const k = String(r.slug ?? r.key ?? r.q ?? (r.name && r.text ? `${r.name}|${r.text}` : r._id));
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

async function list<T>(key: ResourceKey, filter: Record<string, unknown> = {}): Promise<T[]> {
  const r = resources[key];
  const fallback = () => (r.seed as Record<string, unknown>[]).filter((d) => d.published !== false) as T[];
  if (!hasDb()) return fallback();
  try {
    await connectDB();
    await ensureSeed(key);
    const docs = await r.model.find({ published: true, ...filter }).select("-__v").sort(r.sort).lean();
    return unique(plain<T[]>(docs));
  } catch (e) {
    console.error(`[data] ${key} failed, using seed`, (e as Error).message);
    return fallback();
  }
}

const cached = <T,>(key: ResourceKey) =>
  unstable_cache(() => list<T>(key), [`list-${key}`], { tags: [key], revalidate: REVALIDATE });

export const getServices = cached<ServiceDoc>("services");
export const getConditions = cached<ConditionDoc>("conditions");
export const getPractitioners = cached<PractitionerDoc>("practitioners");
export const getBlogs = cached<BlogDoc>("blogs");
export const getFaqs = cached<FAQDoc>("faqs");
export const getTestimonials = cached<TestimonialDoc>("testimonials");
export const getGallery = cached<GalleryDoc>("gallery");
export const getPages = cached<PageDoc>("pages");

export const getService = async (slug: string) => (await getServices()).find((s) => s.slug === slug) ?? null;
export const getCondition = async (slug: string) => (await getConditions()).find((s) => s.slug === slug) ?? null;
export const getPractitioner = async (slug: string) => (await getPractitioners()).find((s) => s.slug === slug) ?? null;
export const getBlog = async (slug: string) => (await getBlogs()).find((s) => s.slug === slug) ?? null;
export const getPage = async (key: string) => (await getPages()).find((p) => p.key === key) ?? null;

function deepMerge<T>(base: T, over: unknown): T {
  if (!over || typeof over !== "object" || Array.isArray(over)) return (over ?? base) as T;
  const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
  for (const [k, v] of Object.entries(over)) {
    if (v === undefined || v === null) continue;
    const b = (base as Record<string, unknown>)?.[k];
    out[k] = b && typeof b === "object" && !Array.isArray(b) ? deepMerge(b, v) : v;
  }
  return out as T;
}

export async function loadSettingsRaw(): Promise<Settings> {
  if (!hasDb()) return seedSettings;
  try {
    await connectDB();
    const doc = await SiteSettings.findOne({ key: "site" }).lean<{ data: Partial<Settings> }>();
    return deepMerge(seedSettings, doc?.data ?? {});
  } catch (e) {
    console.error("[data] settings failed", (e as Error).message);
    return seedSettings;
  }
}

export const getSettings = unstable_cache(loadSettingsRaw, ["settings"], { tags: ["settings"], revalidate: REVALIDATE });
