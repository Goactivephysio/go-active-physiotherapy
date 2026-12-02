import "server-only";
import mongoose, { Schema, type Model } from "mongoose";

const opts = { timestamps: true } as const;
// Loosely typed on purpose: Mongoose's deep schema inference is very slow for tsc.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyDef = Record<string, any>;
const S = (def: AnyDef, o: AnyDef = opts) => new Schema<AnyDef>(def, o);
const slug = { type: String, required: true, trim: true, lowercase: true, match: /^[a-z0-9-]+$/ };
const pub = { published: { type: Boolean, default: true, index: true }, order: { type: Number, default: 0 } };
const meta = { metaTitle: { type: String, default: "" }, metaDescription: { type: String, default: "" } };
const qa = S({ q: String, a: String }, { _id: false });

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function model(name: string, schema: Schema<any>): Model<AnyDef> {
  return (mongoose.models[name] as Model<AnyDef>) || (mongoose.model(name, schema) as unknown as Model<AnyDef>);
}

const ServiceSchema = S({
  slug: { ...slug, unique: true }, title: { type: String, required: true }, icon: String, short: String, image: String,
  overview: String, involves: [String], benefits: [String], expect: [String], conditions: [String], faqs: [qa],
  featured: { type: Boolean, default: false }, ...pub, ...meta,
});
ServiceSchema.index({ published: 1, order: 1 });

const ConditionSchema = S({
  slug: { ...slug, unique: true }, name: { type: String, required: true }, icon: String, image: String, summary: String, body: String,
  services: [String], featured: { type: Boolean, default: false }, ...pub, ...meta,
});
ConditionSchema.index({ published: 1, featured: -1, order: 1 });

const PractitionerSchema = S({
  slug: { ...slug, unique: true }, name: { type: String, required: true }, designation: String, credentials: String, specialty: String,
  photo: String, short: String, bio: String, services: [String], bookingUrl: String, ...pub,
});

const BlogSchema = S({
  slug: { ...slug, unique: true }, title: { type: String, required: true }, category: String, image: String, excerpt: String,
  content: String, publishedAt: { type: String, index: true }, author: String, featured: { type: Boolean, default: false },
  published: { type: Boolean, default: true, index: true }, ...meta,
});

const FAQSchema = S({ q: { type: String, required: true }, a: { type: String, required: true }, category: String, ...pub });
const TestimonialSchema = S({ name: { type: String, required: true }, text: { type: String, required: true }, rating: { type: Number, min: 1, max: 5, default: 5 }, source: String, date: String, ...pub });
const GallerySchema = S({ image: { type: String, required: true }, alt: { type: String, required: true }, caption: String, ...pub });
const PageSchema = S({ key: { ...slug, unique: true }, title: String, body: String, ...pub, ...meta });
const SettingsSchema = S({ key: { type: String, unique: true, default: "site" }, data: { type: Schema.Types.Mixed, default: {} } });

const EnquirySchema = S({
  name: { type: String, required: true, maxlength: 120 }, email: { type: String, required: true, maxlength: 200 },
  phone: { type: String, maxlength: 40 }, service: { type: String, maxlength: 120 }, message: { type: String, maxlength: 2000 },
  status: { type: String, enum: ["new", "read", "resolved"], default: "new", index: true }, ip: { type: String, select: false },
});
EnquirySchema.index({ createdAt: -1 });

const AdminUserSchema = S({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true }, passwordHash: { type: String, required: true, select: false },
  name: String, lastLoginAt: Date,
});

const StoredUploadSchema = S({
  folder: { type: String, required: true }, filename: { type: String, required: true }, mimeType: { type: String, required: true },
  size: { type: Number, required: true }, data: { type: Buffer, required: true, select: false },
});
StoredUploadSchema.index({ folder: 1, filename: 1 }, { unique: true });

export const Service = model("Service", ServiceSchema);
export const Condition = model("Condition", ConditionSchema);
export const Practitioner = model("Practitioner", PractitionerSchema);
export const Blog = model("Blog", BlogSchema);
export const FAQ = model("FAQ", FAQSchema);
export const Testimonial = model("Testimonial", TestimonialSchema);
export const GalleryImage = model("GalleryImage", GallerySchema);
export const PageContent = model("PageContent", PageSchema);
export const SiteSettings = model("SiteSettings", SettingsSchema);
export const ContactEnquiry = model("ContactEnquiry", EnquirySchema);
export const AdminUser = model("AdminUser", AdminUserSchema);
export const StoredUpload = model("StoredUpload", StoredUploadSchema);
