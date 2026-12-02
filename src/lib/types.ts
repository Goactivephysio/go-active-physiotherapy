export type QA = { q: string; a: string };
type Base = { _id?: string; published: boolean; order: number };
type Meta = { metaTitle: string; metaDescription: string };

export type ServiceDoc = Base & Meta & {
  slug: string; title: string; icon: string; short: string; image: string; overview: string;
  involves: string[]; benefits: string[]; expect: string[]; conditions: string[]; faqs: QA[]; featured: boolean;
};
export type ConditionDoc = Base & Meta & {
  slug: string; name: string; icon: string; image: string; summary: string; body: string; services: string[]; featured: boolean;
};
export type PractitionerDoc = Base & {
  slug: string; name: string; designation: string; credentials: string; specialty: string; photo: string;
  short: string; bio: string; services: string[]; bookingUrl: string;
};
export type BlogDoc = Omit<Base, "order"> & Meta & {
  slug: string; title: string; category: string; image: string; excerpt: string; content: string;
  publishedAt: string; author: string; featured: boolean;
};
export type FAQDoc = Base & QA & { category: string };
export type TestimonialDoc = Base & { name: string; text: string; rating: number; source: string; date: string };
export type GalleryDoc = Base & { image: string; alt: string; caption: string };
export type PageDoc = Base & { key: string; title: string; body: string; metaTitle: string; metaDescription: string };
export type Hours = { day: string; open: string; close: string; closed?: boolean };

export type Settings = {
  siteName: string; tagline: string; logoUrl: string; phone: string; phoneHref: string; fax: string; email: string; whatsapp: string;
  address: { line1: string; city: string; region: string; postal: string; country: string; note: string };
  mapsUrl: string; mapEmbedQuery: string; hours: Hours[]; hoursSummary: string;
  social: { facebook: string; instagram: string; linkedin: string; youtube: string };
  bookingUrl: string; googleReviewsUrl: string; googleWriteReviewUrl: string; googleRating: string; showGoogleRating: boolean;
  hero: { titleLines: string[]; text: string; primaryCta: string; secondaryCta: string; image: string };
  about: { heading: string; text: string; image: string; mission: string; vision: string };
  insurers: string[];
  seo: { defaultTitle: string; defaultDescription: string; ogImage: string };
};
