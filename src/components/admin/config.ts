export type Field =
  | { name: string; label: string; type: "text" | "textarea" | "html" | "date" | "url"; required?: boolean; help?: string }
  | { name: string; label: string; type: "number"; min?: number; max?: number }
  | { name: string; label: string; type: "boolean" }
  | { name: string; label: string; type: "list"; help?: string }
  | { name: string; label: string; type: "qa" }
  | { name: string; label: string; type: "image"; folder: string }
  | { name: string; label: string; type: "select"; options: string[] };

export type ResourceConfig = {
  key: string; label: string; singular: string; titleField: string; subtitleField?: string; imageField?: string;
  reorder: boolean; featured: boolean; fields: Field[]; defaults: Record<string, unknown>;
};

const ICONS = ["Activity", "PersonStanding", "Hand", "Sparkles", "HeartPulse", "Car", "HardHat", "Footprints", "MessagesSquare", "Shield", "Waves", "User", "Dumbbell", "Zap", "Bone", "Stethoscope", "Move"];
const seo: Field[] = [{ name: "metaTitle", label: "SEO title", type: "text" }, { name: "metaDescription", label: "SEO description", type: "textarea" }];
const slug: Field = { name: "slug", label: "URL slug", type: "text", required: true, help: "lowercase-with-dashes" };

export const RESOURCES: Record<string, ResourceConfig> = {
  services: {
    key: "services", label: "Services", singular: "Service", titleField: "title", subtitleField: "short", imageField: "image", reorder: true, featured: true,
    defaults: { published: true, featured: true, icon: "Activity", involves: [], benefits: [], expect: [], conditions: [], faqs: [] },
    fields: [{ name: "title", label: "Title", type: "text", required: true }, slug, { name: "icon", label: "Icon", type: "select", options: ICONS },
      { name: "short", label: "Short description", type: "textarea", required: true }, { name: "image", label: "Hero image", type: "image", folder: "services" },
      { name: "overview", label: "Overview", type: "textarea" }, { name: "involves", label: "What the treatment involves", type: "list" },
      { name: "benefits", label: "Potential benefits", type: "list" }, { name: "expect", label: "What to expect", type: "list" },
      { name: "conditions", label: "Related condition slugs", type: "list", help: "e.g. back-pain" }, { name: "faqs", label: "FAQs", type: "qa" },
      { name: "featured", label: "Show on homepage", type: "boolean" }, { name: "published", label: "Published", type: "boolean" }, ...seo],
  },
  conditions: {
    key: "conditions", label: "Conditions", singular: "Condition", titleField: "name", subtitleField: "summary", imageField: "image", reorder: true, featured: true,
    defaults: { published: true, featured: false, icon: "Activity", services: ["physiotherapy"] },
    fields: [{ name: "name", label: "Name", type: "text", required: true }, slug, { name: "icon", label: "Icon", type: "select", options: ICONS },
      { name: "summary", label: "Summary", type: "textarea", required: true }, { name: "image", label: "Card image", type: "image", folder: "conditions" },
      { name: "body", label: "Page content (HTML)", type: "html" }, { name: "services", label: "Related service slugs", type: "list" },
      { name: "featured", label: "Featured card", type: "boolean" }, { name: "published", label: "Published", type: "boolean" }, ...seo],
  },
  practitioners: {
    key: "practitioners", label: "Practitioners", singular: "Practitioner", titleField: "name", subtitleField: "designation", imageField: "photo", reorder: true, featured: false,
    defaults: { published: true, services: [] },
    fields: [{ name: "name", label: "Full name", type: "text", required: true }, slug, { name: "designation", label: "Designation", type: "text", required: true },
      { name: "credentials", label: "Credentials (e.g. PT, RMT)", type: "text" }, { name: "specialty", label: "Specialty", type: "text" },
      { name: "photo", label: "Photo (real photo only)", type: "image", folder: "team" }, { name: "short", label: "Short bio", type: "textarea" },
      { name: "bio", label: "Full biography", type: "textarea" }, { name: "services", label: "Service slugs", type: "list" },
      { name: "bookingUrl", label: "Personal booking link (optional)", type: "url" }, { name: "published", label: "Published", type: "boolean" }],
  },
  blogs: {
    key: "blogs", label: "Blogs", singular: "Blog post", titleField: "title", subtitleField: "category", imageField: "image", reorder: false, featured: true,
    defaults: { published: false, featured: false, author: "Go Active Physiotherapy", publishedAt: new Date().toISOString().slice(0, 10) },
    fields: [{ name: "title", label: "Title", type: "text", required: true }, slug, { name: "category", label: "Category", type: "text" },
      { name: "publishedAt", label: "Publish date", type: "date" }, { name: "author", label: "Author", type: "text" },
      { name: "image", label: "Featured image", type: "image", folder: "blogs" }, { name: "excerpt", label: "Excerpt", type: "textarea" },
      { name: "content", label: "Content (HTML)", type: "html" }, { name: "featured", label: "Featured", type: "boolean" }, { name: "published", label: "Published", type: "boolean" }, ...seo],
  },
  faqs: {
    key: "faqs", label: "FAQs", singular: "FAQ", titleField: "q", subtitleField: "category", reorder: true, featured: false,
    defaults: { published: true, category: "General" },
    fields: [{ name: "q", label: "Question", type: "text", required: true }, { name: "a", label: "Answer", type: "textarea", required: true },
      { name: "category", label: "Category", type: "select", options: ["General", "Booking", "Insurance"] }, { name: "published", label: "Published", type: "boolean" }],
  },
  testimonials: {
    key: "testimonials", label: "Testimonials", singular: "Testimonial", titleField: "name", subtitleField: "text", reorder: true, featured: false,
    defaults: { published: true, rating: 5, source: "Google" },
    fields: [{ name: "name", label: "Reviewer name (as shown on review)", type: "text", required: true }, { name: "text", label: "Review text (verbatim)", type: "textarea", required: true },
      { name: "rating", label: "Rating", type: "number", min: 1, max: 5 }, { name: "source", label: "Source", type: "text" }, { name: "date", label: "Review date", type: "date" },
      { name: "published", label: "Published", type: "boolean" }],
  },
  gallery: {
    key: "gallery", label: "Clinic Gallery", singular: "Image", titleField: "alt", subtitleField: "caption", imageField: "image", reorder: true, featured: false,
    defaults: { published: true },
    fields: [{ name: "image", label: "Image", type: "image", folder: "gallery" }, { name: "alt", label: "Alt text", type: "text", required: true },
      { name: "caption", label: "Caption", type: "text" }, { name: "published", label: "Published", type: "boolean" }],
  },
  pages: {
    key: "pages", label: "Page Content", singular: "Page", titleField: "title", subtitleField: "key", reorder: false, featured: false,
    defaults: { published: true },
    fields: [{ name: "key", label: "Page key", type: "select", options: ["about", "referrals", "privacy-policy"] }, { name: "title", label: "Internal title", type: "text" },
      { name: "body", label: "Body (HTML) — replaces default page copy", type: "html" }, { name: "published", label: "Published", type: "boolean" }],
  },
};
