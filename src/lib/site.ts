import type { Metadata } from "next";
import type { Settings } from "./types";

const PROD_URL = "https://goactivephysiotherapy.com";
const envUrl = (process.env.NEXT_PUBLIC_SITE_URL || "").trim();
const isLocal = /localhost|127\.0\.0\.1|0\.0\.0\.0/i.test(envUrl);
/** Public canonical URL. A localhost value is ignored in production so the sitemap and canonicals never leak it. */
export const SITE_URL = (envUrl && !(isLocal && process.env.NODE_ENV === "production") ? envUrl : PROD_URL).replace(/\/$/, "");

export function pageMeta(o: { title: string; description: string; path: string; image?: string }): Metadata {
  return {
    title: o.title, description: o.description, alternates: { canonical: o.path },
    openGraph: { title: o.title, description: o.description, url: o.path, type: "website", siteName: "Go Active Physiotherapy", locale: "en_CA", ...(o.image ? { images: [{ url: o.image }] } : {}) },
    twitter: { card: "summary_large_image", title: o.title, description: o.description },
  };
}

export function clinicJsonLd(s: Settings, extra: { services?: { slug: string; title: string }[]; team?: { slug: string; name: string; designation?: string }[] } = {}) {
  const dayMap: Record<string, string> = { Monday: "Mo", Tuesday: "Tu", Wednesday: "We", Thursday: "Th", Friday: "Fr", Saturday: "Sa", Sunday: "Su" };
  const to24 = (t: string) => { const m = t.match(/(\d+):(\d+)\s*(am|pm)/i); if (!m) return t; let h = +m[1] % 12; if (m[3].toLowerCase() === "pm") h += 12; return `${String(h).padStart(2, "0")}:${m[2]}`; };
  return {
    "@context": "https://schema.org", "@type": ["MedicalClinic", "Physiotherapy"], "@id": `${SITE_URL}/#clinic`,
    name: s.siteName, url: SITE_URL, telephone: s.phoneHref, faxNumber: s.fax, email: s.email, image: s.seo.ogImage,
    address: { "@type": "PostalAddress", streetAddress: s.address.line1, addressLocality: s.address.city, addressRegion: s.address.region, postalCode: s.address.postal, addressCountry: s.address.country },
    hasMap: s.mapsUrl, areaServed: ["Mississauga", "Clarkson", "Oakville", "Port Credit"],
    openingHours: s.hours.filter((h) => !h.closed).map((h) => `${dayMap[h.day]} ${to24(h.open)}-${to24(h.close)}`),
    sameAs: Object.values(s.social).filter(Boolean),
    potentialAction: { "@type": "ReserveAction", target: s.bookingUrl },
    logo: `${SITE_URL}/images/logo.png`,
    medicalSpecialty: ["Physiotherapy", "Musculoskeletal"],
    isAcceptingNewPatients: true,
    availableService: (extra.services ?? []).map((x) => ({ "@type": "MedicalTherapy", name: x.title, url: `${SITE_URL}/services/${x.slug}` })),
    employee: (extra.team ?? []).map((p) => ({ "@type": "Person", name: p.name, jobTitle: p.designation, url: `${SITE_URL}/our-team/${p.slug}` })),
  };
}

export function websiteJsonLd(name: string) {
  return { "@context": "https://schema.org", "@type": "WebSite", "@id": `${SITE_URL}/#website`, name, url: SITE_URL, inLanguage: "en-CA", publisher: { "@id": `${SITE_URL}/#clinic` } };
}
