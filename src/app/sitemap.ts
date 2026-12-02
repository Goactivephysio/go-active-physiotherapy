import type { MetadataRoute } from "next";
import { getBlogs, getConditions, getPractitioners, getServices } from "@/lib/data";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, conditions, team, blogs] = await Promise.all([getServices(), getConditions(), getPractitioners(), getBlogs()]);
  const u = (path: string, priority = 0.6, lastModified?: string): MetadataRoute.Sitemap[number] => ({ url: `${SITE_URL}${path}`, priority, ...(lastModified ? { lastModified } : {}) });
  return [
    u("/", 1), u("/services", 0.9), u("/conditions", 0.8), u("/booking", 0.9), u("/about", 0.7), u("/our-team", 0.7),
    u("/contact", 0.8), u("/faq", 0.6), u("/blogs", 0.7), u("/referrals", 0.5), u("/privacy-policy", 0.2),
    ...services.map((s) => u(`/services/${s.slug}`, 0.9)),
    ...conditions.map((c) => u(`/conditions/${c.slug}`, c.featured ? 0.7 : 0.5)),
    ...team.map((p) => u(`/our-team/${p.slug}`, 0.5)),
    ...blogs.map((b) => u(`/blogs/${b.slug}`, 0.6, b.publishedAt)),
  ];
}
