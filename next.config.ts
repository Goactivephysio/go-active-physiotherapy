import type { NextConfig } from "next";

// Old WordPress URLs -> new routes (preserve search visibility)
const legacy: [string, string][] = [
  ["/about-us", "/about"],
  ["/contact-us", "/contact"],
  ["/team", "/our-team"],
  ["/team/bhumika-savaliya", "/our-team/bhumika-savaliya"],
  ["/patel-zarna", "/our-team/zarna-patel"],
  ["/dr-acupuncture", "/our-team/luis-soto"],
  ["/blog", "/blogs"],
  ["/blog/page/:n", "/blogs?page=:n"],
  ["/physio-referrals-in-mississauga", "/referrals"],
  ["/physiotherapy", "/services/physiotherapy"],
  ["/physiotherapy-in-mississauga-heal-and-move-better", "/services/physiotherapy"],
  ["/chiropractic-care-in-mississauga", "/services/chiropractic-care"],
  ["/massage-therapy-in-mississauga", "/services/massage-therapy"],
  ["/acupuncture-in-mississauga", "/services/acupuncture"],
  ["/pelvic-floor-in-mississauga", "/services/pelvic-floor-physiotherapy"],
  ["/motor-vehicle-accident-rehabilitation", "/services/motor-vehicle-accident-rehabilitation"],
  ["/social-worker-for-counselling-in-mississauga", "/services/social-worker-counselling"],
  ["/custom-orthotics-in-mississauga", "/services/custom-orthotics"],
];

const blogSlugs = [
  "protein-vs-carbohydrates-in-physiotherapy-what-your-body-needs-to-heal-and-perform",
  "the-shocking-truth-about-school-backpack-injuries-in-children-real-stats-5-safety-tips",
  "custom-arthritis-causes-prevention-physiotherapy-treatment",
  "joint-stiffness-4-proven-reasons",
  "physiotherapy-types",
  "living-well-arthritis-guide",
  "winter-care-tips-for-safe-snow-shovelling-physiotherapy-advice",
  "3-ways-physiotherapy-supports-chronic-arthritis-management",
  "8-ways-massage-therapy-in-mississauga-assists-people-with-poor-posture-issues",
  "5-lifestyle-changes-chiropractors-in-mississauga-suggest-for-recovery",
  "5-stretching-routines-commonly-used-in-physiotherapy-in-mississauga",
  "6-common-misunderstandings-about-ohip-and-physiotherapy-in-mississauga",
];

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "goactivephysiotherapy.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
    localPatterns: [{ pathname: "/api/uploads/**" }, { pathname: "/images/**" }],
  },
  serverExternalPackages: ["mongoose"],
  async redirects() {
    return [
      ...legacy.map(([source, destination]) => ({ source, destination, permanent: true })),
      ...blogSlugs.map((s) => ({ source: `/${s}`, destination: `/blogs/${s}`, permanent: true })),
    ];
  },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
