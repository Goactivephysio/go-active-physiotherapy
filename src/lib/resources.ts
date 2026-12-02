import "server-only";
import type { Model } from "mongoose";
import { Service, Condition, Practitioner, Blog, FAQ, Testimonial, GalleryImage, PageContent } from "./models";
import { seedServices, seedConditions, seedPractitioners, seedBlogs, seedFaqs, seedTestimonials } from "./seed-data";

export type ResourceKey = "services" | "conditions" | "practitioners" | "blogs" | "faqs" | "testimonials" | "gallery" | "pages";

export const resources: Record<ResourceKey, { model: Model<Record<string, any>>; tag: string; sort: Record<string, 1 | -1>; seed: object[]; imageFields: string[] }> = {
  services: { model: Service, tag: "services", sort: { order: 1 }, seed: seedServices, imageFields: ["image"] },
  conditions: { model: Condition, tag: "conditions", sort: { order: 1 }, seed: seedConditions, imageFields: ["image"] },
  practitioners: { model: Practitioner, tag: "practitioners", sort: { order: 1 }, seed: seedPractitioners, imageFields: ["photo"] },
  blogs: { model: Blog, tag: "blogs", sort: { publishedAt: -1 }, seed: seedBlogs, imageFields: ["image"] },
  faqs: { model: FAQ, tag: "faqs", sort: { order: 1 }, seed: seedFaqs, imageFields: [] },
  testimonials: { model: Testimonial, tag: "testimonials", sort: { order: 1 }, seed: seedTestimonials, imageFields: [] },
  gallery: { model: GalleryImage, tag: "gallery", sort: { order: 1 }, seed: [], imageFields: ["image"] },
  pages: { model: PageContent, tag: "pages", sort: { order: 1 }, seed: [], imageFields: [] },
};

export const isResource = (k: string): k is ResourceKey => k in resources;
